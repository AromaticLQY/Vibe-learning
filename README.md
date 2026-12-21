# MixYouth · A career studio for university students

**[Open the interactive product tour](https://aromaticlqy.github.io/Vibe-learning/)** · [Ask the planner](https://aromaticlqy.github.io/Vibe-learning/#assistant) · [Try the separate decision exercise](https://aromaticlqy.github.io/Vibe-learning/practice.html) · English / 中文

[![MixYouth career studio](preview.webp)](https://aromaticlqy.github.io/Vibe-learning/)

Follow Lin, a second-year humanities student working on a campus study-space project. Explore how a semester of small decisions could become a portfolio over several years. The walkthrough is self-contained and runs in the browser.

## What can I do in seven weeks?

Open the [planner](https://aromaticlqy.github.io/Vibe-learning/#assistant) and ask “I have 7 weeks. Can I apply?” Compare the eight-week internship, the four-week event and a workshop with no stated minimum. Ask “What about 8 weeks?” and confirm to rerun the opportunity filter. Check the required work sample separately.

**Guided mode** runs immediately using explicit rules. It recognizes a limited set of English and Chinese questions and checks the fictional student’s current path, evidence and availability. Only the previewed settings can be applied.

**Local AI** is optional. Choose **Enable local AI** on a desktop browser and wait for the ready indicator. Ask for a critique of the library reservation prototype. The model receives an excerpt, the planning checks, your question and at most one previous exchange. Edit the answer into a weekly note. Bring it to the mentor rehearsal, check the evidence after a week and export the portfolio.

| What to check | How to verify |
| --- | --- |
| Can the model change the plan? | Its output is displayed as plain text. Verify the preview and explicitly confirm a change. Saving a note is a separate action. |
| What leaves my device? | Enabling AI downloads [wllama 2.3.7](https://www.npmjs.com/package/@wllama/wllama/v/2.3.7) from jsDelivr and [Qwen2.5 0.5B Instruct Q4_K_M](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF) from Hugging Face. These hosts receive normal download requests. The app sends no prompts to a model server. |
| What can fail? | Allow about 500 MB per uncached load and several minutes for CPU inference. A blocked download, limited memory or missing WebAssembly support can prevent generation. Use guided mode on constrained devices. The small model can repeat itself, miss context or invent details. Verify every requirement against the listing. |
| What persists? | The last eight turns stay in page memory. Refresh clears them. Saved notes and selections persist in this browser until reset. Stopping AI unloads the worker. Browser caches can retain downloads. |

## Try one continuous journey

1. Open **Skill map**. Select Prototyping and make it the weekly priority. Inspect the reservation flow and its unresolved edge case.
2. In **Plan**, choose a 15-minute week. Save a draft, review the week and move forward. Confirming the sample adds evidence. A draft alone changes no coverage.
3. In **Paths**, preview graduate research. Interviews carry over. The prototype stays in the portfolio even when the checklist changes.
4. In **Discover**, adjust availability from seven to eight weeks. Inspect the original fictional notice. Missing durations remain unresolved.
5. Prepare Willow Studio, check the required work sample and rehearse a stage change. Nothing is submitted.
6. Prepare a **Mentor** question, consider the scripted feedback and choose whether to act. Download the fictional record from **Evidence**.

## 体验边界

从一名大二学生的校园项目出发，试试换方向、拆周计划、留下证据和准备投递。四条示例路线、十二种作品片段、八条模拟机会均用于产品体验。底部可重置本机进度。请勿输入真实个人信息。

进入「AI 规划师」，先问“我只有 7 周，可以申请吗？”，再问“那 8 周呢？”。默认由规则核对时长和作品。想自由讨论作品，可以在电脑上开启本机 AI，约需下载 500 MB。模型可能答非所问，建议对照原始机会说明核实。确认后的行动笔记会出现在计划、导师讨论和档案导出中。

This is an independently written public simulation. All students, opportunities, artifacts and conversations are fictional. Coverage counts checklist entries. It cannot forecast admission or hiring. The walkthrough uses no production services, private datasets, live mentor calls or real applications. Notes stay in local browser storage until reset. Use fictional content only.

## Run locally

From the repository root run `python -m http.server 8080 --bind 127.0.0.1 --directory docs`, then open [the studio](http://127.0.0.1:8080/). Use the browser checks below for both experiences.

## Research exercise · Can students spot an exception without AI?

Switch between English and Chinese mid-question. Four scenarios test eligibility, the threshold and the source, including an exact cutoff and a candidate below the relaxed minimum. Answers are held in memory until reset or refresh.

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
```

For the optional generation check, serve the studio locally as described above and run `MODEL_URL=http://127.0.0.1:8080/ python tests/advisor.py`. This downloads the model, waits for an actual response, then verifies editing, persistence and removal. It checks functionality only. Response quality and student learning remain unmeasured.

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
