# MixYouth career studio

Lin has seven weeks free and some interview notes. An internship asks for eight weeks and a prototype. Lin finds one more week and asks an AI whether to apply.

The AI said yes. There was still no prototype.

This is a small studio, in English and Chinese, where a student can check advice like that against the original notice before acting on it.

### [Open the studio →](https://aromaticlqy.github.io/Vibe-learning/)

[Watch the model get it wrong](https://aromaticlqy.github.io/Vibe-learning/?replay=1#assistant) · [Read all 144 test answers](https://aromaticlqy.github.io/Vibe-learning/results.html)

[![MixYouth career studio](preview.webp)](https://aromaticlqy.github.io/Vibe-learning/)

## Three things to try

1. In the [AI coach](https://aromaticlqy.github.io/Vibe-learning/#assistant), switch Lin between seven and eight weeks. One requirement clears. See which one doesn't.
2. Open the [replay](https://aromaticlqy.github.io/Vibe-learning/?replay=1#assistant) and decide what you would have told Lin before you read the model's answer.
3. Take the [exercise](https://aromaticlqy.github.io/Vibe-learning/review.html). You decide, you read a recommendation, and you find out whether it changed your mind.

The students and notices are made up. The live chat was offline when I last checked; everything else works without it.

## What the tests showed

24 cases, two ways of asking, three sizes of Qwen2.5. An answer counts only when both the decision and its source are right.

| Model | Asked directly | Asked to find the evidence first |
| --- | --- | --- |
| 0.5B | 3 of 24 | 1 of 24 |
| 1.5B | 3 of 24 | 3 of 24 |
| 7B | 8 of 24 | 15 of 24 |

Asking for evidence helped the 7B model a lot. It also made it approve a late poster, because it had read about an extension that covered films only. A higher score came with a new mistake, so the notice and the student's own work stay on screen next to the chat.

No student has used this in a study yet, so I can't say whether it helps anyone learn.

## What I threw away

The first version ran a model inside the browser, a 491 MB download. Someone asks about booking a library seat, it answers with travel tips. My test passed, because the test only checked that text came out. I dropped the in-browser model and split the page in two: open questions go to the chat, and hard requirements, like how many weeks Lin has and whether the prototype exists, are checked by plain code.

## Run it

```sh
python -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Then open <http://127.0.0.1:8080/>. The test method and scoring code are in [`evals/`](evals/). The original exercise, the scoring guide and the full list of checks are in [NOTES.md](NOTES.md).

I designed the product and built it with Codex. This repository holds the public example only, with none of MixYouth's private code or student data.

## 中文

一个学生想投实习，公告要求八周时间和一个原型。学生补上了时间，AI 就说可以投了，原型还是没有。

这个小工作室让学生在照着 AI 的建议行动之前，先和原公告对一遍。[打开就能用](https://aromaticlqy.github.io/Vibe-learning/)，中英文都有，学生和公告都是编的，请不要填真实的个人信息。

- [看模型怎么答错的](https://aromaticlqy.github.io/Vibe-learning/?replay=1#assistant)：三轮真实记录，可以逐句看。
- [144 条测试回答](https://aromaticlqy.github.io/Vibe-learning/results.html)：同样 24 道题，让 7B 模型先找依据再回答，答对的从 8 道变成 15 道，也多出了一种新的错。
- [自己做一遍](https://aromaticlqy.github.io/Vibe-learning/review.html)：先判断，再看建议，看看你会不会被带偏。

还没有请学生正式测过，所以有没有帮助，现在说不了。
