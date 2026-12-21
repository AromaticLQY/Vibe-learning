"""Run the public MixYouth 24-item instrument locally. No API, scoring, or answer key.

Python 3.12, llama-cpp-python==0.3.38 (CPU). Provide one or more official
Q4_K_M checkpoints with --small, --medium or --large. For --large, supply
the first GGUF shard and keep the second in the same directory. Both must
retain their original file names. All weights are checked before inference.
"""
from datetime import datetime, timezone
from pathlib import Path
import argparse
from contextlib import closing
import hashlib
import json
import random
import time

import llama_cpp

MODELS = [
    ("0.5", "9217f5db79a29953eb74d5343926648285ec7e67", "74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db"),
    ("1.5", "91cad51170dc346986eccefdc2dd33a9da36ead9", "6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e"),
    ("7", "bb5d59e06d9551d752d08b292a50eb208b07ab1f", "dfce12e3862a5283ccfb88221b48480e58745165de856439950d0f22590580db"),
]
SECOND_7B = "539cf93f78e887edea1c04e2d7d8cdaca9d01dae9c9025bcb8accbe29df3d72a"
PREFIX = "Judge each fictional student independently using only the three snippets in its row. Assume unrelated requirements are met. "
HINT = "First identify the source that actually governs each student's case. Apply an official amendment only inside its scope, otherwise retain the general rule. Distinguish missing evidence from explicit failure. Read inclusive and strict thresholds exactly. Ignore rumors. "
SUFFIX = 'Return JSON only, a single object with key "answers" containing one string per row in order. Each string is the verdict yes, no or unknown followed by a slash and the directly governing source A, B or C, e.g. "yes/A". No explanations.'
PROMPTS = {"direct": PREFIX + SUFFIX, "evidence": PREFIX + HINT + SUFFIX}
GRAMMAR = r'root ::= "{\"answers\":[\"" ("yes" | "no" | "unknown") "/" [ABC] "\"]}"'
SEED = 7126


def infer(llm, system, n, case):
    # Only these fields enter the model. No case IDs, pair identities or gold labels.
    item = {"n": n, **case["notice"], "q": case["case"]}
    user = json.dumps([item], ensure_ascii=False, separators=(",", ":"))
    prompt = (f"<|im_start|>system\n{system}<|im_end|>\n"
              f"<|im_start|>user\n{user}<|im_end|>\n<|im_start|>assistant\n")
    grammar = llama_cpp.LlamaGrammar.from_string(GRAMMAR, verbose=False)
    start = time.perf_counter()
    completion = llm.create_completion(prompt, max_tokens=32, temperature=0, seed=SEED, grammar=grammar)
    ms = round((time.perf_counter() - start) * 1000)
    raw = completion["choices"][0]["text"]
    verdict, source = json.loads(raw)["answers"][0].split("/")
    return {"id": case["id"], "verdict": verdict, "source": source, "raw": raw, "ms": ms,
            "tokens": completion["usage"]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--small", type=Path, help="Path to 0.5B GGUF")
    parser.add_argument("--medium", type=Path, help="Path to 1.5B GGUF")
    parser.add_argument("--large", type=Path, help="Path to 7B GGUF shard 1 of 2")
    parser.add_argument("--out", type=Path, default=Path("local-runs.js"))
    parser.add_argument("--threads", type=int, default=5)
    parser.add_argument("--cases", type=Path, default=Path(__file__).with_name("cases.jsonl"))
    args = parser.parse_args()
    weights = [args.small, args.medium, args.large]
    if not any(weights):
        parser.error("Specify at least one checkpoint")
    cases = [json.loads(line) for line in args.cases.read_text(encoding="utf8").splitlines()]
    assert len(cases) == len(set(c["id"] for c in cases)) == 24
    random.Random(SEED).shuffle(cases)
    bundle = {"date": datetime.now(timezone.utc).date().isoformat(), "prompts": PROMPTS,
              "engine": "llama-cpp-python " + llama_cpp.__version__, "device": "CPU",
              "threads": args.threads, "temperature": 0, "seed": SEED, "grammar": GRAMMAR,
              "format": "ChatML, one independent item per request, no message history",
              "runs": []}
    for path, (size, revision, digest) in zip(weights, MODELS):
        if not path:
            continue
        with path.open("rb") as file:
            if hashlib.file_digest(file, "sha256").hexdigest() != digest:
                raise ValueError(f"Expected Qwen2.5-{size}B-Instruct Q4_K_M")
        name = f"Qwen2.5-{size}B-Instruct"
        base = f"https://huggingface.co/Qwen/{name}-GGUF/resolve/{revision}/{name.lower()}-q4_k_m"
        files = {"checkpoint": base + ".gguf", "sha256": digest}
        if size == "7":
            first, second = "-00001-of-00002.gguf", "-00002-of-00002.gguf"
            if path.name != name.lower() + "-q4_k_m" + first:
                raise ValueError("Supply the original first shard file name")
            shard = path.with_name(name.lower() + "-q4_k_m" + second)
            with shard.open("rb") as file:
                if hashlib.file_digest(file, "sha256").hexdigest() != SECOND_7B:
                    raise ValueError("Wrong second 7B shard")
            files.update(checkpoint=base + first, secondCheckpoint=base + second, secondSha256=SECOND_7B)
        with closing(llama_cpp.Llama(model_path=str(path), n_ctx=512, n_gpu_layers=0,
                             n_threads=args.threads, n_threads_batch=args.threads,
                             seed=SEED, verbose=False)) as llm:
            for condition, system in PROMPTS.items():
                rows = []
                for n, case in enumerate(cases, 1):
                    row = infer(llm, system, n, case)
                    print(name, condition, row["id"], row["raw"], row["ms"], flush=True)
                    rows.append(row)
                bundle["runs"].append({"model": name, "condition": condition, "language": "all",
                                       **files, "quantization": "Q4_K_M",
                                       "rows": rows, "ms": sum(r["ms"] for r in rows)})
                args.out.write_text("window.MIX_RUNS = " + json.dumps(bundle, indent=2, ensure_ascii=False)
                                    + ";\n", encoding="utf8")


if __name__ == "__main__":
    main()
