"""Recompute the published comparison from recorded rows. No inference."""
import argparse
import json
import re
from pathlib import Path

from score import KEY, ROOT, score

DOCS = ROOT.parent / "docs"
CONDITIONS = ("direct", "evidence")



def bundle():
    cases = [json.loads(line) for line in (ROOT / "cases.jsonl").read_text().splitlines()]
    assert len(cases) == len(KEY) and {c["id"] for c in cases} == set(KEY)
    data = {c["id"]: {**c, "key": KEY[c["id"]]} for c in cases}
    return "window.MIX_CASES = " + json.dumps(data, indent=2, ensure_ascii=False) + ";\n"


def load(path):
    raw = path.read_text(encoding="utf-8").strip()
    data = re.sub(r"^window\.MIX_RUNS\s*=\s*", "", raw).removesuffix(";")
    return json.loads(data)


def _evaluate_model(model, runs):
    predictions = {condition: {} for condition in CONDITIONS}
    batches = set()
    for run in runs:
        condition, language = run["condition"], run.get("language", "all")
        if condition not in CONDITIONS or language != "all" or (condition, language) in batches:
            raise ValueError("Unknown or duplicate batch")
        batches.add((condition, language))
        for row in run["rows"]:
            ident = row["id"]
            if ident not in KEY or ident in predictions[condition]:
                raise ValueError(f"Unknown, duplicate or misplaced case {ident}")
            if row["verdict"] not in ["yes", "no", "unknown"] or row["source"] not in ("A", "B", "C"):
                raise ValueError(f"Invalid answer for {ident}")
            predictions[condition][ident] = {k: row[k] for k in ["verdict", "source"]}
    result = {"model": model}
    for condition, rows in predictions.items():
        missing = [k for k in KEY if k not in rows]
        result[condition] = {"coverage": len(rows), "missing": missing} if missing else score(
            [dict(id=k, **v) for k, v in rows.items()]
        )
    a, b = predictions.values()
    overlap = [k for k in KEY if k in a and k in b]
    result["matched"] = {
        "n": len(overlap),
        "gains": [k for k in overlap if a[k] != KEY[k] and b[k] == KEY[k]],
        "losses": [k for k in overlap if a[k] == KEY[k] and b[k] != KEY[k]],
        "different_answers": [k for k in overlap if a[k] != b[k]],
    }
    return result


def evaluate(data):
    by_model = {}
    for run in data["runs"]:
        by_model.setdefault(run["model"], []).append(run)
    return {
        "date": data.get("date"),
        "models": [_evaluate_model(name, runs) for name, runs in by_model.items()],
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path, nargs="?", default=DOCS / "runs.js")
    parser.add_argument("--bundle", action="store_true", help="Regenerate the static case data")
    args = parser.parse_args()
    if args.bundle:
        (DOCS / "cases.js").write_text(bundle(), encoding="utf-8")
    else:
        print(json.dumps(evaluate(load(args.file)), ensure_ascii=False, indent=2))

