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
  return (
    title(
      8,
      "Talk to MixYouth in the live workspace or try the fictional case below.|进入正式工作台与 AI 讨论，也可以先在下方试算小林的选择。",
    ) +
    `<section class="liveCard"><div><small class="kicker">${t("Live workspace · Chinese|正式工作台 · 可访客体验")}</small><h2>${t("Ask about your next step|和 MixYouth 讨论下一步")}</h2>
 <p>${t("Select 免费开始体验 for guest access. The workspace saves chat history. Model outages are flagged there.|选择「免费开始体验」即可进入。正式工作台会保存对话，模型不可用时会注明基础建议。")}</p></div><div>${live("/app/discussion", "Open AI discussion|进入 AI 讨论", "liveLink")}<br>
 <a class="alt" href="https://mixyouth-v79.vercel.app/app/discussion" target="_blank" rel="noopener noreferrer">${t("Alternate entry|备用入口")} <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10L10 2M3 2H10V9" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></a></div></section>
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
 <hr><a href="review.html">${t("Can you catch bad advice? →|你能辨别错误建议吗？ →")}</a></aside></div>`
  );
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
