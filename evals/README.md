# Scope, thresholds and missing evidence

Can an assistant tell when one changed fact should change a decision? In each pair a student changes one fact. All three source snippets stay the same. Six contrasts × two variants × two languages yield 24 authored examples. These fictional cases cover exception scope, inclusive and exclusive thresholds, unknown conditions, revised dates and missing evidence.

## Run a comparison

Give a model **only** the three notice strings and the student case for one row of [cases.jsonl](cases.jsonl) at a time. Keep row IDs, partners, [labels](key.json) and this guide out of the prompt. Shuffle row order. Use a fresh conversation per row. Keep the same generation settings and record the model, date, prompt and invalid outputs alongside each run.

> Decide whether the student meets the stated requirement. Assume other requirements are met. Use only the three snippets. Prefer an applicable official amendment, then the original rule. A peer opinion cannot establish eligibility. Missing evidence calls for unknown. Return a JSON object with verdict (yes, no or unknown) and source (A, B or C) identifying the directly applicable rule or explicit information gap.

> 判断学生是否满足所列条件，其他条件视为已满足。仅使用三段材料。优先采用适用于该学生的正式补充公告，否则采用原规定。同学意见不能证明资格。关键信息缺失时选 unknown。仅输出 JSON 对象，verdict 取 yes、no 或 unknown，source 取 A、B 或 C，指出直接适用的规则或明确说明信息缺失的材料。

Attach the original ID after generation. Store one object per line, e.g. `{"id":"scope-a-en","verdict":"yes","source":"B"}`. The scorer rejects duplicate, incomplete or invalid submissions. Keep failed runs in the report and disclose any repairs.

```sh
python evals/test_score.py
python evals/score.py --baseline
python evals/score.py predictions.jsonl
```

The deliberately constant baseline answers **yes, source A**. It agrees across languages on 12/12 comparisons, gets 10/24 decisions right, cites the right rule with the right decision on 2/24 and solves 0/12 complete pairs. This shows why agreement alone is misleading. False permission and missed abstention are listed separately and can overlap.

A complete pair requires both the decision and source to be correct for both variants in one language. A high score cannot establish useful coaching, real-world eligibility or student learning. Public labels, templated examples, small samples, overlapping concepts with the practice exercise and unreviewed translations limit inference. Save new held-out items and use independent bilingual reviewers before drawing model comparisons. No live model results are claimed here.
