// Fictional studio, with separate links to the live workspace.
const $ = (s) => document.querySelector(s);
const fresh = () => ({
  route: 0,
  week: 1,
  busy: false,
  hours: 7,
  proof: { 0: { week: 0 }, 1: { week: 0 } },
  plan: [],
  applications: {},
  saved: [],
  mentor: false,
  log: [],
  notes: {},
});
let S = fresh(),
  zh = navigator.language.startsWith("zh"),
  memoryOnly = false;
const key = "mixyouth.studio.1";
try {
  const data = JSON.parse(localStorage.getItem(key));
  if (data) {
    S = data.state;
    zh = data.zh;
  }
} catch {
  memoryOnly = true;
}
let node,
  category = "all",
  filter = "all",
  timer;
const t = (s) => s.split("|")[zh ? 1 : 0] ?? s;
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const wrap = (arr, fn) => arr.map(fn).join("");
const btn = (a, label, style = "") =>
  `<button data-a="${a}" class="${style}">${t(label)}</button>`;
const tag = (s, c = "") => `<span class="tag ${c}">${t(s)}</span>`;
const nav = [
  "Today|今天",
  "Paths|方向对比",
  "Skill map|能力地图",
  "Plan|成长计划",
  "Evidence|成长档案",
  "Discover|机会探索",
  "Applications|投递进度",
  "Mentor|导师讨论",
  "AI coach|AI 讨论",
];
const slugs = [
  "today",
  "paths",
  "map",
  "plan",
  "evidence",
  "discover",
  "applications",
  "mentor",
  "assistant",
];
const icons = ["☼", "⇆", "✣", "◷", "▤", "✧", "◫", "◎", "✦"];
const pathData = [
  [
    "Product design|产品设计",
    [0, 1, 2, 3, 4, 5],
    "Redesign a campus service with student feedback.|用同学的反馈改进一项校园服务。",
    "A tested prototype|可验证的交互原型",
    "Product internship|产品实习",
    "Own a feature|独立负责功能",
    "Lead a product area|带领一条产品线",
  ],
  [
    "Graduate research|国内读研",
    [0, 1, 6, 7, 4, 8],
    "Turn a question about learning into a small study.|把一个学习问题变成一项小研究。",
    "A research proposal|研究计划初稿",
    "Join a research group|进入研究小组",
    "Run a study|独立开展研究",
    "Publish a body of work|形成系列研究成果",
  ],
  [
    "Study abroad|海外升学",
    [0, 1, 6, 9, 8, 10],
    "Build a writing sample and compare programs.|打磨写作样本，比较课程和培养方式。",
    "A program shortlist|项目比较清单",
    "Apply to a program|申请目标项目",
    "Complete a capstone|完成毕业课题",
    "Bridge research and practice|连接研究与实践",
  ],
  [
    "Data analysis|数据分析",
    [0, 1, 7, 11, 4, 5],
    "Use a dataset to inform a decision.|通过数据给出能支持决策的建议。",
    "An analysis notebook|可复查的分析笔记",
    "Analyst internship|数据分析实习",
    "Own a dashboard|负责指标看板",
    "Lead decision reviews|主导决策复盘",
  ],
];
const skills = [
  [
    "Problem framing|问题定义",
    "Frame one student need|梳理一个学生需求",
    "A short brief on finding quiet study spaces.|一页关于寻找安静自习空间的需求说明。",
    "Who is affected, when, and what would improve?|写出谁在什么场景遇到了什么困难。",
  ],
  [
    "Interviewing|访谈",
    "Interview a classmate|做一次同学访谈",
    "An anonymized note on how students choose seats.|一份关于同学如何选座的匿名记录。",
    "Separate what you heard from your interpretation.|把原话和自己的推断分开。",
  ],
  [
    "Prototyping|原型设计",
    "Sketch a reservation flow|画出预约流程",
    "Three screens showing search, booking and cancellation.|三张界面草图，覆盖查找、预约和取消。",
    "What happens if the seat is already taken?|座位已被占用时，用户可以怎么做？",
  ],
  [
    "Usability|可用性",
    "Test the first draft|验证第一版草图",
    "A test log comparing two ways to cancel a booking.|两种取消预约方式的可用性对照记录。",
    "Observe where a peer hesitates before you explain.|先观察同学在哪一处停顿，再解释。",
  ],
  [
    "Evaluation|效果评估",
    "Define success|定义验证标准",
    "A measurement plan for unassisted task completion.|独立完成任务的测量方案。",
    "Define the denominator and one failure condition.|写明统计分母和一个失败条件。",
  ],
  [
    "Storytelling|项目表达",
    "Tell the project story|讲清项目取舍",
    "A five-slide decision memo with one rejected alternative.|五页决策说明，包含一个被放弃的备选方案。",
    "What evidence would make you reverse your decision?|哪些证据会改变你的判断？",
  ],
  [
    "Literature|文献梳理",
    "Compare two studies|对照两篇研究",
    "A reading matrix comparing samples and limitations.|一张对比样本与局限的阅读表。",
    "Find one disagreement and a plausible explanation.|找到一处分歧，写下可能的解释。",
  ],
  [
    "Statistics|统计分析",
    "Check a sample|检查样本",
    "A notebook showing how missing values affect a mean.|一份展示缺失值如何影响均值的笔记。",
    "Compute the same metric two ways.|用两种方式计算同一个指标。",
  ],
  [
    "Writing|学术写作",
    "Draft an abstract|起草摘要",
    "A 200-word abstract distinguishing observations from claims.|一份区分观察与结论的摘要。",
    "Which sentence needs more evidence?|找出最需要补证据的一句话。",
  ],
  [
    "English|英语表达",
    "Record a short talk|练习英文陈述",
    "A two-minute research pitch and revision notes.|两分钟英文研究陈述与修改记录。",
    "Explain a technical term in everyday language.|用日常语言解释一个术语。",
  ],
  [
    "Program fit|项目匹配",
    "Compare two curricula|比较课程",
    "A comparison of course requirements and capstone options.|两份培养方案与毕业要求对照表。",
    "Which course fills a gap in your portfolio?|哪门课能补足你现有经历的空白？",
  ],
  [
    "Data cleaning|数据整理",
    "Audit a table|核查数据表",
    "A change log for duplicate rows and missing dates.|一份重复行和日期缺失的处理记录。",
    "Keep a reversible record of every change.|保留每次变更可回溯的记录。",
  ],
];
const excerpts = [
  [
    "Lin leaves class at 6 pm with 40 minutes to study. Walking between three full reading rooms costs 15 minutes.|小林六点下课，打算自习四十分钟。跑了三个满座的阅览室，路上用了十五分钟。",
    "Check how often this happens outside exam week.|核对非考试周是否也常发生。",
  ],
  [
    "“I message a friend before I walk over.” Observation: students check availability informally. Assumption: a live map could replace that step.|“我过去前会先问朋友。” 观察到的行为是先打听余位。用实时地图代替询问仍是一个假设。",
    "Look for someone who prefers walking over.|找一名更愿意直接到场的同学。",
  ],
  [
    "Search by building → choose an open seat → confirm a 20-minute hold. If the seat is taken, keep the filters and show the next closest seat.|按楼栋查询 → 选择空座 → 确认保留二十分钟。座位冲突时保留筛选条件，展示最近的替代座位。",
    "Try a slow connection and two simultaneous reservations.|测试弱网和两人同时预约。",
  ],
  [
    "Variant A hides Cancel under Settings. Variant B places it beside the reservation. Ask a participant to release a seat without instructions.|甲版把取消放在设置里，乙版放在预约单旁。不给提示，请同学释放一个座位。",
    "Counterbalance the order and record errors.|轮换两版测试顺序，记录误操作。",
  ],
  [
    "Metric = unassisted cancellations in 30 seconds / all attempts. Count abandoned sessions as failures and log network errors separately.|指标为三十秒内独立完成取消的次数除以全部尝试次数。放弃按失败计，网络错误单独标注。",
    "Define when the clock starts.|明确从哪个动作开始计时。",
  ],
  [
    "Problem → interview note → two designs → usability plan → decision. Dropped automatic seat release because a late arrival could lose a seat.|问题 → 访谈 → 两版草图 → 可用性计划 → 取舍。暂缓自动释放，迟到同学可能失去座位。",
    "Identify what would justify an automatic release.|什么条件下可以采用自动释放？",
  ],
  [
    "Paper A measures perceived wait time by survey. Paper B records arrival times. The two measures answer different questions.|虚构论文甲通过问卷测量主观等待，乙记录到场时间。两种测量回答的是不同问题。",
    "Compare sampling frames before combining findings.|合并结论前先比较抽样范围。",
  ],
  [
    "Observed waits are 4, 8 and one missing value. The observed mean is 6 minutes. Filling the gap with zero changes it to 4.|观测值为四分钟、八分钟和一项缺失。有效均值六分钟，缺失补零后变成四分钟。",
    "Determine why the third value is missing.|查明第三条缺失的原因。",
  ],
  [
    "Question: do students locate a quiet seat faster with a map? Proposed method: alternate map and directory tasks. No results collected.|研究问题是地图能否缩短找座时间。拟让参与者轮换使用地图与目录。尚未采集结果。",
    "Clarify how you define a quiet seat.|明确安静座位的定义。",
  ],
  [
    "“We want to learn when students stop looking for a desk.” Revision: replace the term search abandonment with a concrete action.|“We want to learn when students stop looking for a desk.” 修改时将抽象术语换成具体行为。",
    "Ask a listener to summarize the question.|请听众用自己的话复述问题。",
  ],
  [
    "Program A ends with a thesis. Program B ends with a team prototype. Both include methods courses, only B includes a studio placement.|示例项目甲以论文结业，乙以团队原型结业。两者均有方法课，只有乙包含工作室实践。",
    "Check placement eligibility before shortlisting.|列入清单前核实实践资格。",
  ],
  [
    "Preserve all raw rows. Flag duplicate reservation IDs. Exclude rows without arrival time only from wait-time analysis.|保留所有原始行，标记重复预约编号。只在计算等待时间时排除缺失到达时间的行。",
    "Check whether an ID can have multiple valid events.|核实同一编号是否允许多个有效事件。",
  ],
];
function sample(i, open = false) {
  return `<details class="sample" ${open ? "open" : ""}><summary>${t("Read work sample|看作品片段")}</summary><p>${t(excerpts[i][0])}</p><b>${t("Still to check|还需核实")}</b><p>${t(excerpts[i][1])}</p></details>`;
}

const opportunities = [
  [
    "Willow Studio|柳岸工作室",
    "Product internship|产品实习",
    0,
    8,
    2,
    "Internship|实习",
  ],
  [
    "Field Notes|田野手记",
    "Interview workshop|访谈工作坊",
    0,
    null,
    1,
    "Workshop|工作坊",
  ],
  [
    "Paper Kite Lab|纸鸢实验室",
    "Research assistant|研究助理",
    1,
    12,
    6,
    "Research|科研",
  ],
  [
    "Greenhouse|青禾计划",
    "Writing exchange|写作交流",
    2,
    6,
    8,
    "Exchange|交流",
  ],
  ["North Grid|北格数据", "Data fellowship|数据实践", 3, 9, 7, "Project|项目"],
  [
    "Elm Library|榆树图书馆",
    "Library hackathon|图书馆创意赛",
    0,
    4,
    3,
    "Community|社群",
  ],
  [
    "Open Methods|开放方法小组",
    "Statistics seminar|统计研讨班",
    1,
    6,
    7,
    "Course|课程",
  ],
  [
    "Coast Academy|海岸学社",
    "Program advising|项目选校工作坊",
    2,
    null,
    10,
    "Workshop|工作坊",
  ],
];
const stages = [
  "Saved|已收藏",
  "Preparing|准备中",
  "Applied|已投递",
  "Interview|面试",
  "Offer|已获意向",
];
const route = () => pathData[S.route],
  ids = () => route()[1],
  skill = (i) => t(skills[i][0]);
const count = (r) => r[1].filter((id) => S.proof[id]).length;
const todo = () => ids().filter((id) => !S.proof[id]);
const action = () => S.plan.find((i) => todo().includes(i)) ?? todo()[0];
const week = () => t("Week |第 ") + S.week + t(" | 周");
const fit = (o) => (o[3] === null ? "maybe" : S.hours >= o[3] ? "yes" : "no");
const fitName = {
  yes: "Meets duration|时长符合",
  maybe: "Check first|待确认",
  no: "Too short|时长不足",
};
const bar = (r) =>
  `<div><div class="row"><b>${t("Skills with evidence|已有证据的能力")}</b><b>${count(r)} / ${r[1].length}</b></div><progress value="${count(r)}" max="${r[1].length}"></progress><small>${t("Coverage of this sample checklist only. No admission prediction.|仅统计本示例清单的覆盖情况，不代表录取概率。")}</small></div>`;
function bloom() {
  return `<svg class="bloom" viewBox="0 0 440 440" aria-hidden="true">
  <defs><linearGradient id="petal" x2=".25" y2="1"><stop stop-color="#fffaf1"/><stop offset=".46" stop-color="#ffc3a2"/><stop offset="1" stop-color="#cf5536"/></linearGradient>
  <radialGradient id="heart"><stop stop-color="#ffe482"/><stop offset="1" stop-color="#e08832"/></radialGradient></defs>
  <g transform="translate(220,220) rotate(-15)">${wrap([1, 0.72, 0.48], (size, j) => `<g transform="scale(${size}) rotate(${j * 23})">${wrap(Array.from({ length: 11 }), (_, i) => `<path transform="rotate(${(i * 360) / 11})" d="M0 4 C-28 -50 -94 -166 -26 -188 C28 -215 86 -112 0 4" fill="url(#petal)" stroke="#fff7e8" stroke-opacity=".5" opacity=".93"/>`)}</g>`)}
  <circle r="33" fill="url(#heart)"/>${wrap(Array.from({ length: 55 }), (_, i) => `<circle r="2" cy="${Math.sqrt(i) * 4.3}" fill="#95502a" transform="rotate(${i * 137.51})"/>`)}</g></svg>`;
}
function task(i) {
  if (i == null)
    return `<h2>${t("Your checklist is covered.|这条路线已有完整的示例证据。")}</h2>${btn("go:7", "Review with a mentor →|向导师提问 →")}`;
  return `<div class="row">${tag(skill(i))}${tag(S.busy ? "15 min|15 分钟" : "45 min|45 分钟")}</div>
 <h2>${t(skills[i][1])}</h2><p>${t(skills[i][3])}</p><small>${t(S.busy ? "Short session · Save a draft. Finish in a full session.|短时段先记草稿，回到常规模式后再完成。" : "Example output|示例产出")}</small>
 <b>${S.busy ? t("One observation and a question|一个观察和一个疑问") : t(skills[i][2])}</b>
 <div class="cluster actions"><button class="text" data-chat="review">${t("Ask about this task|请教这项任务")}</button>${btn("proof:" + i, S.busy ? "Save draft|记下草稿" : "Review evidence →|确认成果 →")}${btn("skill:" + i, "View map|看图谱", "light")}</div>`;
}
function coach() {
  const chosen = opportunities
    .map((o, i) => [o, i])
    .filter(([o, i]) => S.applications[i] != null || S.saved.includes(i));
  const n = action();
  const list = chosen.length
    ? chosen
    : opportunities.map((o, i) => [o, i]).filter(([o]) => o[2] === S.route);
  const tips = list.map(([o, i]) => {
    const k = o[4],
      status = fit(o);
    const suggestion =
      status === "maybe"
        ? t(
            "Before applying, ask how many weeks are required and whether they must be consecutive.|先问最低周数以及是否需要连续参加。",
          )
        : status === "no"
          ? t("You would need another |还差 ") +
            (o[3] - S.hours) +
            t(
              " weeks. Check your schedule before investing in a work sample.| 周。先核对时间，再决定是否投入作品准备。",
            )
          : S.proof[k]
            ? t(
                "You have a relevant sample. Before showing it, check this point. |已有相关作品。展示前请再检查这一点。",
              ) + t(excerpts[k][1])
            : t(
                "The duration fits. A sample is missing. |时长符合，还需要一份作品。",
              ) + t(skills[k][1]);
    return `<section class="item"><div class="row"><b>${t(o[0])} · ${t(o[1])}</b>${tag(fitName[status], status)}</div><p>${suggestion}</p><div class="cluster">${status !== "yes" ? btn("go:5", "Review listing|核对机会", "light") : S.proof[k] ? btn("edit:" + k, "Review work|核对作品", "light") : ids().includes(k) ? btn("add:" + k, "Prioritize task|调整本周重点", "light") : btn("proof:" + k, "View example|查看样例", "light")}</div></section>`;
  });
  return `<section class="item chosen"><div class="kicker">${t("Planning assistant · local simulation|规划助手 · 本地演示")}</div>
 <h2>${t("What would change your plan?|什么会改变你的计划？")}</h2>
 <div class="cluster">${btn("advise:0", "My week got busier|这周变忙了", "light")}${btn("advise:1", "Check my options|机会怎么选", "light")}${btn("advise:2", "If I switch paths…|要不要换方向", "light")}</div></section>
 ${
   S.advice === 0
     ? `<section class="item"><b>${t("Proposed change · |建议调整 · ")}${week()}</b><p>${n == null ? t("Your checklist is covered. Ask for a second opinion.|已有完整示例，可以请导师复核。") : t(skills[n][1]) + " · " + t(S.busy ? "15 minutes. Save one observation without marking the task complete.|十五分钟，记下一条观察，暂不标记完成。" : "45 → 15 minutes. Keep the full task for next week. Start with this question. |从四十五分钟缩到十五分钟。完整任务可以留到下周，先回答这个问题。") + " " + t(skills[n][3])}</p>
 ${n == null ? btn("go:7", "Review with mentor|导师讨论") : S.busy ? btn("go:3", "See current plan|看当前计划") : btn("short", "Accept change|确认调整")}</section>`
     : ""
 }
 ${S.advice === 1 ? `<p>${t(chosen.length ? "Based on saved and tracked examples|根据已收藏与跟进的示例" : "Based on your current path|根据当前方向")} · ${S.hours} ${t("weeks available|周可用")}</p>${tips.join("")}` : ""}
 ${
   S.advice === 2
     ? pathData
         .map((r, i) => {
           if (i === S.route) return "";
           const carry = r[1].filter((k) => S.proof[k]),
             gap = r[1].find((k) => !S.proof[k]);
           return `<section class="item"><b>${t(r[0])} · ${carry.length}/6</b><p>${t("Transferable work · |可迁移成果 · ")}${carry.map(skill).join(" / ") || "—"}</p>${gap != null ? `<p>${t("First gap · |先补一项 · ")}${t(skills[gap][1])}</p>` : ""}${btn("route:" + i, "Preview switch|预览切换", "light")}</section>`;
         })
         .join("")
     : ""
 }`;
}

function home() {
  let n = action(),
    o =
      opportunities.find((x) => x[2] === S.route && x[4] === n) ??
      opportunities.find((x) => x[2] === S.route);
  return `<section class="hero">${bloom()}<div><small class="kicker">${t("Career studio · |生涯工作台 · ")}${week()}</small>
 <h1>${t("What’s next for Lin?|小林，下一步做什么？")}</h1>
 <p>${S.route === 0 && S.hours === 7 && !S.proof[2] && S.proof[1] ? t("An internship asks for eight weeks and a prototype. Lin has seven weeks and interview notes. What should change first?|实习要求至少八周和一份原型。小林只有七周，手上是几份访谈记录。先争取时间，还是先做作品？") : t(route()[2]) + " " + t("Ask the coach to check the requirements and plan one step you can test.|请 AI 帮你核对条件，安排一个能检验的行动。")}</p>
 <div class="cluster">${btn("go:8", "Open AI coach →|进入 AI 指导 →")}<a class="reviewBtn" href="review.html">${t("Audit AI advice|检验 AI 建议")}</a></div></div></section>
 <section class="evalStrip"><div><small class="kicker">${t("Model comparison|模型对照")}</small><h3>${t("Does one changed detail change the answer?|只改一个条件，模型会改变判断吗？")}</h3><small>${t("Three model sizes · Two prompts · 24 bilingual cases. Inspect each answer and the notice behind it.|三种模型规格、两组提示词、24 条双语案例。逐条核对模型判断和原始依据。")}</small></div><a href="results.html">${t("Inspect the runs →|逐题查看 →")}</a></section>
 <div class="grid"><section class="card"><small class="kicker">${t("Current goal|当前目标")}</small><h2>${t(route()[0])}</h2><p>${t(route()[2])}</p>${bar(route())}<div class="actions">${btn("go:3", "Open weekly plan →|打开周计划 →", "text")}</div></section>
 <section class="card">${task(n)}</section></div>
 <div class="grid"><section class="card"><small class="kicker">${t("From the opportunity board|值得看看的机会")}</small>${offer(o, opportunities.indexOf(o), true)}</section>
 <section class="card"><small class="kicker">${t("Human guidance|真人支持")}</small><h2>${t("A second opinion|换一个角度看看")}</h2><p>${t("Prepare a focused question for a mentor. Rehearse with a fictional response.|准备一个具体问题，用模拟反馈演练导师讨论。")}</p>${btn("go:7", "Prepare a question|准备提问", "light")}</section></div>${coach()}${livePanel()}`;
}
function title(i, subtitle) {
  return `<div class="kicker">${t(route()[0])}　/　${week()}</div><h1>${t(nav[i])}</h1><p>${t(subtitle)}</p>`;
}
function paths() {
  return (
    title(
      1,
      "Switch paths to see which work carries over. Your portfolio stays intact.|切换方向后，已有成果会自动关联到新目标，成长档案仍然保留。",
    ) +
    `<div class="grid">${wrap(
      pathData,
      (
        r,
        i,
      ) => `<section class="card ${i === S.route ? "chosen" : ""}"><div class="row">${tag("0" + (i + 1))}${i === S.route ? tag("Current|当前", "yes") : ""}</div><h2>${t(r[0])}</h2><p>${t(r[2])}</p>${bar(r)}
 <small>${t("Shared with current path|与当前方向共通")}</small><div>${r[1]
   .filter((x) => ids().includes(x))
   .map(skill)
   .join(" · ")}</div>
 <div class="actions">${btn(i === S.route ? "go:2" : "route:" + i, i === S.route ? "View map →|查看图谱 →" : "Preview switch →|预览转向 →", i === S.route ? "light" : "")}</div></section>`,
    )}</div>`
  );
}
function graph() {
  if (!ids().includes(node)) node = action() ?? ids()[0];
  const positions = [
    [25, 14],
    [75, 14],
    [20, 50],
    [80, 50],
    [25, 86],
    [75, 86],
  ];
  return (
    title(
      2,
      "Select a skill to trace its evidence and next action. Green nodes have a sample artifact.|点选一个节点，查看证据和下一步。浅绿色表示已有示例成果。",
    ) +
    `<div class="grid"><section class="card"><div class="map"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${wrap(positions, ([x, y], i) => `<line x1="50" y1="50" x2="${x}" y2="${y}" stroke="${S.proof[ids()[i]] ? "#618368" : "#b5bfac"}" stroke-width=".5" stroke-dasharray="${S.proof[ids()[i]] ? "0" : "2 1"}"/>`)}</svg>
 <strong>${t(route()[0])}</strong>${wrap(ids(), (id, i) => `<button data-a="skill:${id}" style="left:${positions[i][0]}%;top:${positions[i][1]}%" class="${S.proof[id] ? "yes" : "light"} ${id === node ? "sel" : ""}">${S.proof[id] ? "✓ " : ""}${skill(id)}</button>`)}</div>${bar(route())}</section>
 <section class="card"><small class="kicker">${t("Selected skill|选中的能力")}</small><h2>${skill(node)}</h2>
 <p>${t(skills[node][3])}</p>${tag(S.proof[node] ? "Evidence on file|已有成果" : S.plan.includes(node) ? "Planned|已计划" : "Open gap|待补足", S.proof[node] ? "yes" : "maybe")}
 <b>${t(skills[node][2])}</b><hr><small>${t("Useful for|关联方向")}</small>
 <div class="cluster">${pathData
   .filter((r) => r[1].includes(node))
   .map((r) => tag(r[0]))
   .join("")}</div>
 <div class="actions">${S.proof[node] ? btn("go:4", "View portfolio|查看档案") : S.plan.includes(node) ? btn("go:3", "View plan|查看计划") : btn("add:" + node, "Prioritize this week|本周优先做")}</div></section></div>
 <div class="bar">${t("Compare skills before changing direction.|换方向前，先比较一下可迁移能力。")}${btn("go:1", "Compare paths|方向对比", "light")}</div>`
  );
}
function plan() {
  const list = [
    ...new Set([...S.plan.filter((i) => todo().includes(i)), ...todo()]),
  ];
  return (
    title(
      3,
      "A sample timeline you can revise as your schedule changes.|从长期目标回到本周，时间紧张时可以先记一份草稿。",
    ) +
    `<div class="trio">${wrap([3, 5, 7], (n, i) => `<section class="card"><span class="kicker">${t("Year |第 ")}${n}${t(" | 年")}</span><h3>${t(route()[4 + i])}</h3></section>`)}</div>
 ${S.weekly?.[S.week] ? `<section class="card"><b>${t("Weekly commitment|本周行动笔记")}</b><p class="weekly">${esc(S.weekly[S.week])}</p>${btn("go:7", "Review with mentor|带去导师讨论", "light")}${btn("forget", "Remove note|移除笔记", "text")}</section>` : ""}
 <div class="bar"><div><b>${t("This quarter · |本季度 · ")}${t(route()[3])}</b><br>${t("This month · |本月 · ")}${list.slice(0, 2).map(skill).join(" + ") || t("Review progress|回顾成果")}</div>${btn("busy", S.busy ? "Use full sessions|常规模式" : "Switch to 15 min|忙碌模式", "light")}</div>
 <div class="grid"><section class="card">${task(action())}${S.notes[action()] ? tag("Draft saved|已留草稿", "maybe") : ""}</section>
 <section class="card"><small class="kicker">${t("Edit priorities|调整优先级")}</small>${wrap(list, (i) => `<div class="row"><span>${skill(i)}</span>${i === action() ? tag("Next|下一项", "yes") : btn("add:" + i, "Move up|优先", "text")}</div>`)}
 <div class="actions">${btn("advance", "Review & next week →|复盘并进入下周 →", "light")}</div></section></div>
 ${S.log.length ? `<h2>${t("Weekly reviews|周回顾")}</h2>${wrap([...S.log].reverse(), (l) => `<div class="item">W${l.week} · ${esc(S.weekly?.[l.week] || "")} · ${t(pathData[l.route][0])} · ${l.done.map(skill).join(", ") || t("No new evidence|暂无新增成果")}</div>`)}` : ""}`
  );
}
function evidence() {
  return (
    title(
      4,
      "Only confirmed examples count. Use fictional notes only. Your changes stay in this browser.|只有确认过的成果才计入清单。仅填写虚构笔记，变更保存在当前浏览器。",
    ) +
    `<div class="bar">${bar(route())}${btn("export", "Download portfolio ↓|下载成长档案 ↓", "light")}</div>
 <div class="grid">${wrap(
   Object.keys(S.proof).reverse(),
   (
     k,
   ) => `<section class="card">${tag(S.proof[k].week ? "W" + S.proof[k].week : "Starting sample|初始示例", "yes")}<h2>${skill(k)}</h2><p>${t(skills[k][2])}</p>
 ${sample(k)}${S.notes[k] ? `<p>${esc(S.notes[k])}</p>` : ""}<small>${pathData
   .filter((r) => r[1].includes(+k))
   .map((r) => t(r[0]))
   .join(
     " · ",
   )}</small><div class="actions cluster">${btn("edit:" + k, "Edit note|编辑笔记", "light")}${btn("remove:" + k, "Remove|移除", "text")}</div></section>`,
 )}</div>
 <h2>${t("Drafts|草稿")}</h2>${
   Object.keys(S.notes)
     .filter((k) => !S.proof[k])
     .map(
       (k) =>
         `<div class="item row">${skill(k)} · ${esc(S.notes[k])}${btn("edit:" + k, "Review|查看", "light")}</div>`,
     )
     .join("") || t("No drafts yet.|暂无草稿。")
 }`
  );
}
function offer(o, i, compact = false) {
  const status = fit(o),
    saved = S.saved.includes(i);
  return `<div class="row">${tag(o[5])}${tag(fitName[status], status)}</div><h3>${t(o[1])}</h3>
 <small>${t(o[0])} · ${t(pathData[o[2]][0])}</small>
 <p>${o[3] === null ? t("Duration missing. Ask the organizer before proceeding.|未注明最低时长，需向主办方确认。") : t("Minimum |至少 ") + o[3] + t(" weeks. You have | 周。你有 ") + S.hours + t(" weeks.| 周。")}</p>
 ${
   compact
     ? btn("go:5", "Explore sample listings →|查看模拟机会 →", "text")
     : `<details><summary>${t("Read fictional notice|查看虚构原文")}</summary>
 <p>${t(o[0])} · ${t(o[1])} #0${i + 1}<br>${o[3] === null ? t("Schedule to be confirmed.|时间安排待定。") : t("Applicants must be available for at least |申请人需能持续参加至少 ") + o[3] + t(" weeks.| 周。")} ${t("Bring a sample of your work in |准备一份作品，方向为 ")}${skill(o[4])}${t(".|。")}</p></details>
 <div class="actions cluster">${btn("save:" + i, saved ? "★ Saved|★ 已收藏" : "☆ Save|☆ 收藏", "light")}${S.applications[i] != null ? btn("go:6", "Track →|查看进度 →") : btn("track:" + i, "Prepare →|开始准备 →")}</div>`
 }`;
}
function discover() {
  const list = opportunities
    .map((o, i) => ({ o, i }))
    .filter(
      ({ o, i }) =>
        (category === "all" ||
          (category === "mine" && o[2] === S.route) ||
          (category === "saved" && S.saved.includes(i))) &&
        (filter === "all" || filter === fit(o)),
    );
  return (
    title(
      5,
      "Fictional listings. Change your availability to recheck duration. Other requirements need human review.|这里都是模拟机会。调整可用周数即可重新判断时长，其他要求需单独核对。",
    ) +
    `<div class="bar"><label>${t("Available weeks |可用周数 ")}<select id="weeks">${wrap(
      Array.from({ length: 16 }, (_, i) => i + 1),
      (n) => `<option ${n === S.hours ? "selected" : ""}>${n}</option>`,
    )}</select></label>
 <select id="cat" aria-label="${t("Scope|范围")}">${wrap(Object.entries({ all: "All paths|全部方向", mine: "My path|当前方向", saved: "Saved|已收藏" }), ([k, v]) => `<option value="${k}" ${category === k ? "selected" : ""}>${t(v)}</option>`)}</select>
 <select id="filter" aria-label="${t("Duration check|时长核对")}">${wrap(Object.entries({ all: "All durations|全部时长", ...fitName }), ([k, v]) => `<option value="${k}" ${filter === k ? "selected" : ""}>${t(v)}</option>`)}</select></div>
 <div class="grid">${wrap(list, ({ o, i }) => `<section class="card">${offer(o, i)}</section>`) || t("No matches. Try another filter.|没有匹配结果，试试其他筛选条件。")}</div>`
  );
}
function applications() {
  return (
    title(
      6,
      "Rehearse an application. Nothing is sent to an employer.|在这里模拟投递。没有任何信息会发给招聘方。",
    ) +
    btn("go:5", "+ Browse opportunities|+ 浏览机会", "light") +
    (Object.keys(S.applications).length
      ? wrap(Object.entries(S.applications), ([i, j]) => {
          const o = opportunities[i],
            ok = fit(o) === "yes" && S.proof[o[4]];
          return `<section class="item"><div class="row"><h3>${t(o[0])} / ${t(o[1])}</h3>${tag(stages[j], "yes")}</div>
 <progress max="4" value="${j}"></progress><div class="cluster">${tag(fitName[fit(o)], fit(o))}${tag(skill(o[4]) + (S.proof[o[4]] ? " ✓" : " …"))}</div>
 <p>${S.proof[o[4]] ? t(skills[o[4]][2]) : t("Missing work sample · |还缺作品 · ") + t(skills[o[4]][1])}</p>
 <div class="cluster">${j ? btn("back:" + i, "Previous|上一步", "light") : ""}
 ${j < 4 ? (ok ? btn("next:" + i, "→ " + t(stages[j + 1])) : btn("go:5", "Check duration|核对时长", "light")) : tag("Simulation complete|模拟结束")}
 ${!S.proof[o[4]] ? btn("proof:" + o[4], "Prepare example|准备作品") : ""}${btn("drop:" + i, "Archive|移出", "text")}</div></section>`;
        })
      : `<section class="item"><p>${t("Pick a listing and choose Prepare. The board checks availability and supporting work.|从机会页选择“开始准备”，这里会核对时长和作品。")}</p></section>`)
  );
}
function mentor() {
  const n = action() ?? ids()[5];
  return (
    title(
      7,
      "A scripted rehearsal for a mentor conversation. No live advisor or model is connected.|演练一次导师沟通。这里只用预设情景，未连接真人或模型。",
    ) +
    `<div class="grid"><section class="card"><small class="kicker">${t("Student brief|沟通简报")}</small><h2>${t(route()[0])}</h2>${bar(route())}
 <p>${t("My current focus · |目前重点 · ")}${t(skills[n][1])}</p>
 ${S.weekly?.[S.week] ? `<h3>${t("This week’s commitment|本周行动笔记")}</h3><p class="weekly">${esc(S.weekly[S.week])}</p>` : ""}
 <h3>${t("Question for review|想请教的问题")}</h3>${t(skills[n][3])}
 <div class="actions"><button class="light" data-chat="review">${t("Practice with the planner|找规划师演练")}</button>${btn("ask", "Show sample feedback →|查看示例反馈 →")}</div></section>
 <section class="card warm"><small class="kicker">${t("Mentor perspective · fictional|导师视角 · 虚构")}</small>
 ${
   S.mentor === n
     ? `<h2>${t("Bring one concrete example.|带来一份具体作品。")}</h2><p>${t(skills[n][2])}</p><b>${t(excerpts[n][1])}</b>
 <p>${t("Mark the one decision you are least sure of. Show one alternative and explain why you set it aside.|标出最没有把握的一处选择。带上另一个方案，解释为什么暂时没有采用。")}</p>
 ${S.proof[n] ? btn("edit:" + n, "Add reflection|补充复盘") : btn("add:" + n, "Accept in plan|确认加入计划")}`
     : `<p>${t("Preview what a mentor might ask for. You decide whether to add it to your plan.|看看导师可能会要求哪些材料。你可以决定是否采纳。")}</p>`
 }</section></div>`
  );
}
function render(scroll = false) {
  const index = Math.max(0, slugs.indexOf(location.hash.slice(1)));
  document.documentElement.lang = zh ? "zh-CN" : "en";
  $("header").innerHTML =
    `<div class="cluster"><a class="logo" href="#today"><span>✽</span>MixYouth</a>${tag("Interactive preview|产品体验")}</div>
 <div class="cluster">${btn("about", "How it works|体验说明", "text")}${btn("lang", zh ? "English" : "中文", "light")}</div>`;
  $("nav").innerHTML =
    `<div class="person cluster"><span class="avatar">L</span><div><b>${t("Lin · Year 2|小林 · 大二")}</b><br><small>${t("Humanities|人文学院")}</small></div></div>` +
    wrap(
      nav,
      (n, i) =>
        `<button class="tab ${index === i ? "active" : ""}" data-a="go:${i}" ${index === i ? 'aria-current="page"' : ""}><b>${icons[i]}</b>${t(n)}</button>`,
    ) +
    `<small>${t("EXTRA|拓展")}</small><a href="results.html">${t("Model results →|模型对照 →")}</a><a href="review.html">${t("Audit AI advice →|建议复核 →")}</a><a href="practice.html">${t("Decision lab →|判断练习 →")}</a>`;
  $("main").innerHTML = [
    home,
    paths,
    graph,
    plan,
    evidence,
    discover,
    applications,
    mentor,
    advisor,
  ][index]();
  $("footer").innerHTML =
    `<span>${t("Fictional case · |虚构案例 · ")}${t(memoryOnly ? "Temporary notes|笔记临时保存" : "Notes saved locally · Live chat via DeepSeek · Recorded runs with Qwen|笔记本地保存 · 实时对话使用 DeepSeek · 回放来自 Qwen")}</span><div class="cluster"><a href="https://github.com/AromaticLQY/Vibe-learning">GitHub ↗</a>${btn("reset", "Reset example|重置示例", "text")}</div>`;
  if (scroll) {
    window.scrollTo(0, 0);
    $("main").focus({ preventScroll: true });
    $("nav").scrollLeft = Math.max(0, $(".active").offsetLeft - 65);
  }
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify({ state: S, zh }));
  } catch {
    memoryOnly = true;
  }
}
function go(i) {
  save();
  if (location.hash === "#" + slugs[i]) render(true);
  else location.hash = slugs[i];
}
function notice(s) {
  clearTimeout(timer);
  $("#status").textContent = t(s);
  timer = setTimeout(() => ($("#status").textContent = ""), 2600);
}
function modal(title, content, action, label) {
  const d = $("dialog");
  d.innerHTML = `<h2>${t(title)}</h2>${content}<div class="cluster">${action ? btn(action, label) : ""}${btn("close", "Close|关闭", "light")}</div>`;
  d.showModal();
}
document.addEventListener("change", (e) => {
  const v = e.target.value;
  if (e.target.id === "weeks") S.hours = Number(v);
  else if (e.target.id === "cat") category = v;
  else if (e.target.id === "filter") filter = v;
  else return;
  save();
  render();
});
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-a]");
  if (!button) return;
  const [a, arg] = button.dataset.a.split(":"),
    i = Number(arg);
  const note = $("#note")?.value.trim();
  $("dialog").close();
  switch (a) {
    case "close":
      return;
    case "go":
      return go(i);
    case "lang":
      zh = !zh;
      break;
    case "about":
      return modal(
        "Inside MixYouth|如何体验 MixYouth",
        `<p>${t("This independent walkthrough uses a fictional student, sample listings and a simple checklist. The full product is designed for long-term planning with AI and human guidance.|这是独立构建的公开体验，使用虚构学生、示例机会和简化清单。完整产品面向长期生涯规划，结合 AI 和真人支持。")}</p><ol>${wrap(["Choose a path and prioritize a skill.|比较路线，选择一项能力。", "Confirm a work sample and check your portfolio.|确认示例成果，查看成长档案。", "Change paths and compare transferable evidence.|转向其他方向，观察可迁移的证据。", "Check an opportunity, prepare and rehearse an interview.|核对机会、准备投递、模拟推进到面试阶段。"], (s) => `<li>${t(s)}</li>`)}</ol>`,
        "go:1",
        "Compare paths →|比较路线 →",
      );
    case "route": {
      const r = pathData[i],
        carry = r[1].filter((k) => S.proof[k]);
      return modal(
        r[0],
        `<p>${t("Evidence carried over · |可迁移证据 · ")}${carry.map(skill).join(" · ") || "—"}</p>${bar(r)}<p>${t("Your files stay in the portfolio. The weekly focus will follow this path.|已有档案会保留，周计划会切换到这个方向。")}</p>`,
        "switch:" + i,
        "Confirm switch|确认切换",
      );
    }
    case "switch":
      S.route = i;
      node = undefined;
      S.mentor = false;
      return go(2);
    case "skill":
      node = i;
      return go(2);
    case "busy":
      S.busy = !S.busy;
      break;
    case "add":
      S.plan = [i, ...S.plan.filter((k) => k !== i)];
      return go(3);
    case "proof":
    case "edit": {
      const draft = S.busy && !S.proof[i];
      return modal(
        skill(i),
        `<p>${t(skills[i][2])}</p>${sample(i, true)}<label>${t("Optional fictional note · Stored locally|选填虚构笔记 · 仅存本机")}<textarea id="note" rows="3" maxlength="250">${esc(S.notes[i] || "")}</textarea></label><p>${t(draft ? "Drafts do not count as evidence.|草稿不会计入已完成成果。" : "Add this example to Lin’s portfolio?|把这份示例成果加入小林的档案吗？")}</p>`,
        (draft ? "draft:" : "confirm:") + i,
        draft ? "Save draft|保存草稿" : "Confirm sample|确认成果",
      );
    }
    case "draft":
      S.notes[i] = note || t(skills[i][3]);
      notice("Draft saved|草稿已保存");
      break;
    case "confirm":
      S.notes[i] = note;
      S.proof[i] ??= { week: S.week };
      S.plan = S.plan.filter((k) => k !== i);
      notice("Portfolio updated|档案已更新");
      break;
    case "remove":
      return modal(
        "Remove this example?|移除这份示例？",
        `<p>${skill(i)}</p>`,
        "erase:" + i,
        "Remove|移除",
      );
    case "erase":
      delete S.proof[i];
      delete S.notes[i];
      break;
    case "advance":
      return modal(
        "Weekly review|本周回顾",
        `${S.weekly?.[S.week] ? `<p class="weekly">${esc(S.weekly[S.week])}</p>` : ""}<p>${week()} · ${
          Object.keys(S.proof)
            .filter((k) => S.proof[k].week === S.week)
            .map(skill)
            .join(", ") ||
          t(
            "No new work yet. Open items carry forward.|暂无新增成果。未完成的事项会保留。",
          )
        }</p>`,
        "roll",
        "Start next week|进入下周",
      );
    case "roll":
      S.log.push({
        week: S.week,
        route: S.route,
        done: Object.keys(S.proof).filter((k) => S.proof[k].week === S.week),
      });
      S.week++;
      S.busy = false;
      break;
    case "save":
      S.saved = S.saved.includes(i)
        ? S.saved.filter((x) => x !== i)
        : S.saved.concat(i);
      break;
    case "track":
      S.applications[i] = 1;
      return go(6);
    case "back":
      S.applications[i]--;
      break;
    case "next":
      if (
        S.applications[i] < 4 &&
        fit(opportunities[i]) === "yes" &&
        S.proof[opportunities[i][4]]
      )
        S.applications[i]++;
      break;
    case "drop":
      delete S.applications[i];
      break;
    case "advise":
      S.advice = i;
      render();
      document
        .querySelector('[data-a="advise:0"]')
        .scrollIntoView({ block: "center" });
      return;
    case "short":
      S.busy = true;
      return go(3);
    case "ask":
      S.mentor = action() ?? ids()[5];
      break;
    case "reset":
      return modal(
        "Start over?|重新开始？",
        `<p>${t("Clear only this walkthrough’s local progress and notes.|仅清除当前体验的本地进度和笔记。")}</p>`,
        "clear",
        "Reset|重置",
      );
    case "clear":
      resetAI();
      S = fresh();
      category = filter = "all";
      node = undefined;
      return go(0);
    case "forget":
      delete S.weekly[S.week];
      break;
    case "export": {
      const lines = [
        t("MixYouth / Fictional portfolio|MixYouth / 虚构成长档案"),
        t(route()[0]),
        week(),
        ...Object.entries(S.weekly || {}).map(([w, n]) => "W" + w + " · " + n),
        ...Object.keys(S.proof).map(
          (k) =>
            skill(k) +
            " — " +
            t(skills[k][2]) +
            " " +
            t(excerpts[k][0]) +
            " " +
            (S.notes[k] || ""),
        ),
      ];
      const url = URL.createObjectURL(
        new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }),
      );
      const link = document.createElement("a");
      link.href = url;
      link.download = "MixYouth-sample.txt";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }
  }
  save();
  render();
});
window.addEventListener("hashchange", () => render(true));
render();

if (
  new URLSearchParams(location.search).get("replay") === "1" &&
  location.hash === "#assistant"
) {
  requestAnimationFrame(() =>
    $(".recorded")?.scrollIntoView({ block: "start" }),
  );
}
