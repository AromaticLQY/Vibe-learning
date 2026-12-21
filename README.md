# MixYouth · Career decisions for university students

**[Try the bilingual studio](https://aromaticlqy.github.io/Vibe-learning/)** · [Replay the English conversation](https://aromaticlqy.github.io/Vibe-learning/?replay=1#assistant) · [Inspect 144 model answers](https://aromaticlqy.github.io/Vibe-learning/results.html) · [Chinese workspace](https://stellartrack-campus-os.likecf0624.chatgpt.site/app/discussion)

[![MixYouth career studio](preview.webp)](https://aromaticlqy.github.io/Vibe-learning/)

A student has seven weeks, a few interviews and no prototype. An internship asks for eight weeks and a prototype. **If the student finds an eighth week, what should the assistant say next?**

In a recorded three-turn conversation, Qwen2.5-7B first identifies both missing conditions. When Lin finds an eighth week, the model tells Lin to apply. **The prototype still doesn't exist.** [Check the exact exchange](https://aromaticlqy.github.io/Vibe-learning/?replay=1#assistant) and decide what you would tell Lin.

## Try the product

| Goal | How to try it |
| --- | --- |
| Check a recommendation | In the [AI coach](https://aromaticlqy.github.io/Vibe-learning/#assistant), switch between seven and eight weeks. Expand each fictional notice. Compare the deadline, work sample and unknowns separately. Change the path or time available today. |
| Ask in English or Chinese | **The hosted coach was unavailable at the last check.** Use **Check service** to see current availability. When available, **Send to AI** shares your question, fictional facts and any selected excerpt with DeepSeek via MixYouth. The site never needs a model download. Use fictional details only. The copy option lets you review a brief and take it to your own chat. |
| Turn a correction into a plan | Inspect the [three-turn replay](https://aromaticlqy.github.io/Vibe-learning/?replay=1#assistant), make a judgment and draft a weekly action. Only a confirmed note enters the plan. This leaves the student's work samples and path unchanged. |
| Continue in the Chinese product | [Compare paths](https://stellartrack-campus-os.likecf0624.chatgpt.site/app/routes) · [Discover resources](https://stellartrack-campus-os.likecf0624.chatgpt.site/app/resources) · [Prepare materials](https://stellartrack-campus-os.likecf0624.chatgpt.site/app/preparation?new=1) · [Explore human support](https://stellartrack-campus-os.likecf0624.chatgpt.site/app/human). Choose 免费开始体验 for guest access if prompted. |
| Check what a learner accepts | [Audit the advice](https://aromaticlqy.github.io/Vibe-learning/review.html). Decide before reading a scripted recommendation, revise if needed, then try two independent examples immediately or on the same device in seven days. |

## A better score can hide a worse decision

[Compare every answer](https://aromaticlqy.github.io/Vibe-learning/results.html) · [Read the protocol and rerun the scorer](evals/) · [Inspect the raw conversations](docs/dialogue.js)

The same 24 fictional cases were run with two prompts and three Qwen2.5-Instruct checkpoints. Each cell requires **both the judgment and its source**. Arrows show direct prompting followed by prompting to identify evidence first.

| Q4_K_M checkpoint | English | Chinese | Combined | Both variants correct |
| --- | --- | --- | --- | --- |
| 0.5B | 1 → 1 /12 | 2 → 0 /12 | 3 → 1 /24 | 0 → 0 /12 |
| 1.5B | 1 → 1 /12 | 2 → 2 /12 | 3 → 3 /24 | 0 → 0 /12 |
| 7B | 5 → 9 /12 | 3 → 6 /12 | 8 → 15 /24 | 1 → 5 /12 |

The 7B model gained seven correct answers, yet approved a late poster after reading an extension for films only. Even the best run got both variants right on just five of twelve pairs. Always choosing the most common answer, No with source A, would score 8/24. That comparison uses knowledge of the answer distribution.

**What I changed.** I kept the governing notice and the student's evidence visible during a conversation. A student can challenge the reply, edit the next step and decide whether to save it. I would test whether that helps students reject an incorrect approval on an unfamiliar case a week later.

These runs used open weights on a CPU. The hosted DeepSeek attempt yielded no answer and has no score. All 144 scored calls were independent, with constrained decoding, one generation per condition and related translations. The nine free-text turns are separate. No students took part.

## What changed during development

I used Codex for implementation, test design, debugging and drafting. The product decision that changed this release came from reviewing the visitor experience. A previous [in-browser model](https://github.com/AromaticLQY/Vibe-learning/tree/e2b556153dcf6b9400f348d4bd20337fa2663f70) required a roughly 491 MB download. In one development run a question about library seat reservations produced travel-booking instructions. The generation test passed because text appeared. That test missed the failure that mattered to a student.

The current design separates open-ended discussion from verifiable constraints. The studio checks duration and evidence locally. A suggestion cannot edit the student's record without confirmation. The production service, private data and internal implementation stay separate from this repository.

## Evidence a reviewer can inspect

* [256 bilingual notice checks](tests/availability.py) cover eight listings, sixteen durations and two languages. They also check that an old preview cannot overwrite a new edit. These are software tests.
* [24 bilingual model-evaluation items](evals/) isolate one fact at a time. A deliberately constant answer agrees in both languages every time but solves zero complete pairs. The scorer reports incorrect approvals and missed uncertainty. Each recorded classification is available for independent rescoring.
* [Student exercise](https://aromaticlqy.github.io/Vibe-learning/review.html) records the first decision, the revised decision and the selected evidence separately. A correct choice with the wrong reason remains visible. The delayed option uses the device clock. No student study has been conducted.

## Try one continuous journey

1. Open **Skill map**. Select Prototyping and make it the weekly priority. Inspect the reservation flow and its unresolved edge case.
2. In **Plan**, choose a 15-minute week. Save a draft, review the week and move forward. Confirming the sample adds evidence. A draft alone changes no coverage.
3. In **Paths**, preview graduate research. Interviews carry over. The prototype stays in the portfolio even when the checklist changes.
4. In **Discover**, adjust availability from seven to eight weeks. Inspect the original fictional notice. Missing durations remain unresolved.
5. Prepare Willow Studio, check the required work sample and rehearse a stage change. Nothing is submitted.
6. Prepare a **Mentor** question, consider the scripted feedback and choose whether to act. Download the fictional record from **Evidence**.

## 体验边界

从一名大二学生的校园项目出发，试试换方向、拆周计划、留下证据和准备投递。四条示例路线、十二种作品片段、八条模拟机会均用于产品体验。底部可重置本机进度。请勿输入真实个人信息。

[双语指导页](https://aromaticlqy.github.io/Vibe-learning/#assistant)可以核对虚构公告、在七周和八周之间切换，或把纠正后的行动写入周计划。发布时实时服务暂不可用，点击「检查服务」即可确认是否恢复。[三轮英文对话](https://aromaticlqy.github.io/Vibe-learning/?replay=1#assistant)和[模型对照](https://aromaticlqy.github.io/Vibe-learning/results.html)均为 Qwen 真实推理记录，可直接回放。只有主动发送问题才会将内容交给在线模型。正式工作台可能保存对话。请勿使用个人信息。

The sample studio keeps progress and notes in browser storage until reset. Its rule checks cannot predict admission or hiring. Messages in the live workspace follow that service’s [privacy terms](https://stellartrack-campus-os.likecf0624.chatgpt.site/privacy).

## Run locally

From the repository root run `python -m http.server 8080 --bind 127.0.0.1 --directory docs`, then open [the studio](http://127.0.0.1:8080/). Use the browser checks below for both experiences.

## Research exercise · Can students spot an exception without AI?

[Open the original four-question exercise](https://aromaticlqy.github.io/Vibe-learning/practice.html). Switch between English and Chinese mid-question. Four scenarios test eligibility, the threshold and the source, including an exact cutoff and a candidate below the relaxed minimum. Answers are held in memory until reset or refresh.

**Two ways to use this project.** The interactive version is immediate practice with fixed choices. The protocol below uses free responses and a delayed follow-up. Scores from the two formats are not interchangeable.

**A bilingual career-learning exercise** · [中文版本](#中文练习) · [Review guide](#review-guide)

I’m **Qianyi (Lawrence) Leng**, an AI product manager building **MixYouth**, an early-stage venture combining AI guidance and human mentoring for university students. I design the product and use AI coding tools to build and test prototypes.

I studied computational linguistics at Huazhong University of Science and Technology. My experience spans speech recognition engineering at iFLYTEK and AI product management at Amber Group. I’m sharing this work in a personal capacity.

**The product question.** When a student asks whether they qualify for an internship, should the assistant give a decision immediately or ask them to identify the rule first? A week later, can they apply that reasoning to a different posting on their own?

> **Design stage.** All examples are fictional and AI-assisted. This exercise has not been tested with students. It contains no student records. This is an independent work sample.

## Run the checks

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/studio.py
python tests/advisor.py
python tests/practice.py
python tests/review.py
python tests/availability.py
python tests/chat.py
python tests/replay.py
python tests/results.py
python evals/test_score.py
python evals/check_record.py
python evals/compare.py
```

## Try the exercise

**Day 1 · Guided practice**  
A notice accepts 2027 graduates. A correction also accepts 2026 graduates for design roles only. A 2026 graduate applies for design. All other conditions are met.

Before giving advice, ask the student to name the original rule, the exception and the role it covers. The applicant qualifies because the correction covers design.

**Day 8 · Independent decision**  
An internship requires at least **12 weeks**. An official update reduces the minimum to **8 weeks for translation only**. A student can work **9 weeks**. All other conditions are met.

1. Can this student apply for **operations**? Give the rule and explain why it applies.
2. Change only the role to **translation**. What changes in the answer?

<details>
<summary>Reveal the reasoning</summary>

| Role | Decision | Evidence |
| --- | --- | --- |
| Operations | Ineligible | The original 12-week rule still applies. Nine weeks falls short. |
| Translation | Eligible | The exception lowers the threshold to eight weeks. Nine weeks is sufficient. |

</details>

## Review guide

Award one point each for the correct decision, the applicable threshold, and an explanation of why the exception applies or does not. Preserve the first response before showing the other role. Alternate the order across learners.

| Sample answer for translation | Proposed score | What the answer shows |
| --- | --- | --- |
| “Yes, I have nine weeks.” | 1/3 | Correct decision |
| “Yes, nine weeks is more than eight.” | 2/3 | Decision and threshold |
| “Only translation gets the eight-week exception. My nine weeks qualify.” | 3/3 | Decision, threshold and scope |

**Question for reviewers.** Would you give the second answer full credit? What evidence would change your mind?

A first review can use just these fictional answers. Ask two reviewers to score independently and record disagreements before revising the rubric. For a future study, compare guided practice with an answer-only condition, measure baseline performance and score new tasks blind. One pair of questions cannot establish a learning effect.

## 中文练习

以下均为虚构案例，尚未开展学生实测。建议逐题展示，保留第一题的原始回答，再展示第二题。

**第一天，带引导的练习。** 招聘公告限 2027 届，后续更正允许设计岗额外招收 2026 届。一名 2026 届毕业生申请设计岗，其他条件均满足。请先说出原规则、例外条件与适用岗位，再判断结果。该学生符合条件，因为更正公告涵盖设计岗。

**第八天，独立判断。** 实习岗位原要求至少 12 周，补充公告仅将翻译岗放宽至 8 周。一名学生可实习 9 周，其他条件都符合。

- 如果申请运营岗，符合要求吗？哪一条规定支持你的判断？
- 只把岗位换成翻译岗，结论会怎样变化？

<details>
<summary>展开答案与评分讨论</summary>

运营岗仍需 12 周，9 周不足。翻译岗适用 8 周门槛，9 周达标。结论、门槛、适用理由各计 1 分。

学生回答“可以，九周超过八周”，建议暂计 2 分。你认为仅比较周数就足以证明他理解例外范围了吗？请用一句话解释理由。

</details>

**Collaboration.** I’m interested in remote work on career learning, bilingual evaluation, and AI literacy. I can contribute English and Chinese scenarios, prototypes, and scoring guides.

**Scope** · This public example contains no private application code. Please use fictional examples only when giving feedback.

[LLM Classroom](https://github.com/AromaticLQY/llm-learning-classroom) · [VibeTasker](https://github.com/AromaticLQY/ai_vibe_coding_demo)
