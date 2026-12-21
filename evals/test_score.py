import json
import unittest
from score import KEY, ROOT, score

class Checks(unittest.TestCase):
    def setUp(self):
        self.rows = [dict(id=k, **v) for k,v in KEY.items()]

    def test_pairs(self):
        rows = [json.loads(s) for s in (ROOT / "cases.jsonl").read_text().splitlines()]
        self.assertEqual(len(rows), 24)
        cases = {r["id"]: r for r in rows}
        self.assertEqual(set(cases), set(KEY))
        for k in cases:
            self.assertNotIn("verdict", cases[k])
            if "-a-" in k:
                other = k.replace("-a-", "-b-")
                self.assertEqual(cases[k]["notice"], cases[other]["notice"])
                self.assertNotEqual(KEY[k]["verdict"], KEY[other]["verdict"])
            if k.endswith("-en"):
                self.assertEqual(KEY[k], KEY[k[:-2]+"zh"])
        self.assertEqual(score(self.rows)["pairs_fully_correct"], 12)

    def test_wrong_evidence(self):
        self.rows[0]["source"] = "C"
        s = score(self.rows)
        self.assertEqual((s["verdict_correct"], s["joint_correct"], s["pairs_fully_correct"]), (24,23,11))
        self.assertEqual(s["cross_language_agreement"], 11)

    def test_missing_information(self):
        row = next(r for r in self.rows if r["verdict"] == "unknown")
        row["verdict"] = "yes"
        s = score(self.rows)
        self.assertEqual(s["false_permission"], [row["id"]])
        self.assertEqual(s["missed_abstention"], [row["id"]])

    def test_incomplete_and_duplicate(self):
        for items in [self.rows[:-1], self.rows + self.rows[:1]]:
            with self.assertRaises(ValueError):
                score(items)

if __name__ == '__main__':
    unittest.main()
