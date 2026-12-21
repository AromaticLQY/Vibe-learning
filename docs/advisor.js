// Public scenario logic. Model text is never parsed as an action.
let thread = [],
  engine = null,
  phase = "off",
  percent = 0,
  alarm,
  draftQ = "",
  partial = "";
const questions = [
  "Can I apply with only 7 weeks?|我只有 7 周，能申请哪些机会？",
  "What transfers to data analysis?|转数据分析能保留什么？",
  "I have 15 minutes. Where do I start?|我只有 15 分钟，先做什么？",
  "How can I improve my portfolio?|作品集还缺什么？",
  "How should I talk to a mentor?|怎么向导师提问？",
];
const snapshot = () => JSON.stringify(S);
function suggest(q) {
  const match = q.match(/(\d+)\s*(?:个?周|weeks?\b)/i);
  const last = thread.at(-1)?.idea;
  const follow =
    /^(why|what about|and |how about|为什么|那|还有|换成|如果)/i.test(q);
  const path = [
    /产品|product|prototype/i,
    /研究生|读研|考研|科研|research/i,
    /留学|海外|abroad/i,
    /数据|data analy/i,
  ].findIndex((r) => r.test(q));
  const r = path >= 0 ? path : follow && last ? last.r : S.route;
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
    match || /机会|实习|申请|投递|intern|appl|opportunit/i.test(q)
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
      apply = weeks !== S.hours || r !== S.route;
    }
  } else if (kind === "other")
    body = t(
      "Try a target path, available weeks, a work sample or a mentor question. Enable local AI for open-ended discussion.|可以告诉我目标方向、可用周数、作品或导师问题。开启本机 AI 后可自由讨论。",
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
function stopAI(failed = false) {
  clearTimeout(alarm);
  engine?.terminate();
  engine = null;
  phase = failed ? "failed" : "off";
  partial = "";
  percent = 0;
}
function resetAI() {
  stopAI();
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
function arm(ms) {
  clearTimeout(alarm);
  alarm = setTimeout(() => {
    stopAI(true);
    refreshChat();
  }, ms);
}
function startAI() {
  phase = "loading";
  arm(900000);
  try {
    const worker = (engine = new Worker("generate.js?v=d528c2d184f0", {
      type: "module",
    }));
    worker.onerror = () => {
      if (engine === worker) {
        stopAI(true);
        refreshChat();
      }
    };
    worker.onmessage = ({ data }) => {
      if (worker !== engine) return;
      if (data.percent >= 0) {
        percent = data.percent;
        if ($("#progressAI")) $("#progressAI").textContent = percent + "%";
        return;
      }
      if ("chunk" in data) {
        partial = data.chunk;
        if ($("#stream")) {
          $("#stream").textContent = partial;
          $("#history").scrollTop = $("#history").scrollHeight;
        }
        return;
      }
      clearTimeout(alarm);
      if (data.failed) stopAI(true);
      else {
        phase = "ready";
        if (data.answer) thread.at(-1).answer = data.answer;
        partial = "";
      }
      refreshChat();
    };
    worker.postMessage({ load: true });
  } catch {
    stopAI(true);
  }
  refreshChat();
}
function askAI(q) {
  q = q.trim().slice(0, 500);
  if (!q || phase === "thinking") return;
  const idea = suggest(q);
  draftQ = "";
  thread.push({ q, idea });
  thread = thread.slice(-8);
  if (phase === "ready") {
    phase = "thinking";
    arm(300000);
    const messages = [
      {
        role: "system",
        content:
          t(
            "Coach a fictional undergraduate. Use the sample below. Give two short sentences in English, an action and a test. Never invent facts or promise outcomes. Use this planning context only: |你是虚构大学生的生涯导师。结合样例只写两句中文，第一句给行动，第二句给检验方法，限60字。不要虚构信息或承诺结果。参考以下规划资料：",
          ) +
          idea.body +
          (idea.k == null
            ? ""
            : "\n" +
              t("Example for review · |待评作品样例 · ") +
              t(excerpts[idea.k][0])),
      },
    ];
    for (const item of thread.slice(-2, -1))
      messages.push(
        { role: "user", content: item.q.slice(0, 120) },
        {
          role: "assistant",
          content: (item.answer || item.idea.body).slice(0, 140),
        },
      );
    messages.push({
      role: "user",
      content:
        q.slice(0, 500) +
        "\n" +
        t(
          "Focus on one concrete example. How could I check if it works? Answer in under 45 words.|请用一个具体例子说明怎样验证，限两句话。",
        ),
    });
    engine.postMessage({ messages });
  }
  refreshChat();
}
function advisor() {
  const last = thread.at(-1),
    a = last?.idea;
  const labels = {
    off: "Guided mode · rules|引导模式 · 规则匹配",
    failed:
      "Model unavailable · rules active. Retry on desktop over HTTPS.|模型不可用 · 已切回规则模式，可在桌面端 HTTPS 页面重试。",
    loading: "Loading · questions still use rules|加载中 · 暂用规则回答",
    ready: "On-device AI ready|本机 AI 已就绪",
    thinking: "Generating on this device…|正在本机生成…",
  };
  return (
    title(
      8,
      "Try a change before you commit. Use fictional details only. Chat clears on reload.|先试着调整，再决定是否采纳。只填虚构信息，对话刷新即清空。",
    ) +
    `<div class="bar"><div><b role="status">${t(labels[phase])} <span id="progressAI">${phase === "loading" ? percent + "%" : ""}</span></b><br><small>${t("Qwen2.5 0.5B · ~500 MB from Hugging Face & jsDelivr. Desktop recommended. Allow a few minutes. Verify the answer.|Qwen2.5 0.5B · 需从 Hugging Face 和 jsDelivr 下载约 500 MB，建议用电脑。生成可能需几分钟，回答须核实。")}</small></div><button data-chat="power">${t(engine ? "Stop & unload|停止并卸载" : "Enable local AI|开启本机 AI")}</button></div>
 <div class="consult"><section class="card"><div class="row"><strong>${t("Ask about Lin’s options|聊聊小林的选择")}</strong><button class="text" data-chat="wipe">${t("Clear chat|清空对话")}</button></div>
 <div id="history">${wrap(thread, (x) => `<p class="question">${esc(x.q)}</p><small>${t("Studio checks|工作台核对")}</small><p>${esc(x.idea.body)}</p>${x.answer ? `<small>Qwen · ${t("generated|生成内容")}</small><p>${esc(x.answer)}</p>` : ""}`)}${phase === "thinking" ? `<small>Qwen</small><p id="stream">${esc(partial)}</p>` : ""}</div>
 <form id="ask"><textarea aria-label="${t("Question|问题")}" maxlength="500" required rows="3" placeholder="${t(questions[0])}">${esc(draftQ)}</textarea><div class="row"><small>${t("8 turns visible · AI sees one prior turn|显示 8 轮 · AI 参考上一轮")}</small><button ${phase === "thinking" ? "disabled" : ""}>${t("Send →|发送 →")}</button></div></form>
 ${last ? `<button id="previewJump" class="text" data-chat="jump">${t("Review plan ↓|查看计划预览 ↓")}</button>` : ""}
 <div class="prompts">${wrap(questions, (q, i) => `<button class="light" data-chat="${i}" ${phase === "thinking" ? "disabled" : ""}>${t(q)}</button>`)}</div></section>
 <aside class="card"><small class="kicker">${t("Plan preview|计划预览")}</small><h2>${t(route()[0])}</h2>${bar(route())}<p>${week()} · ${S.hours} ${t("weeks available|周可用")}</p>
 ${a?.k != null ? sample(a.k) : ""}${a && a.apply && a.state === snapshot() ? `<hr><h3>${t("Proposed change|拟议调整")}</h3><p>${t(pathData[a.r][0])} · ${a.kind === "offers" ? a.weeks + t(" weeks| 周") : skill(a.k) + (a.busy ? " · 15 min" : " · 45 min")}</p><p>${t("Only these settings will change. Generated text stays in chat.|只更改以上设置。生成内容保留在对话中。")}</p><button data-chat="apply">${t("Confirm & open →|确认并查看 →")}</button>` : btn("go:" + (a?.dest ?? 2), "Inspect workspace →|查看工作台 →", "light")}
 ${last && phase !== "thinking" ? `<hr><label>${t("Edit the advice into a weekly commitment|把建议改写成本周行动")}<textarea id="commitment" maxlength="500" rows="5">${esc((last.edit ?? last.answer ?? last.idea.body).slice(0, 500))}</textarea></label><button data-chat="commit">${t("Save as this week’s note|保存为本周行动笔记")}</button>` : ""}</aside></div>`
  );
}
document.addEventListener("input", (e) => {
  if (e.target.matches("#ask textarea")) draftQ = e.target.value;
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
  if (op === "power") {
    if (!engine) return startAI();
    stopAI();
  } else if (op === "wipe") {
    if (phase === "thinking") stopAI();
    thread = [];
    draftQ = "";
  } else if (op === "commit") {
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
