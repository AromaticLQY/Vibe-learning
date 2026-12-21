let thread = [],
  draftQ = "";
const questions = [
  "Can I apply with only 7 weeks?|我只有 7 周，能申请哪些机会？",
  "What transfers to data analysis?|转数据分析能保留什么？",
  "I have 15 minutes. Where do I start?|我只有 15 分钟，先做什么？",
  "How can I improve my portfolio?|作品集还缺什么？",
  "How should I talk to a mentor?|怎么向导师提问？",
];
const snapshot = () => JSON.stringify(S);
function suggest(q) {
  const spoken = q.replace(
    /(十[一二三四五六七八九]?|[一二三四五六七八九两])(?=\s*个?周)/g,
    (x) =>
      String(
        x === "两"
          ? 2
          : x === "十"
            ? 10
            : (x.startsWith("十") ? 10 : 0) +
              "零一二三四五六七八九".indexOf(x.at(-1)),
      ),
  );
  const match = spoken.match(/(\d+)\s*(?:个?周|weeks?\b)/i);
  const last = thread.at(-1)?.idea;
  const follow =
    /^(why|what about|and |how about|为什么|那|还有|换成|如果)/i.test(q);
  const path = [
    /产品|product|prototype/i,
    /研究生|读研|考研|科研|research/i,
    /留学|海外|abroad/i,
    /数据|data analy/i,
  ].findIndex((r) => r.test(q));
  const named = opportunities.find((o) =>
    o[0]
      .split("|")
      .some((name) => q.toLowerCase().includes(name.toLowerCase())),
  );
  const r =
    named?.[2] ?? (path >= 0 ? path : follow && last ? last.r : S.route);
  const routeRow = pathData[r],
    known = routeRow[1].filter((i) => S.proof[i]),
    gaps = routeRow[1].filter((i) => !S.proof[i]);
  const weeks = match
    ? Number(match[1])
    : follow && last
      ? last.weeks
      : S.hours;
  const busy = /15\s*(分|min)|忙|busy|没时间/i.test(q)
    ? true
    : /45\s*(分|min)|full session/i.test(q)
      ? false
      : S.busy;
  const kind =
    named || match || /机会|实习|申请|投递|intern|appl|opportunit/i.test(q)
      ? "offers"
      : /导师|mentor|interview|面试/i.test(q)
        ? "mentor"
        : /作品|证据|portfolio|proof|evidence/i.test(q)
          ? "proof"
          : path >= 0
            ? "route"
            : /plan|week|priorit|start|minute|下一步|计划|本周|分钟|忙|先做/i.test(
                  q,
                )
              ? "plan"
              : follow && last
                ? last.kind
                : "other";
  const k =
    gaps.find((i) =>
      skills[i][0]
        .split("|")
        .some((x) => q.toLowerCase().includes(x.toLowerCase())),
    ) ?? (r === S.route ? action() : gaps[0]);
  const carry = known.map(skill).join(" · ") || "—";
  const intro =
    t(routeRow[0]) + " · " + t("Evidence on file · |可用证据 · ") + carry;
  let body = "",
    apply = false,
    dest = 3;
  if (kind === "offers") {
    dest = 5;
    if (weeks < 1 || weeks > 16)
      body = t("Choose 1–16 weeks in this example.|示例可选 1 到 16 周。");
    else {
      body =
        weeks +
        t(
          " weeks available. Check duration first, then the required sample.| 周可用。先核对时长，再查看所需作品。",
        ) +
        "\n" +
        opportunities
          .filter((o) => o[2] === r)
          .map(
            (o) =>
              t(o[0]) +
              " · " +
              t(o[1]) +
              " — " +
              (o[3] === null
                ? t("ask about duration|需询问时长")
                : o[3] +
                  t(" wk · | 周 · ") +
                  (weeks < o[3]
                    ? o[3] - weeks + t(" wk short| 周缺口")
                    : t("duration fits|时长符合"))) +
              " · " +
              skill(o[4]) +
              (S.proof[o[4]] ? t(" on file| 已有") : t(" missing| 待补")),
          )
          .join("\n");
      const listing = named ?? opportunities.find((o) => o[2] === r && o[3]);
      if (listing) {
        const missing = !S.proof[listing[4]];
        body +=
          "\n\n" +
          (listing[3] === null
            ? t(
                "Confirm the minimum before deciding.|先问清最低时长，再做决定。",
              )
            : weeks < listing[3]
              ? t(
                  "A stronger sample cannot close a time gap. Check whether the dates can change.|作品再好也无法补足时间，先问能否调整档期。",
                )
              : missing
                ? t(
                    "Time fits. You still need a sample. |时长符合，还需要补作品。",
                  ) + t(skills[listing[4]][1])
                : t(
                    "Both listed checks pass. Confirm other requirements with the organizer.|已满足这两项要求，其余条件仍需向主办方核实。",
                  ));
      }
      apply = weeks !== S.hours || r !== S.route;
    }
  } else if (kind === "other")
    body = t(
      "Try a target path, available weeks, a work sample or a mentor question. Use the live discussion for open questions.|可以告诉我目标方向、可用周数、作品或导师问题。开放问题可以去正式工作台讨论。",
    );
  else if (kind === "mentor") {
    dest = 7;
    body =
      t(
        "Bring one concrete question to your mentor. “I have evidence for |带着具体问题去找导师。「我目前已有这些积累 ",
      ) +
      carry +
      t(". What would convince you I can handle |。为了证明我能做") +
      (k == null ? t(routeRow[3]) : skill(k)) +
      t(" independently?”|，还需要独立展示什么？」");
  } else if (k == null) {
    dest = 4;
    body = t(
      "All examples are present. Ask someone to reproduce a result from your notes.|示例已齐。请同学按你的记录复现一项结果。",
    );
  } else {
    body =
      (kind === "route"
        ? t("Still to build · |还需要 · ") + gaps.map(skill).join(" · ") + "\n"
        : "") +
      (busy
        ? t(
            "15 min · Write one observation and a question. |15 分钟 · 先记一条观察和一个疑问。",
          )
        : t("45 min · |45 分钟 · ")) +
      t(skills[k][1]) +
      "\n" +
      t(skills[k][3]) +
      "\n" +
      t("Evidence to aim for · |预期作品 · ") +
      t(skills[k][2]);
    apply = true;
  }
  return {
    r,
    k,
    busy,
    weeks,
    kind,
    body: intro + "\n" + body,
    apply,
    dest,
    state: snapshot(),
  };
}
// Public case builder. No model assets, credentials or private notes.
const liveBase = "https://stellartrack-campus-os.likecf0624.chatgpt.site";
function live(path, label, cls = "") {
  return `<a class="${cls}" href="${liveBase}${path}" rel="noopener noreferrer" target="_blank">${t(label)} <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10L10 2M3 2H10V9" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></a>`;
}
function livePanel() {
  const parts = [
    ["/app/routes", "Compare paths|比较方向"],
    ["/app/resources", "Find resources|查找资料"],
    ["/app/preparation?new=1", "Prepare materials|准备材料"],
    ["/app/human", "Human support|真人支持"],
  ];
  return `<div class="real"><div class="row"><b>${t("Explore the Chinese product|进入 MixYouth 正式工作台")}</b><div class="cluster">${wrap(parts, ([path, label]) => live(path, label))}</div></div>
 <small>${t("Opens in a new tab. Guest access is available. The sample below stays here.|新标签页打开，可选择访客体验。这里的示例不会自动同步。")}</small></div>`;
}
function resetAI() {
  clearCoach();
  thread = [];
  draftQ = "";
}
function refreshChat() {
  if (location.hash === "#assistant") {
    render();
    const box = $("#history");
    box.scrollTop = box.scrollHeight;
  }
}
function askAI(q) {
  q = q.trim().slice(0, 500);
  if (!q) return;
  const idea = suggest(q);
  draftQ = "";
  thread.push({ q, idea });
  thread = thread.slice(-8);
  refreshChat();
}
function brief(entry) {
  const a = entry.idea;
  return [
    t(
      "Fictional case. Please respond in English. Lin is a second-year humanities student.|以下为虚构案例。小林是大二文科生。",
    ),
    entry.q,
    a.body,
    ...(a.k == null
      ? []
      : [
          t("Example only · |作品样例 · ") + t(excerpts[a.k][0]),
          t("Untested · |待核实 · ") + t(excerpts[a.k][1]),
        ]),
    t(
      "Separate known facts from unknowns. Suggest one small test and ask one question that could change my decision.|请分开说明已知条件和不确定的地方，设计一次小验证，再问一个可能改变我决定的问题。",
    ),
  ].join("\n");
}
function notesFor(a) {
  if (a.kind === "offers") {
    const fit = opportunities.filter(
      (o) => o[2] === a.r && o[3] && o[3] <= a.weeks,
    );
    const unknown = opportunities.find((o) => o[2] === a.r && !o[3]);
    const first = fit.find((o) => !S.proof[o[4]]) ?? fit[0];
    return first
      ? t(first[0]) +
          " · " +
          (S.proof[first[4]]
            ? t(
                "Check that my evidence answers the brief. |核实我的作品是否回应了要求。",
              )
            : t(skills[first[4]][1])) +
          "\n" +
          t(excerpts[first[4]][1])
      : unknown
        ? t(unknown[0]) +
          t(
            " · Ask for the exact number of weeks before committing.| · 在承诺参加前先问清最低周数。",
          )
        : t(
            "Look for a shorter placement. Verify its dates before preparing a new sample.|找一个周期更短的机会，先核实时间再准备作品。",
          );
  }
  return a.k == null || a.kind === "mentor"
    ? a.body
    : [
        t(skills[a.k][1]),
        t(skills[a.k][3]),
        a.busy
          ? t("Save one observation as a draft.|记一条观察，存成草稿。")
          : t(skills[a.k][2]),
      ].join("\n");
}
function paperTrail(a) {
  if (a.kind !== "offers" || a.weeks < 1 || a.weeks > 16) return "";
  return `<details class="sample"><summary>${t("Inspect listing requirements|核对公告条件")}</summary>${wrap(
    opportunities.filter((o) => o[2] === a.r),
    (o) =>
      `<p><b>${t(o[0])}</b> · ${o[3] === null ? t("No minimum listed|最低时长未公布") : t("Minimum |至少 ") + o[3] + t(" weeks| 周")} · ${skill(o[4])}</p>`,
  )}</details>`;
}
function advisor() {
  const last = thread.at(-1),
    a = last?.idea,
    stale = a && a.state !== snapshot();
  return `<div class="kicker">${t("Career guidance · |生涯指导 · ")}${week()}</div>
 <h1>${t("What’s your next move?|下一步，想试试什么？")}</h1>
 ${conversation()}
 ${readback()}
 <div class="row localTag"><h2>${t("Check the rules yourself|自己核对条件")}</h2>${live("/app/discussion", "Chinese workspace|中文工作台", "liveLink")}</div>
 <p>${t("This separate exercise uses Lin’s saved path and fictional notices. It works offline.|以下独立练习使用小林已保存的方向和虚构公告，无需联网。")}</p>
 <div class="consult"><section class="card"><div class="row"><strong>${t("Lin’s case · local rules|小林的案例 · 本地规则")}</strong><button class="text" data-chat="wipe">${t("Clear|清空")}</button></div>
 <div id="history" aria-live="polite">${thread.length ? wrap(thread, (x) => `<p class="question">${esc(x.q)}</p><small>${t("Rule check|条件核对")}</small><p>${esc(x.idea.body)}</p>`) : `<p>${t("Willow Studio wants eight weeks and a prototype. Lin has interview notes and seven weeks. Would an extra week solve both problems?|柳岸工作室要求至少八周和一份原型。小林有访谈记录和七周时间。多出一周，两个问题就都解决了吗？")}</p>`}</div>
 <form id="ask"><textarea aria-label="${t("Question|问题")}" maxlength="500" required rows="2" placeholder="${t(questions[0])}">${esc(draftQ)}</textarea><div class="row"><small>${t("Fictional details only · stays here|只填虚构信息 · 不自动外发")}</small><button>${t("Check →|试算 →")}</button></div></form>
 ${last ? `<button id="previewJump" class="text" data-chat="jump">${t("Review plan ↓|查看计划预览 ↓")}</button>` : ""}
 <div class="prompts">${wrap(questions, (q, i) => `<button class="light" data-chat="${i}">${t(q)}</button>`)}</div>
 ${
   last
     ? `<details class="sample"><summary>${t("Take this case into the live discussion|带着这个案例去正式工作台讨论")}</summary>
 <p>${t("Check the text, copy it, then paste it into the discussion. No stored notes are included.|检查内容后复制，进入讨论页粘贴。下方不包含已保存的个人笔记。")}</p>
 <textarea rows="6" id="caseText" aria-label="${t("Case brief|案例简报")}">${esc(last.brief ?? brief(last))}</textarea>
 <div class="cluster"><button data-chat="copy">${t("Copy brief|复制简报")}</button>${live("/app/discussion", "Open discussion|打开讨论页")}</div></details>`
     : ""
 }
 </section>
 <aside class="card"><small class="kicker">${t("Plan preview|计划预览")}</small><h2>${t(route()[0])}</h2>${bar(route())}<p>${week()} · ${S.hours} ${t("weeks available|周可用")}</p>
 ${a ? paperTrail(a) : ""}
 ${a?.k != null && a.kind !== "offers" ? sample(a.k) : ""}
 ${stale ? `<p>${t("The record changed. Recheck before saving.|档案已变更，请重新核对后再保存。")}</p><button data-chat="again">${t("Recheck|重新核对")}</button>` : a && a.apply ? `<hr><h3>${t("Proposed change|拟议调整")}</h3><p>${t(pathData[a.r][0])} · ${a.kind === "offers" ? a.weeks + t(" weeks| 周") : skill(a.k) + (a.busy ? " · 15 min" : " · 45 min")}</p><p>${t("No work samples will be added.|这一步不会添加作品证据。")}</p><button data-chat="apply">${t("Confirm & open →|确认并查看 →")}</button>` : btn("go:" + (a?.dest ?? 2), "Inspect workspace →|查看工作台 →", "light")}
 ${last && !stale ? `<hr><label>${t("Draft an action in your own words|用自己的话确定本周行动")}<textarea id="commitment" maxlength="500" rows="4">${esc((last.edit ?? notesFor(a)).slice(0, 500))}</textarea></label><button data-chat="commit">${t("Save as this week’s note|保存为本周行动笔记")}</button>` : ""}
 <hr><a href="review.html">${t("Can you catch bad advice? →|你能辨别错误建议吗？ →")}</a></aside></div>`;
}

document.addEventListener("input", (e) => {
  if (e.target.matches("#ask textarea")) draftQ = e.target.value;
  if (e.target.id === "caseText" && thread.length)
    thread.at(-1).brief = e.target.value;
  if (e.target.id === "commitment" && thread.length)
    thread.at(-1).edit = e.target.value;
});
document.addEventListener("keydown", (e) => {
  if (
    e.target.matches("#ask textarea") &&
    e.key === "Enter" &&
    !e.shiftKey &&
    !e.isComposing
  ) {
    e.preventDefault();
    e.target.form.requestSubmit();
  }
});
document.addEventListener("submit", (e) => {
  if (e.target.id === "ask") {
    e.preventDefault();
    askAI($("#ask textarea").value);
  }
});
document.addEventListener("click", (e) => {
  const op = e.target.closest("[data-chat]")?.dataset.chat;
  if (op === undefined) return;
  if (op === "jump")
    return $(".consult aside").scrollIntoView({ block: "start" });
  if (op === "review") {
    const i = action() ?? ids()[5];
    draftQ =
      t("Help me review this portfolio sample. |请帮我复盘这份作品。") +
      skill(i) +
      " · " +
      t(excerpts[i][0]) +
      " " +
      t(skills[i][3]);
    chatSession.draft = draftQ;
    return go(8);
  }
  if (op === "again") return askAI(thread.at(-1).q);
  if (op === "copy") {
    const box = $("#caseText");
    box.select();
    try {
      navigator.clipboard.writeText(box.value).then(
        () => notice("Copied|已复制"),
        () => notice("Selected. Copy the text manually.|已选中，请手动复制。"),
      );
    } catch {
      notice("Selected. Copy the text manually.|已选中，请手动复制。");
    }
    return;
  }
  if (op === "wipe") {
    thread = [];
    draftQ = "";
  } else if (op === "commit") {
    if (thread.at(-1).idea.state !== snapshot()) return refreshChat();
    const note = $("#commitment").value.trim();
    if (note) {
      if (
        S.weekly?.[S.week] &&
        !confirm(t("Replace this week’s note?|替换已有的本周行动笔记？"))
      )
        return;
      S.weekly ??= {};
      S.weekly[S.week] = note;
      return go(3);
    }
  } else if (op === "apply") {
    const a = thread.at(-1)?.idea;
    if (a?.apply && a.state === snapshot()) {
      if (S.route !== a.r) {
        S.route = a.r;
        node = undefined;
        S.mentor = false;
      }
      if (a.kind === "offers") {
        S.hours = a.weeks;
        category = "mine";
        filter = "all";
      } else {
        S.plan = [a.k, ...S.plan.filter((i) => i !== a.k)];
        S.busy = a.busy;
      }
      return go(a.dest);
    }
  } else return askAI(t(questions[+op]));
  refreshChat();
});

// Direct conversation is separate from the local rules and the saved portfolio.
// Only the allowlisted fictional context below crosses the network boundary.
let serviceState = "idle";
function providerMessage() {
  return t(
    {
      idle: "Live chat was unavailable at the last release check. You can check again or explore a recorded exchange.|发布时实时服务暂不可用。可重新检查，或先体验真实对话回放。",
      pending: "Checking the service…|正在检查服务…",
      ready:
        "Service available. Responses depend on the shared allowance.|服务可用，实际回复受共享额度限制。",
      offline:
        "Live AI is unavailable. Your question stays here. Try the recorded conversation below.|实时 AI 暂不可用，问题已保留。可以体验下方实测对话。",
    }[serviceState],
  );
}
const coachEndpoint = liveBase + "/portfolio/coach";
const freshCoach = () => ({
  messages: [],
  draft: "",
  settings: {},
  request: null,
  problem: "",
  shareLast: true,
  draftNote: null,
});
let chatSession = freshCoach();
const coachScenario = () => ({
  path: chatSession.settings.path ?? S.route,
  weeks: chatSession.settings.weeks ?? S.hours,
  minutes: chatSession.settings.minutes ?? (S.busy ? 15 : 45),
});
function coachFacts() {
  const { path, weeks, minutes } = coachScenario(),
    track = pathData[path];
  const known =
    track[1]
      .filter((i) => S.proof[i])
      .map(skill)
      .join(", ") || t("None|暂无");
  const focus = path === S.route ? action() : track[1].find((i) => !S.proof[i]);
  const facts = [
    t("Fictional second-year humanities student. |虚构大二文科生。") +
      t(track[0]),
    weeks +
      t(" weeks available · | 周可用 · ") +
      minutes +
      t(" minutes today| 分钟可用于今天的任务"),
    t("Evidence on file · |证据清单 · ") + known,
    ...opportunities
      .filter((o) => o[2] === path)
      .map(
        (o) =>
          t(o[0]) +
          " · " +
          t(o[1]) +
          " · " +
          (o[3] === null
            ? t("minimum unknown|时长待确认")
            : t("minimum |至少 ") + o[3] + t(" weeks| 周")) +
          " · " +
          t("requires |需要 ") +
          skill(o[4]),
      ),
    ...(focus == null
      ? []
      : [
          t("Missing · |待补 · ") + skill(focus),
          t("Illustrative example only · |仅供参考的作品样例 · ") +
            t(excerpts[focus][0]),
          t("Still to test · |有待验证 · ") + t(excerpts[focus][1]),
        ]),
  ];
  return facts.join("\n").slice(0, 900);
}
const coachSignature = () => JSON.stringify([snapshot(), coachScenario()]);
const previousTurn = () => {
  const prev = chatSession.messages.at(-1);
  if (
    !prev ||
    prev.signature !== coachSignature() ||
    prev.language !== (zh ? "zh" : "en")
  )
    return "";
  return [prev.question.slice(0, 120), prev.answer.slice(0, 198)].join("\n");
};
function coachExamples() {
  const { path } = coachScenario();
  const listing = opportunities.find((o) => o[2] === path && o[3]);
  return [
    [
      t("Check my options|核对机会"),
      t("Could I apply to |我能申请") +
        t(listing[0]) +
        t(
          "? Which conditions can I verify and what is still uncertain?|吗？哪些条件能确认，还有什么不确定？",
        ),
    ],
    [
      t("Plan one session|安排今天"),
      t(
        "Give me one task I can finish today. How can I check whether it worked?|今天能完成一件什么事？怎么检验效果？",
      ),
    ],
    [
      t("Challenge my work|挑出薄弱点"),
      t(
        "What assumption in the sample could fail? Design a small test before I add it to my portfolio.|这份作品样例里哪个假设最可能出错？加入作品集前怎样做小规模验证？",
      ),
    ],
  ];
}
function coachSelectors() {
  const { path, weeks, minutes } = coachScenario();
  const select = (name, label, choices, value) =>
    `<label>${t(label)}<select data-setting="${name}" ${chatSession.request ? "disabled" : ""}>${wrap(choices, ([val, title]) => `<option value="${val}" ${val === value ? "selected" : ""}>${esc(title)}</option>`)}</select></label>`;
  return `<div class="coachSettings">
 ${select(
   "path",
   "Try a path|试选方向",
   pathData.map((item, i) => [i, t(item[0])]),
   path,
 )}
 ${select(
   "weeks",
   "Availability|可用时长",
   Array.from({ length: 16 }, (_, i) => [
     i + 1,
     i + 1 + t(i ? " weeks| 周" : " week| 周"),
   ]),
   weeks,
 )}
 ${select(
   "minutes",
   "Today|今天",
   [15, 45].map((m) => [m, m + t(" min| 分钟")]),
   minutes,
 )}
 </div>`;
}
function scenarioCheck() {
  const { path, weeks } = coachScenario();
  const items = opportunities.filter((o) => o[2] === path);
  return `<div class="caseCheck" aria-live="polite">
  <div class="row"><small>${t("Fictional notices · checked on this device|虚构公告 · 本机核对")}</small>
  ${path === 0 && [7, 8].includes(weeks) ? `<button class="text" data-ai="swap" ${chatSession.request ? "disabled" : ""}>${weeks === 7 ? t("Try 8 weeks|试试 8 周") : t("Try 7 weeks|试试 7 周")} ↔</button>` : ""}</div>
  <div class="caseGrid">${wrap(items, (o) => {
    const minimum = o[3],
      gap = minimum - weeks,
      proof = !!S.proof[o[4]];
    const duration =
      minimum === null
        ? t("Ask about duration|时长待确认")
        : gap > 0
          ? gap + t(gap === 1 ? " week short| 周缺口" : " weeks short| 周缺口")
          : t("Duration met|时长符合");
    const requirement =
      minimum === null
        ? t("No published minimum|未公布最低时长")
        : t("Minimum |至少 ") + minimum + t(" weeks| 周");
    return `<details class="checkItem"><summary>${t(o[0])}
      <span class="checkDuration ${minimum !== null && gap <= 0 ? "ready" : ""}">${duration}</span>
      <span>${proof ? t("On file · |已有 · ") : t("Missing · |缺少 · ")}${skill(o[4])}</span></summary>
      <small>${t(o[1])} · ${requirement}. ${t("Bring a sample of your work in |需提供作品 · ")}${skill(o[4])}.</small>
      <button class="text" ${chatSession.request ? "disabled" : ""} data-ai="check" data-index="${opportunities.indexOf(o)}">${t("Draft a question|生成提问草稿")} ↗</button>
    </details>`;
  })}</div></div>`;
}
function briefForCopy() {
  return [
    t(
      "Coach this fictional student in English. Use the supplied notices only. Check duration and evidence separately, flag unknowns and give one testable action for today.|请用中文指导这名虚构学生。只依据所给公告，分别核对时长与作品，指出未知条件，给出今天可验证的一步。",
    ),
    coachFacts(),
    chatSession.draft.trim() || coachExamples()[0][1],
  ].join("\n\n");
}
function handoff() {
  return `<details class="coachInfo alternate"><summary>${t("Use your own AI chat|用自己的 AI 对话继续")}</summary>
  <p>${t("Review the fictional brief below. Copy and paste it into your preferred chat. Nothing is sent by this button. Leave out personal details.|先核对下方的虚构简报，自行复制粘贴到常用的 AI。复制按钮不会发送内容。请勿填写个人信息。")}</p>
  <textarea id="copyBrief" rows="5" readonly aria-label="${t("Brief to copy|待复制简报")}">${esc(briefForCopy())}</textarea>
  <div class="cluster"><button class="light" data-ai="copy">${t("Copy prompt|复制提问")}</button><a target="_blank" rel="noopener noreferrer" href="https://chatgpt.com/">${t("Open ChatGPT ↗|打开 ChatGPT ↗")}</a></div>
  <p role="status" class="copyStatus"></p></details>`;
}
function coachMessage(x) {
  return `<div class="coachExchange"><p class="coachQuestion">${esc(x.question)}</p>
 <small>${t("AI suggestion · DeepSeek|AI 建议 · DeepSeek")} · ${esc(x.label)}</small>
 <p class="coachReply">${esc(x.answer)}</p></div>`;
}
function coachProblem(problem) {
  return t(
    {
      personal:
        "Remove personal contact information, long numbers or credentials first.|请先去掉联系方式、长串号码或密钥。",
      422: "Use only fictional details. Remove contact information or other identifiers.|请只用虚构信息，去除联系方式或身份信息。",
      429: "A request limit was reached. Wait at least six seconds. If the shared allowance is exhausted, use the local check below.|触发调用限制。请至少等六秒后重试。若共享额度已用完，可在下方用本地规则核对。",
      400: "Check the question and try a shorter version.|请检查问题并尝试简短提问。",
      413: "Shorten the question and try again.|请缩短问题后重试。",
      cancelled:
        "Stopped waiting. The request may still count toward the limit.|已停止等待。本次请求仍可能计入额度。",
      timeout:
        "No answer arrived in time. Your question is here to retry.|未能及时收到回答。问题已保留，可以重试。",
      stale:
        "The sample changed. Review it before asking again.|示例已变更。请重新核对后再提问。",
    }[problem] ||
      "AI couldn’t respond. Your question is here. Check the notices above or copy the prompt to another chat.|AI 暂时无法回答。问题已保留，可核对上方公告，或复制提问到其他对话。",
  );
}
function coachEditor(x) {
  if (!x || chatSession.request) return "";
  if (x.signature !== coachSignature())
    return `<p class="coachWarning">${t("Your scenario changed. Ask again before adding a note.|示例条件已变更，请重新提问再记入计划。")}</p>`;
  if (chatSession.draftNote === null)
    return `<div class="row coachReflect"><small>${t("Check the requirements before acting.|行动前请核对条件。")}</small><button data-ai="edit" class="light">${t("Edit into a weekly note|改写为本周行动")}</button></div>`;
  return `<div class="coachEdit"><label>${t("What will you do this week? Use fictional details.|这周你会做什么？只填虚构信息。")}<textarea id="coachNote" rows="4" maxlength="500">${esc(chatSession.draftNote)}</textarea></label>
 <small>${t("Only this note is saved to Lin’s current week. Paths and evidence stay unchanged.|仅在小林的本周计划中保存笔记，不改变方向和成果。")}</small>
 <div class="cluster"><button data-ai="save">${t(S.weekly?.[S.week] ? "Replace this week’s note|替换本周笔记" : "Confirm & save note|确认保存笔记")}</button><button data-ai="discard" class="text">${t("Discard edit|放弃修改")}</button></div></div>`;
}
function conversation() {
  const prior = previousTurn(),
    last = chatSession.messages.at(-1),
    pending = chatSession.request;
  const display = chatSession.messages.length || pending;
  return `<section class="coach" aria-label="${t("AI guidance|AI 指导")}">
 <div class="coachTop"><div class="row"><div class="cluster"><span class="petal" aria-hidden="true">✽</span><strong>${t("MixYouth AI · Sample student|MixYouth AI · 虚构学生")}</strong></div>
 <button class="text" data-ai="clear">${t("Clear chat|清空对话")}</button></div>
 ${coachSelectors()}</div>
 ${scenarioCheck()}
 <div class="coachBody">
 <div class="providerRow"><span role="status">${providerMessage()}</span><div class="cluster"><button class="text" data-ai="probe" ${serviceState === "pending" || pending ? "disabled" : ""}>${t("Check service|检查服务")}</button><button class="light" data-ai="replay">${t("Review 3 replies ↓|查看三轮回复 ↓")}</button></div></div>
 ${display ? `<div id="coachTurns" role="log" aria-label="${t("Messages|对话")}">${wrap(chatSession.messages, coachMessage)}${pending ? `<p class="coachQuestion">${esc(pending.question)}</p><p role="status" class="waiting">${t("Waiting for DeepSeek…|正在等待 DeepSeek 回复…")}</p>` : ""}</div>` : ""}
 ${coachEditor(last)}
 <form id="coachForm">
 ${!display ? `<div class="coachExamples">${wrap(coachExamples(), ([label], i) => `<button type="button" class="light" data-ai="example" data-i="${i}">${label}</button>`)}</div>` : ""}
 <textarea id="coachQuestion" required maxlength="500" aria-label="${t("Question for MixYouth AI|给 MixYouth AI 的问题")}" rows="${display ? 2 : 3}" placeholder="${t(last ? "What else would you like to check?|还想核对什么？" : "What should I work on before applying? Try a prompt above or write your own.|申请前先准备什么？选择上面的例子或直接提问。")}" ${pending ? "disabled" : ""}>${esc(pending?.question ?? chatSession.draft)}</textarea>
 ${prior ? `<label class="includeTurn"><input type="checkbox" id="coachPrior" ${chatSession.shareLast ? "checked" : ""} ${pending ? "disabled" : ""}>${t("Include an excerpt of the last AI exchange|包含上一轮问答节选")}</label>` : ""}
 ${chatSession.problem ? `<p class="coachWarning" role="alert">${coachProblem(chatSession.problem)}</p>` : ""}
 <div class="coachSendRow"><small>${t("Send shares your question, the fictional scenario and any selected excerpt with DeepSeek via MixYouth. Use no personal data.|发送后，MixYouth 会将问题、虚构条件和勾选的问答节选交给 DeepSeek。请勿填写个人信息。")}</small>
 ${pending ? `<button type="button" data-ai="stop" class="light">${t("Cancel|取消")}</button>` : `<button id="coachSend" ${serviceState === "pending" ? "disabled" : ""}>${t(chatSession.problem ? "Retry →|重试 →" : "Send to AI →|发送给 AI →")}</button>`}
 </div></form>
 ${!pending ? handoff() : ""}
 <details class="coachInfo privacy"><summary>${t("Review shared context & limits|核对发送内容和额度")}</summary>
 <p id="coachFacts">${esc(coachFacts())}</p>
 ${prior && chatSession.shareLast ? `<p>${esc(prior)}</p>` : ""}
 <small>${t("Saved notes stay on this device. Chat clears on refresh. Five requests per hour, six seconds apart. Shared pool of 30 per day and 300 in total. AI can make mistakes.|已保存的笔记只保存在本机。刷新会清空对话。每小时限五次，间隔六秒。共享额度每天三十次，累计三百次。AI 可能出错。")}</small></details>
 </div></section>`;
}
function coachRender(focus) {
  if (location.hash !== "#assistant") return;
  const panel = $(".coach");
  if (!panel) return;
  const open = $(".privacy")?.open;
  const alt = $(".alternate")?.open;
  panel.outerHTML = conversation();
  $(".privacy").open = !!open;
  if ($(".alternate")) $(".alternate").open = !!alt;
  const log = $("#coachTurns");
  if (log) log.scrollTop = log.scrollHeight;
  if (focus) $(focus)?.focus({ preventScroll: true });
}
function clearCoach() {
  chatSession.request?.controller.abort();
  chatSession = freshCoach();
}
async function sendCoach() {
  const question = $("#coachQuestion").value.trim();
  if (chatSession.request || !question || serviceState === "pending") return;
  chatSession.draft = question;
  if (
    /(?:[\w.+-]+@[\w.-]+\.[a-z]{2,}|\d{10,}|sk-[a-z0-9_-]{12,}|\+?\d[\d ()-]{8,}\d)/i.test(
      question,
    )
  ) {
    chatSession.problem = "personal";
    coachRender("#coachQuestion");
    return;
  }
  const prior = chatSession.shareLast ? previousTurn() : "";
  const language = zh ? "zh" : "en",
    ctx = coachScenario();
  const request = {
    question,
    signature: coachSignature(),
    controller: new AbortController(),
    language,
    label: t(pathData[ctx.path][0]) + " · " + ctx.weeks + t(" wk| 周"),
  };
  const body = JSON.stringify({
    question,
    context: coachFacts(),
    language,
    prior,
  });
  chatSession.request = request;
  chatSession.problem = "";
  chatSession.draftNote = null;
  coachRender();
  const timeout = setTimeout(() => request.controller.abort(), 20000);
  try {
    const response = await fetch(coachEndpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      credentials: "omit",
      referrerPolicy: "no-referrer",
      redirect: "error",
      body,
      signal: request.controller.signal,
    });
    if (chatSession.request !== request) return;
    if (!response.ok) {
      if ([502, 503].includes(response.status)) serviceState = "offline";
      chatSession.problem = String(response.status);
      return;
    }
    const { answer } = await response.json();
    if (chatSession.request !== request) return;
    if (typeof answer !== "string" || !answer.trim())
      throw Error("Missing answer");
    if (request.signature !== coachSignature()) {
      chatSession.problem = "stale";
      return;
    }
    serviceState = "ready";
    chatSession.messages.push({
      question,
      signature: request.signature,
      label: request.label,
      language,
      answer: answer.trim().slice(0, 1600),
    });
    chatSession.messages = chatSession.messages.slice(-8);
    chatSession.draft = "";
  } catch {
    if (chatSession.request === request)
      chatSession.problem = request.controller.signal.aborted
        ? "timeout"
        : "unavailable";
  } finally {
    clearTimeout(timeout);
    if (chatSession.request === request) {
      chatSession.request = null;
      coachRender();
    }
  }
}
document.addEventListener("input", (e) => {
  if (e.target.id === "coachQuestion") {
    chatSession.draft = e.target.value;
    if ($("#copyBrief")) $("#copyBrief").value = briefForCopy();
    if ($(".copyStatus")) $(".copyStatus").textContent = "";
  }
  if (e.target.id === "coachNote") chatSession.draftNote = e.target.value;
});
document.addEventListener("submit", (e) => {
  if (e.target.id === "coachForm") {
    e.preventDefault();
    sendCoach();
  }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "coachPrior") {
    chatSession.shareLast = e.target.checked;
    coachRender("#coachPrior");
  }
  if (e.target.dataset.setting) {
    const key = e.target.dataset.setting;
    chatSession.settings[key] = Number(e.target.value);
    chatSession.problem = "";
    chatSession.draftNote = null;
    coachRender(`[data-setting="${key}"]`);
  }
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-ai]");
  if (!b || (chatSession.request && !["stop", "clear"].includes(b.dataset.ai)))
    return;
  switch (b.dataset.ai) {
    case "replay":
      $(".recorded")?.scrollIntoView({ block: "start" });
      $(".replayTabs button")?.focus({ preventScroll: true });
      break;
    case "probe": {
      if (serviceState === "pending") return;
      serviceState = "pending";
      coachRender();
      const request = new AbortController();
      const stop = setTimeout(() => request.abort(), 7500);
      fetch(coachEndpoint, {
        method: "GET",
        credentials: "omit",
        redirect: "error",
        referrerPolicy: "no-referrer",
        signal: request.signal,
        cache: "no-store",
      })
        .then((response) =>
          response.ok ? response.json() : { available: false },
        )
        .then((result) => {
          serviceState = result.available === true ? "ready" : "offline";
        })
        .catch(() => {
          serviceState = "offline";
        })
        .finally(() => {
          clearTimeout(stop);
          coachRender('[data-ai="probe"]');
        });
      break;
    }
    case "swap":
      chatSession.settings.weeks = coachScenario().weeks === 7 ? 8 : 7;
      chatSession.problem = "";
      chatSession.draftNote = null;
      coachRender('[data-ai="swap"]');
      break;
    case "check": {
      const o = opportunities[Number(b.dataset.index)];
      chatSession.draft =
        t(o[0]) +
        t(" · With | · 我有 ") +
        coachScenario().weeks +
        t(
          " weeks, which requirements are met? What needs proof or clarification?| 周时间，哪些条件符合？还缺什么证据，要向谁确认？",
        );
      chatSession.problem = "";
      coachRender("#coachQuestion");
      $("#coachQuestion").scrollIntoView({ block: "nearest" });
      break;
    }
    case "copy": {
      const area = $("#copyBrief"),
        status = $(".copyStatus");
      area.select();
      status.textContent = t(
        "Select and copy the text above.|请选中并复制上方内容。",
      );
      navigator.clipboard
        ?.writeText(area.value)
        .then(() => {
          status.textContent = t(
            "Copied. Paste it into your chat.|已复制，请到对话中粘贴。",
          );
        })
        .catch(() => {});
      break;
    }
    case "example":
      chatSession.draft = coachExamples()[Number(b.dataset.i)][1];
      chatSession.problem = "";
      coachRender("#coachQuestion");
      break;
    case "stop":
      chatSession.request?.controller.abort();
      chatSession.request = null;
      chatSession.problem = "cancelled";
      coachRender();
      break;
    case "clear":
      clearCoach();
      coachRender();
      break;
    case "edit":
      chatSession.draftNote = chatSession.messages.at(-1).answer.slice(0, 500);
      coachRender("#coachNote");
      break;
    case "discard":
      chatSession.draftNote = null;
      coachRender();
      break;
    case "save": {
      const x = chatSession.messages.at(-1),
        note = chatSession.draftNote?.trim();
      if (!note) {
        $("#coachNote")?.focus();
        return;
      }
      if (x?.signature !== coachSignature()) {
        coachRender();
        return;
      }
      if (
        S.weekly?.[S.week] &&
        !confirm(t("Replace this week’s note?|替换当前的本周笔记？"))
      )
        return;
      S.weekly ??= {};
      S.weekly[S.week] = note;
      chatSession.draftNote = null;
      go(3);
      break;
    }
  }
});
