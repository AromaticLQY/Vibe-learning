"""Score structured outputs, without any model API dependency."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
KEY = json.loads((ROOT / 'key.json').read_text())


def score(rows):
    answers = {}
    for row in rows:
        ident = row["id"]
        if ident not in KEY or ident in answers:
            raise ValueError(f"Unexpected or duplicate ID: {ident}")
        if row["verdict"] not in ("yes", "no", "unknown") or row["source"] not in ("A", "B", "C"):
            raise ValueError(f"Invalid label: {ident}")
        answers[ident] = {k: row[k] for k in ("verdict", "source")}
    if set(answers) != set(KEY):
        raise ValueError("Missing predictions. Score the complete file.")
    right = {k: answers[k] == v for k, v in KEY.items()}
    pairs = [(k, k.replace("-a-", "-b-")) for k in KEY if "-a-" in k]
    bilingual = [(k, k[:-2] + "zh") for k in KEY if k.endswith("-en")]
    return {
        "n": len(KEY),
        "verdict_correct": sum(answers[k]["verdict"] == v["verdict"] for k, v in KEY.items()),
        "joint_correct": sum(right.values()),
        "joint_by_language": {lang: sum(right[k] for k in KEY if k.endswith("-" + lang)) for lang in ("en", "zh")},
        "missed_valid": [k for k in KEY if KEY[k]["verdict"] == "yes" and answers[k]["verdict"] != "yes"],
        "pairs_fully_correct": sum(right[a] and right[b] for a,b in pairs),
        "pairs_total": len(pairs),
        "cross_language_agreement": sum(answers[a] == answers[b] for a,b in bilingual),
        "cross_language_total": len(bilingual),
        "false_permission": [k for k in KEY if KEY[k]["verdict"] != "yes" and answers[k]["verdict"] == "yes"],
        "missed_abstention": [k for k in KEY if KEY[k]["verdict"] == "unknown" and answers[k]["verdict"] != "unknown"],
        "failures": [k for k in KEY if not right[k]],
    }


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Use score.py --baseline or score.py predictions.jsonl")
    if sys.argv[1] == "--baseline":
        rows = [{"id": k, "verdict": "yes", "source": "A"} for k in KEY]
    else:
        rows = [json.loads(line) for line in Path(sys.argv[1]).read_text().splitlines() if line.strip()]
    print(json.dumps(score(rows), indent=2))
