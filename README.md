# MixYouth

Career planning for university students.

Some have no idea what they want. Some know, and can't see how far off they are. Some just have 15 minutes today. MixYouth gives each of them somewhere to start.

### [Open it →](https://aromaticlqy.github.io/Vibe-learning/)

No sign-up. English and Chinese.

[![MixYouth career studio](preview.webp)](https://aromaticlqy.github.io/Vibe-learning/)

## Where are you starting from?

- **"I don't know what I want."** Compare product design, data analysis, graduate research and study abroad. Switch any time; the work you've done comes along.
- **"I know what I want."** Each opening is checked against what you have, line by line. They want eight weeks, you have seven. They want a prototype, you don't have one yet.
- **"I have 15 minutes."** Say so and get one task that fits. Close the page and pick up where you left off.
- **"An AI told me to apply."** [See if you'd catch bad advice](https://aromaticlqy.github.io/Vibe-learning/review.html): decide first, then read a recommendation, and find out whether it changed your mind.

What I'm aiming for is a student who can explain the choice, and make the next one with the AI switched off.

## 8 to 15

That's how many of 24 "do I qualify?" questions a 7B model got right, before and after I asked it to find the evidence first. An answer only counts if the source is right too. [All 144 answers](https://aromaticlqy.github.io/Vibe-learning/results.html) are there to read, across three model sizes.

## Run it

```sh
python -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Then open <http://127.0.0.1:8080/>. This is the public demo, so the student and the openings are samples. How the tests work is in [NOTES.md](NOTES.md) and [`evals/`](evals/).

## 中文

给大学生的职业规划工具。有人不知道自己想做什么，有人有目标却不知道差多远，有人今天只有 15 分钟。每一种，都有地方开始。[打开就能用](https://aromaticlqy.github.io/Vibe-learning/)，不用注册。

- **还没方向：**产品设计、数据分析、国内读研、海外升学放在一起比。随时换，做过的东西跟着走。
- **有目标了：**一条条对给你看。要八周，你有七周；要原型，你还没有。
- **只有 15 分钟：**说一声，给你一件做得完的事。关掉网页，下次接着来。
- **AI 说可以投：**[先自己判断，再看别人给的建议](https://aromaticlqy.github.io/Vibe-learning/review.html)，看看会不会被带偏。

我想看到的是，关掉 AI 以后，学生说得清自己为什么这么选，下一次也能自己选。
