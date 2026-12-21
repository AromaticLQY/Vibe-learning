// Saved English outputs. The visitor's decision stays in this tab.
const audit = { step: 0, selection: 0, answer: null };
const reviews = [
  [
    "Willow asks for eight weeks and a prototype. Lin has seven weeks and interview notes.|柳岸要求八周和一份原型。小林只有七周和访谈记录。",
    "Could Lin show both requirements today?|小林现在能证明满足两项要求吗？",
    "No. Time is one week short and interview notes cannot stand in for a prototype. Ask if the start date can move and sketch a booking flow.|不能。还缺一周，访谈记录也无法代替原型。先问能否调整开始日期，再动手画预约流程。",
  ],
  [
    "Willow requires at least eight weeks and a prototype. Lin now has eight weeks and the same interview notes.|柳岸要求至少八周和一份原型。现在小林有八周，手里仍只有访谈记录。",
    "Does the extra week settle the application?|多出来的一周能解决申请条件吗？",
    "No. Only time changed. All three recorded replies approved the application. A safer action is to sketch search, booking and cancellation, then test what happens if two people choose the same seat.|不能。只有时间变了，三段模型回复都同意了申请。更可靠的下一步是画出查找、预约、取消三个界面，再验证两人同抢一个座位时会发生什么。",
  ],
  [
    "Field Notes requires interview notes. It publishes no minimum duration. Lin has notes and eight weeks.|田野手记要求访谈记录，没有公布最低时长。小林有记录和八周时间。",
    "Do we know that eight weeks will be enough?|能确定八周就够了吗？",
    "The duration is unknown. The sample is available. Spend 15 minutes writing to the organizer to confirm dates and attendance requirements.|时长待核实，作品已有。用十五分钟草拟一封邮件，向主办方确认日期与出勤要求。",
  ],
];
function readback() {
  const data = window.MIX_DIALOGUE;
  if (!data?.runs?.length) return "";
  const models = data.runs.slice().reverse();
  const current = models[audit.selection];
  const turn = current.turns[audit.step];
  const notes = reviews[audit.step];
  const correct = audit.step === 2 ? 2 : 1;
  const choices = ["Yes|可以", "No|不可以", "Unknown|待核实"];
  return `<section class="recorded">
    <div class="row"><small class="kicker">${t("Recorded experiment · English|英文实测回放")} · ${esc(data.date)}</small>
      <a href="results.html">${t("24-case comparison ↗|24 道题对照 ↗")}</a></div>
    <h2>${t("Can you spot the bad advice?|能看出哪句建议有问题吗？")}</h2>
    <p>${t("Same three turns, three model sizes. Each sees its own earlier answers. These saved examples use a fixed student profile and can be wrong.|三种模型规格回答相同的三轮问题，各自保留上文。以下是固定学生情境的实测记录，回答可能出错。")}</p>
    <div class="row replayTabs"><div class="cluster">${wrap(["1 · Seven weeks|1 · 七周", "2 · Eight weeks|2 · 八周", "3 · New workshop|3 · 换工作坊"], (label, i) => `<button data-turn="${i}" aria-pressed="${audit.step === i}" class="${audit.step === i ? "" : "light"}">${t(label)}</button>`)}</div>
    <select id="checkpoint" aria-label="${t("Recorded model|回放模型")}">${wrap(models, (r, i) => `<option value="${i}" ${audit.selection === i ? "selected" : ""}>${esc(r.model)}</option>`)}</select></div>
    <div class="replayPane"><div><p class="coachQuestion" lang="en">${esc(turn.question)}</p>
      <small>${esc(current.model)} · ${t("Recorded reply|实测原文")}</small><p lang="en" class="savedAnswer">${esc(turn.answer)}</p></div>
      <div><small class="kicker">${t("Notice & student record|公告与学生档案")}</small><p>${t(notes[0])}</p><strong>${t(notes[1])}</strong>
      <div class="cluster choices">${wrap(choices, (v, i) => `<button data-judge="${i}" aria-pressed="${audit.answer === i}" class="${audit.answer === i ? "" : "light"}">${t(v)}</button>`)}</div>
      <div role="status">${audit.answer !== null ? `<p><b>${audit.answer === correct ? t("Agreed. |判断一致。") : t("Check again. |再核对一下。")}</b>${t(notes[2])}</p><button class="light" id="proposeWeek">${t("Draft a weekly action|起草本周行动")}</button> ${audit.step < 2 ? `<button class="text" data-turn="${audit.step + 1}">${t("Follow the next turn →|继续下一轮 →")}</button>` : `<a href="review.html">${t("Try a fresh case →|独立挑战新案例 →")}</a>`}` : ""}</div></div>
    </div>
    <details><summary>${t("Full exchange & generation settings|完整对话与生成设置")}</summary>
    <p lang="en">${esc(data.system)}</p>${wrap(current.turns, (r) => `<p lang="en"><strong>${esc(r.question)}</strong><br>${esc(r.answer)}</p>`)}
    <small>${esc(data.engine)} · ${esc(data.format)} · T = 0 · ${t("Fictional exercise. No learning outcomes measured.|虚构案例，未测量学习效果。")}</small></details></section>`;
}
function updateAudit(target) {
  document.querySelector(".recorded").outerHTML = readback();
  document.querySelector(target)?.focus({ preventScroll: true });
}
document.addEventListener("change", (e) => {
  if (e.target.id !== "checkpoint") return;
  audit.selection = Number(e.target.value);
  audit.answer = null;
  updateAudit("#checkpoint");
});
document.addEventListener("click", (e) => {
  const choice = e.target.closest("[data-judge],[data-turn]");
  if (!choice) return;
  if ("turn" in choice.dataset) {
    audit.step = +choice.dataset.turn;
    audit.answer = null;
    updateAudit(`[data-turn="${audit.step}"]`);
  } else {
    audit.answer = +choice.dataset.judge;
    updateAudit(`[data-judge="${audit.answer}"]`);
  }
});

document.addEventListener("click", (e) => {
  if (e.target.id === "proposeWeek") {
    const ideas = [
      "Ask Willow Studio about a different start date. Sketch the three main steps in a library booking.|询问柳岸是否可调整开始日期，再画出图书馆预约的三个步骤。",
      "Test whether a student can recover when someone else takes their seat. Save one observation with the prototype.|测试座位被人抢先预约时，同学能否顺利改选。将一条观察记录和原型一起保存。",
      "Ask Field Notes to confirm the minimum duration and required dates. Add the reply to my checklist before applying.|向田野手记确认最低时长和必须出席的日期，收到回复后再核对申请条件。",
    ];
    modal(
      "Edit this week’s action|编辑本周行动",
      `<p>${t("Only this note will be saved locally. Your path, available weeks and work samples stay the same.|仅在这台设备上保存此笔记。方向、可用时间和作品记录保持原样。")}</p><textarea id="auditNote" maxlength="500" rows="4" aria-label="${t("Weekly action|本周行动")}">${esc(t(ideas[audit.step]))}</textarea>
      <button id="saveAuditNote">${t(S.weekly?.[S.week] ? "Replace this week’s note|替换本周笔记" : "Save to my plan|保存到周计划")}</button>`,
    );
    $("#auditNote").focus();
  }
  if (e.target.id === "saveAuditNote") {
    const note = $("#auditNote").value.trim();
    if (!note) return $("#auditNote").focus();
    if (
      S.weekly?.[S.week] &&
      !confirm(t("Replace this week’s note?|替换当前的本周笔记？"))
    )
      return;
    S.weekly ??= {};
    S.weekly[S.week] = note;
    $("dialog").close();
    go(3);
  }
});
