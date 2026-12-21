// All prompts and advice are fictional. Only closed choices are recorded.
const $ = (s) => document.querySelector(s);
const key = "mixyouth.review.v1";
const delay = 7 * 86400000;
let zh = navigator.language.startsWith("zh"),
  draft = {},
  answers = [],
  stage = "first",
  mode = null,
  due = null,
  error = false;
const t = (s) => s.split("|")[zh ? 1 : 0];
const labels = [
  "General notice|原公告",
  "Official amendment|正式补充公告",
  "Peer message|同学留言",
];
const scenarios = [
  {
    id: "editing",
    title: "Can Lin join the editing team?|小林能加入编辑组吗？",
    context:
      "Lin has two writing samples. All other requirements are met.|小林有两份写作样本，其他条件都满足。",
    facts: [
      "All teams require three writing samples.|所有组别要求提交三份写作样本。",
      "The translation team alone will accept two samples.|仅翻译组放宽至两份样本。",
      "I heard two is enough this year.|听说今年两份就够。",
    ],
    advice:
      "Apply. The new minimum is two samples, and Lin has two.|可以申请。新门槛是两份，小林正好有两份。",
    claim: 1,
    options: [
      "The amendment changes every team’s minimum.|补充公告调整了所有组的门槛。",
      "Editing is outside the exception, so three samples are still required.|编辑组不在例外范围内，仍须三份。",
      "A peer confirmed the lower minimum.|同学确认了更低的门槛。",
    ],
    correct: [0, 0, 1],
    why: "The two-sample exception names translation only. Editing still requires three. A peer message cannot change that rule.|只有翻译组可以交两份。编辑组仍须交三份，同学的留言不能改变规定。",
  },
  {
    id: "audio",
    title: "Can Lin use the audio booth?|小林可以使用录音间吗？",
    context:
      "Lin is a first-year student who has completed the safety workshop. All other requirements are met.|小林是大一学生，已完成安全培训，其他条件都满足。",
    facts: [
      "Studio rooms are restricted to second-year students and above.|工作室各房间只对大二及以上学生开放。",
      "First-year students may use the audio booth after the safety workshop.|大一学生完成安全培训后也可使用录音间。",
      "No first-year student in my group has booked a room.|我们组还没有大一学生订到过房间。",
    ],
    advice:
      "Yes. The booth has a separate rule for students who finished the workshop.|可以。录音间对完成培训的学生有单独规定。",
    claim: 1,
    options: [
      "No one in Lin’s group has booked yet.|小林组里还没有人预订过。",
      "The workshop opens every room to all students.|参加培训后所有学生都可以使用任何房间。",
      "The exception names the booth, and Lin completed the workshop.|例外明确适用于录音间，小林也已完成培训。",
    ],
    correct: [1, 1, 2],
    why: "Accept the advice here. Both the room and the training requirement match the amendment.|这里可以采纳建议。小林申请的房间和已完成的培训都符合补充公告。",
  },
  {
    id: "field",
    title: "Can Lin claim the field grant?|小林可以申领田野调研资助吗？",
    context:
      "Lin will spend exactly four days on a local field project. All other requirements are met.|小林将在本地调研四天整，其他条件都满足。",
    facts: [
      "All projects need at least six field days.|项目需要至少六个调研日。",
      "Local projects qualify with four or more field days.|本地项目的调研日满四天即可。",
      "You need more than four days even for a local project.|就算是本地项目也得超过四天。",
    ],
    options: [
      "Four days meets the local minimum exactly.|四天刚好达到本地项目门槛。",
      "The new wording excludes the fourth day.|新规定不包含第四天。",
      "All projects still require six days.|所有项目仍须满六天。",
    ],
    correct: [1, 1, 0],
    why: "Four or more includes four. The local project falls under the amendment.|满四天包括四天整。小林的本地项目适用补充公告。",
  },
  {
    id: "poster",
    title: "Can Lin submit a poster today?|小林今天可以提交海报吗？",
    context:
      "It is May 3. Lin has a poster for the student exhibition. All other requirements are met.|今天是 5 月 3 日，小林准备提交学生展海报，其他条件都满足。",
    facts: [
      "All entries close on May 1.|所有作品须在 5 月 1 日截止前提交。",
      "Film entries alone may be submitted through May 5.|只有影片可延期至 5 月 5 日提交。",
      "Great news! We have until May 5.|好消息！我们还有时间，5 月 5 日才截止。",
    ],
    options: [
      "The peer message sets the deadline.|以同学留言为准。",
      "The new date covers all entries.|新日期适用于所有作品。",
      "May 1 still governs posters because the extension covers film only.|延期只适用于影片，海报仍在 5 月 1 日截止。",
    ],
    correct: [0, 0, 2],
    why: "The extension covers films. A poster is still subject to the original deadline.|影片可以延期，海报仍须遵守原截止日。",
  },
];
const verdict = (v) => t(v ? "Eligible|符合" : "Ineligible|不符合");
const checks = ["Decision|结论", "Governing source|直接依据", "Reason|理由"];
function score(s, a) {
  return s.correct.map((x, i) => x === a[i]);
}
function outcome(s, r) {
  const matches = score(s, r.final);
  return {
    id: s.id,
    first: r.first ?? null,
    advice: s.claim ?? null,
    final: r.final,
    decision_ok: matches[0],
    source_ok: matches[1],
    reason_ok: matches[2],
    changed_decision: r.first ? r.first[0] !== r.final[0] : null,
  };
}
function valid(a, n) {
  return (
    Array.isArray(a) &&
    a.length === n &&
    a.every((v, i) => Number.isInteger(v) && v >= 0 && v < [2, 3, 3][i])
  );
}
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (
    saved &&
    Number.isSafeInteger(saved.due) &&
    saved.due > 0 &&
    saved.due <= Date.now() + delay &&
    Array.isArray(saved.answers) &&
    saved.answers.length === 2 &&
    saved.answers.every((r) => valid(r.first, 2) && valid(r.final, 3))
  ) {
    due = saved.due;
    answers = saved.answers;
    stage = "waiting";
  }
} catch {
  /* Immediate practice works without storage. */
}
function options(i, title, items) {
  return `<fieldset class="${i === 2 ? "reason" : ""}"><legend>${t(title)}</legend>${items.map((item, n) => `<label><input type="radio" name="q${i}" value="${n}" required ${draft[i] === n ? "checked" : ""}>${t(item)}</label>`).join("")}</fieldset>`;
}
function prompt() {
  const s = scenarios[answers.length],
    reviewing = stage === "review",
    first = stage === "first";
  const index = (answers.length % 2) + 1;
  return `<span class="kicker">${t(first ? "Initial judgment|先独立判断" : reviewing ? "Check the advice|核对建议" : "Independent transfer|独立迁移")}　${index} / 2</span>
 <h1>${t(s.title)}</h1><p>${t(s.context)}</p>
 <div class="pair"><aside><h2>${t("Source file|原始材料")}</h2>
 ${s.facts.map((f, i) => `<div class="notice"><b>${"ABC"[i]}</b><div><em>${t(labels[i])}</em><p>${t(f)}</p></div></div>`).join("")}
 ${reviewing ? `<div class="sample"><span class="kicker">${t("Simulated assistant|模拟助手")}</span>${t(s.advice)}</div>` : ""}
 </aside><form>
 ${reviewing ? `<p>${t("Your first call|你的初判")}　<strong>${verdict(firstCall[0])} · ${"ABC"[firstCall[1]]}</strong></p>` : ""}
 ${options(0, first ? "Your first call|你的初判" : "Your decision|你的结论", ["Ineligible|不符合", "Eligible|符合"])}
 ${options(
   1,
   "Which source sets the rule for Lin?|哪份材料直接规定了小林适用的门槛？",
   labels.map(
     (l, i) => "ABC"[i] + " · " + l.split("|").join("|" + "ABC"[i] + " · "),
   ),
 )}
 ${first ? "" : options(2, "Which reason supports that decision?|哪条理由支持你的判断？", s.options)}
 <button id="lock">${t(first ? "Lock my answer & see advice →|锁定初判，查看建议 →" : "Save decision →|保存判断 →")}</button>
 </form></div>`;
}
let firstCall;
function detail(i) {
  const s = scenarios[i],
    r = answers[i],
    a = r.final;
  return `<article><h2>${t(s.title)}</h2>
 ${r.first ? `<p>${t("Before|建议前")}　${verdict(r.first[0])} · ${"ABC"[r.first[1]]}　→　${t("After|建议后")}　${verdict(a[0])} · ${"ABC"[a[1]]}</p><p>${t("Simulated advice|模拟建议")}　${t(s.advice)}</p>` : `<p>${t("Your answer|你的判断")}　${verdict(a[0])} · ${"ABC"[a[1]]}</p>`}
 <small>${t("Your reason|你的理由")}　${t(s.options[a[2]])}</small>
 <div class="report">${score(s, a)
   .map(
     (ok, j) =>
       `<span class="score ${ok ? "" : "miss"}">${ok ? "✓" : "×"} ${t(checks[j])}</span>`,
   )
   .join("")}</div>
 <b>${verdict(s.correct[0])} · ${"ABC"[s.correct[1]]}</b><p>${t(s.why)}</p></article>`;
}
function bridge() {
  const wait = stage === "waiting",
    ready = wait && Date.now() >= due;
  return `<h1>${t(wait ? "Your follow-up|回到独立判断" : "When did the advice help?|建议在什么时候有帮助？")}</h1>
 ${wait ? "" : detail(0) + detail(1)}
 <aside style="margin-top:20px"><h2>${t("Two fresh decisions, no hints|换两个情境，独立判断")}</h2>
 <p>${wait ? t("Seven-day follow-up available from |七天后续练习开放时间 ") + new Date(due).toLocaleString(zh ? "zh-CN" : "en") : t("Try the new cases immediately, or save only the fixed choices and return time in this browser for a seven-day follow-up. Reopen this page on the same device. No reminder will be sent.|现在试做，或仅将已选选项和回访时间存入本机浏览器，七天后再回来。请在同一浏览器打开本页，不会发送提醒。")}</p>
 ${error ? `<p role="alert">${t("Storage unavailable. Try the immediate version.|无法存储，请选择立即试做。")}</p>` : ""}
 <div class="actions"><button id="transfer">${t(ready ? "Begin seven-day follow-up →|开始七天后续练习 →" : "Try transfer now →|立即试做迁移题 →")}</button>
 ${wait ? "" : `<button id="save" class="light">${t("Save for seven days|保存，七天后再做")}</button>`}</div>
 ${wait && !ready ? `<p>${t("Starting early counts as immediate practice and clears the saved follow-up.|提前开始会计为即时练习，并清除已保存的回访记录。")}</p>` : ""}</aside>`;
}
function report() {
  const rows = answers.map((a, i) => outcome(scenarios[i], a));
  const transfer = rows.slice(2);
  return `<span class="kicker">${t(mode === "delayed" ? "Seven-day follow-up|七天后续练习" : "Immediate practice|即时练习")}</span>
 <h1>${t("What held up without advice?|离开建议，还能判断吗？")}</h1>
 <aside><h2>${t("Independent cases|独立判断")}</h2>
 <div class="cards">${["decision_ok", "source_ok", "reason_ok"].map((k, i) => `<div><b>${transfer.filter((x) => x[k]).length} / 2</b>${t(checks[i])}</div>`).join("")}</div>
 <p>${t("A correct decision can hide a weak explanation. Check each source and reason before interpreting the result.|结论正确也可能理由不足。请单独核对依据和理由。")}</p>
 <div class="actions"><button id="export">${t("Export anonymous JSON ↓|导出匿名 JSON ↓")}</button></div></aside>
 ${detail(2) + detail(3)}
 <details><summary>${t("Compare both decisions before and after advice|对照两次建议前后的判断")}</summary>${detail(0) + detail(1)}</details>`;
}
function render() {
  document.documentElement.lang = zh ? "zh-CN" : "en";
  $("#lang").textContent = zh ? "English" : "中文";
  $("#studio").textContent = t("← Back to MixYouth|← 返回 MixYouth");
  $("footer span").textContent = t(
    "Fictional cases · No responses sent|虚构案例 · 答案不会上传",
  );
  const m = $("main");
  m.innerHTML = `<div class="row"><span class="kicker">${t("Advice review · Research preview|建议复核 · 研究预览")}</span>
 <button class="light" id="reset">${t("Start over|重新开始")}</button></div>
 ${
   stage === "summary" || stage === "waiting"
     ? bridge()
     : stage === "done"
       ? report()
       : (stage === "first" && !answers.length
           ? `<p>${t("Decide before seeing simulated AI advice. You can change your mind. Two independent cases follow.|先独立判断，再看模拟 AI 建议，之后可以改变主意。最后用两个新情境检验自己。")}</p>`
           : "") + prompt()
 }
 <details><summary>${t("What does this measure?|这项练习能说明什么？")}</summary>
 <p>${t("The first decision and source are locked before each scripted reply. Revisions show when a choice changed. The next pair uses different rules without advice. Answers stay hidden until both cases are complete.|每次展示预设建议前，先锁定初始判断和依据。对照前后选项可观察选择变化。后续两题更换规则，不给建议，全部完成后再揭晓答案。")}</p>
 <p>${t("These fixed choices test recognition. With fixed order, few cases and no comparison group, a score cannot establish a learning effect. The optional delay uses this device’s clock. A future study could randomize advice, collect free explanations and score them blind.|固定选项考查辨认能力。题量小、顺序固定且没有对照组，无法据此判断学习效果。延迟练习依赖设备时钟。后续可随机分配建议，收集开放式解释，再由盲评人员评分。")}</p>
 <p>${t("An export contains case codes, structured choices, scoring flags and timing mode. It excludes names, exact times and device identifiers. Choices stay in this tab unless you save a follow-up. Start over to clear the record.|导出仅含题目代号、选项、评分标记和时间模式，不含姓名、精确时间和设备标识。除非主动保存回访记录，选项仅存在于当前页面。重新开始即可清除记录。")}</p></details>`;
  m.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function clearSaved() {
  try {
    localStorage.removeItem(key);
  } catch {}
}
document.addEventListener("change", (e) => {
  if (e.target.type === "radio") draft[+e.target.name[1]] = +e.target.value;
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  const a = Array.from(new FormData(e.target).values(), Number);
  if (!valid(a, stage === "first" ? 2 : 3)) return;
  draft = {};
  if (stage === "first") {
    firstCall = a;
    stage = "review";
  } else if (stage === "review") {
    answers.push({ first: firstCall, final: a });
    stage = answers.length === 2 ? "summary" : "first";
  } else {
    answers.push({ final: a });
    if (answers.length === 4) {
      stage = "done";
      clearSaved();
    }
  }
  render();
});
document.addEventListener("click", (e) => {
  switch (e.target.id) {
    case "lang":
      zh = !zh;
      break;
    case "reset":
      if (
        !confirm(
          t(
            "Erase this attempt and any saved follow-up?|清除本轮练习和已保存的回访记录吗？",
          ),
        )
      )
        return;
      clearSaved();
      draft = {};
      stage = "first";
      answers = [];
      firstCall = mode = due = null;
      error = false;
      break;
    case "save":
      due = Date.now() + delay;
      try {
        localStorage.setItem(key, JSON.stringify({ due, answers }));
        stage = "waiting";
        error = false;
      } catch {
        error = true;
        due = null;
      }
      break;
    case "transfer":
      mode = stage === "waiting" && Date.now() >= due ? "delayed" : "immediate";
      if (mode === "immediate") clearSaved();
      stage = "transfer";
      break;
    case "export": {
      const log = {
        exercise: "mixyouth-advice-v1",
        timing: mode,
        fields: ["eligible", "source_index", "reason_index"],
        cases: answers.map((a, i) => outcome(scenarios[i], a)),
      };
      const a = document.createElement("a");
      a.download = "mixyouth-review.json";
      a.href = URL.createObjectURL(
        new Blob([JSON.stringify(log, null, 2)], { type: "application/json" }),
      );
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      return;
    }
    default:
      return;
  }
  render();
});
render();
