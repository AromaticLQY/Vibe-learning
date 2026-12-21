"""Cross-check a saved CPU run against its raw model strings and public row order."""
import json
from pathlib import Path
import random
import sys

from compare import DOCS, ROOT, evaluate, load


def check(record):
    cases = [json.loads(line) for line in (ROOT / "cases.jsonl").read_text(encoding="utf8").splitlines()]
    random.Random(record["seed"]).shuffle(cases)
    order = [case["id"] for case in cases]
    if not record["runs"]:
        raise ValueError("No runs")
    evaluate(record)
    for run in record["runs"]:
        model, condition, rows = run["model"], run["condition"], run["rows"]
        if [row["id"] for row in rows] != order:
            raise ValueError(f"Incomplete cases or changed order for {model} {condition}")
        if run["ms"] != sum(row["ms"] for row in rows):
            raise ValueError(f"Timing mismatch for {model} {condition}")
        for row in rows:
            where = f"{model} {condition} {row['id']}"
            expected = {"answers": [row["verdict"] + "/" + row["source"]]}
            if json.loads(row["raw"]) != expected:
                raise ValueError(f"Label differs from decoded generation at {where}")
            t = row["tokens"]
            if t["total_tokens"] != t["prompt_tokens"] + t["completion_tokens"]:
                raise ValueError(f"Token sum mismatch at {where}")
            if not 0 < t["completion_tokens"] <= 32 or t["total_tokens"] > 512:
                raise ValueError(f"Outside recorded token settings at {where}")
    for label in {r["model"] for r in record["runs"]}:
        if {r["condition"] for r in record["runs"] if r["model"] == label} != {"direct", "evidence"}:
            raise ValueError(f"Unpaired conditions for {label}")
    return sum(len(r["rows"]) for r in record["runs"])


if __name__ == "__main__":
    file = Path(sys.argv[1]) if len(sys.argv) > 1 else DOCS / "runs.js"
    print(f"{check(load(file))} generations checked against the recorded labels, totals and item order")
