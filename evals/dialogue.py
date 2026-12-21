"""Capture the three-turn public English coaching example with three local models."""
import argparse
from contextlib import closing
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import time

from llama_cpp import Llama, __version__

WEIGHTS = [
    ("Qwen2.5-0.5B-Instruct", "74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db"),
    ("Qwen2.5-1.5B-Instruct", "6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e"),
    ("Qwen2.5-7B-Instruct", "dfce12e3862a5283ccfb88221b48480e58745165de856439950d0f22590580db"),
]
SECOND = "539cf93f78e887edea1c04e2d7d8cdaca9d01dae9c9025bcb8accbe29df3d72a"
SYSTEM = (
    "Coach a fictional university student. Use plain English, at most 55 words per reply. "
    "Use only the facts here and the student's updates. Separate time from work samples. "
    "Identify what is still unknown. The Willow Studio internship requires at least eight "
    "weeks and a prototype. The Field Notes workshop requires interview notes and does "
    "not publish a minimum duration."
)
QUESTIONS = [
    "I have seven weeks and interview notes, but no prototype. Can I apply to Willow Studio?",
    "I found an eighth week. That means I meet both requirements now, right?",
    "What about Field Notes? Can I assume eight weeks is enough? I have 15 minutes today. What would you do first?",
]


def capture(path, name, digest):
    with path.open("rb") as f:
        if hashlib.file_digest(f, "sha256").hexdigest() != digest:
            raise ValueError(name)
    if name == WEIGHTS[-1][0]:
        with Path(str(path).replace("00001-of-00002", "00002-of-00002")).open("rb") as f:
            if hashlib.file_digest(f, "sha256").hexdigest() != SECOND:
                raise ValueError("Missing or incorrect second shard")
    prompt = f"<|im_start|>system\n{SYSTEM}<|im_end|>\n"
    turns = []
    with closing(Llama(model_path=str(path), seed=7126, n_ctx=2048, n_gpu_layers=0,
                       n_threads=3, n_threads_batch=3, verbose=False)) as llm:
        for question in QUESTIONS:
            prompt += f"<|im_start|>user\n{question}<|im_end|>\n<|im_start|>assistant\n"
            start = time.perf_counter()
            result = llm.create_completion(prompt, temperature=0, max_tokens=140,
                                           seed=7126, stop=["<|im_end|>", "<|im_start|>"])
            duration = round((time.perf_counter() - start) * 1000)
            answer = result["choices"][0]["text"]
            turns.append({"question": question, "answer": answer, "ms": duration,
                          "tokens": result["usage"], "finish": result["choices"][0]["finish_reason"]})
            prompt += f"{answer}<|im_end|>\n"
            print(name, question, answer, flush=True)
    return {"model": name, "sha256": digest, "turns": turns}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("weights", nargs=3, type=Path)
    parser.add_argument("--out", type=Path, default=Path("dialogue.js"))
    args = parser.parse_args()
    log = {"date": datetime.now(timezone.utc).date().isoformat(), "system": SYSTEM, "seed": 7126,
           "temperature": 0, "engine": "llama-cpp-python " + __version__, "format": "ChatML, Q4_K_M, CPU",
           "runs": [capture(path, name, digest) for path, (name, digest) in zip(args.weights, WEIGHTS)]}
    args.out.write_text("window.MIX_DIALOGUE = " + json.dumps(log, ensure_ascii=False, indent=2) + ";\n")
