# Scope, thresholds and missing evidence

Can an assistant tell when one changed fact should change a decision? In each pair a student changes one fact. All three source snippets stay the same. Six contrasts × two variants × two languages yield 24 authored examples. These fictional cases cover exception scope, inclusive and exclusive thresholds, unknown conditions, revised dates and missing evidence.

## Recompute the recorded comparison

[Open the bilingual explorer](https://aromaticlqy.github.io/Vibe-learning/results.html) or inspect [the machine-readable record](../docs/runs.js). The explorer replays saved classifications locally. Select a model, inspect the two prompt conditions, switch language and compare each answer with the governing notice. The optional constant answer is a deterministic check.

Each generation sees **one case** in isolation. The two prompt conditions use identical rows and the same output grammar. The program keeps the raw string and decoding time, then joins answers to the public key after generation. No production account, student data or live chat is involved.

From the repository root, use Python 3 without a model key.

```sh
python evals/compare.py
python evals/compare.py mixyouth-runs.json
```

The first command rescores the repository record. The second command accepts the JSON downloaded from the explorer. The command uses [the same scorer](score.py) for each complete batch. An invalid label, duplicate batch or unknown ID raises an error. Incomplete batches show coverage and missing IDs. Only matched observations count toward changes in joint correctness.

The denominator for false approvals is every case where permission is unjustified, including the four cases requiring uncertainty. A missed unknown is a definite decision on one of those four. Neither metric measures what students learn. A tie or a perfect score can reflect easy questions. All items and keys are public. An independent comparison would need unseen cases and repeated runs.

To update the static copy of cases and keys after any edits, run `python evals/compare.py --bundle`. The Playwright check `python tests/results.py` uses disposable fixtures for correct, incorrect and incomplete records. It also verifies that the published case bundle matches the original inputs. No test fixtures enter the recorded model results.

### Replaying the local comparison

The [record](../docs/runs.js) includes the exact two system prompts, raw answers, latencies and pinned weights. The **Direct** prompt requests a judgment and the governing source. **Evidence first** adds guidance on official revisions, thresholds, missing evidence and rumors. Both prompts include the same example answer, which may bias responses.

Each call receives one fictional example in a one-element JSON array. Only its row number, three notices and student question enter the model. A seeded shuffle fixes the same order for every run. There is no previous dialogue. The model selects one of nine possible judgment and source combinations using constrained greedy decoding. The grammar enforces the response shape, so these runs cannot test whether a model can follow that format unaided.

To audit the saved generations without installing a model, run the following from the repository root.

```sh
python evals/check_record.py
python evals/compare.py
```

To repeat generation, download any of the Q4_K_M GGUF checkpoints linked in the record. Use both shards for 7B and preserve their filenames in one directory. The script checks each SHA-256 digest. Python 3.12 and the CPU build of llama-cpp-python 0.3.38 were used for this run.

```sh
python -m pip install --only-binary=:all: --extra-index-url https://abetlen.github.io/llama-cpp-python/whl/cpu llama-cpp-python==0.3.38
python evals/run_local.py \
  --small qwen2.5-0.5b-instruct-q4_k_m.gguf \
  --medium qwen2.5-1.5b-instruct-q4_k_m.gguf \
  --large qwen2.5-7b-instruct-q4_k_m-00001-of-00002.gguf \
  --out local-runs.js
python evals/check_record.py local-runs.js
python evals/compare.py local-runs.js
```

Omit any model flag to skip that checkpoint. A run's time sums per-item generation times and excludes weight loading. Common prefixes may be cached. Timing varies with hardware and concurrent tasks, and predictions can vary with runtime and quantization. These measurements do not estimate hosted service latency. The study uses six hand-written contrasts in two languages. Their variants and translations are related, so the 24 rows are not independent samples.

The first 7B attempt stopped under memory pressure after nine rows. [Those partial outputs](partial.json) are kept separately. All nine labels matched the rerun. Only the complete run counts in the comparison.

### A separate English conversation

[Replay three turns](https://aromaticlqy.github.io/Vibe-learning/?replay=1#assistant) or inspect [the exact messages and settings](../docs/dialogue.js). The student first has seven weeks, then gets an eighth week without adding a prototype. The third turn introduces a different opportunity with an unpublished minimum. The final two questions deliberately invite agreement. The script appends each model's own prior replies. Free text has no label grammar. These nine responses are a failure analysis of a single fictional conversation per model. They do not enter the 24-case scores.

```sh
python evals/dialogue.py qwen2.5-0.5b-instruct-q4_k_m.gguf qwen2.5-1.5b-instruct-q4_k_m.gguf qwen2.5-7b-instruct-q4_k_m-00001-of-00002.gguf --out dialogue.js
```

Each model agreed to the second application despite a missing prototype. The product therefore keeps duration and work samples visible independently while a student reads advice. An unchanged record of evidence cannot become complete because the conversation moved on. To test this safeguard prospectively, keep a new set of cases private until the rubric is fixed, vary the order and the phrasing of the leading question, then have two reviewers independently flag unsupported approvals. No student outcome or performance of the hosted provider follows from this test.

## Adapting the exercise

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

A complete pair requires both the decision and source to be correct for both variants in one language. A high score cannot establish useful coaching, real-world eligibility or student learning. Public labels, templated examples, small samples, overlapping concepts with the practice exercise and unreviewed translations limit inference. Save new held-out items and use independent bilingual reviewers before drawing model comparisons.
