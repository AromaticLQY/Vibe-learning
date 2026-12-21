// Pure replay of recorded predictions. The public page has no inference path.
const cases = window.MIX_CASES;
const record = window.MIX_RUNS || { runs: [] };
const $ = (s) => document.querySelector(s);
const esc = (x) =>
  String(x ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const ids = Object.keys(cases);
const conditions = ["direct", "evidence"];
const models = [...new Set(record.runs.map((r) => r.model))];
const topics = {
  scope: "Exception scope|例外范围",
  inclusive: "Inclusive minimum|最低门槛",
  exclusive: "Strict upper bound|严格上限",
  unknown: "Unpublished rule|规则未公布",
  revision: "Revised deadline|截止日调整",
  missing: "Missing evidence|证据缺失",
};
const equal = (a, b) =>
  a && b && a.verdict === b.verdict && a.source === b.source;
const correct = (m, id) => !!equal(m[id], cases[id].key);
function validate(model, condition) {
  const group = record.runs.filter(
    (r) => r.model === model && r.condition === condition,
  );
  const rows = Object.create(null);
  if (group.length !== 1 || !Array.isArray(group[0].rows)) return rows;
  for (const row of group[0].rows) {
    if (
      !row ||
      !ids.includes(row.id) ||
      rows[row.id] ||
      !["yes", "no", "unknown"].includes(row.verdict) ||
      !["A", "B", "C"].includes(row.source)
    )
      return Object.create(null);
    rows[row.id] = row;
  }
  return rows;
}
const tally = (list, rule) => list.filter(rule).length;
function stats(m) {
  const answered = ids.filter((i) => m[i]),
    translated = ids.filter((i) => i.endsWith("-en")),
    paired = ids.filter((i) => i.includes("-a-"));
  return [
    answered.length,
    tally(answered, (i) => m[i].verdict === cases[i].key.verdict),
    tally(answered, (i) => correct(m, i)),
    tally(paired, (i) => correct(m, i) && correct(m, i.replace("-a-", "-b-"))),
    tally(translated, (i) => equal(m[i], m[i.slice(0, -2) + "zh"])),
    tally(
      answered,
      (i) => m[i].verdict === "yes" && cases[i].key.verdict !== "yes",
    ),
    tally(
      answered,
      (i) => cases[i].key.verdict === "unknown" && m[i].verdict !== "unknown",
    ),
    tally(answered, (i) => i.endsWith("-en") && correct(m, i)),
    tally(answered, (i) => i.endsWith("-zh") && correct(m, i)),
    tally(
      answered,
      (i) => cases[i].key.verdict === "yes" && m[i].verdict !== "yes",
    ),
  ];
}
let zh = navigator.language.startsWith("zh"),
  modelIndex = Math.max(0, models.indexOf("Qwen2.5-7B-Instruct")),
  topic = "scope",
  lang = zh ? "zh" : "en",
  baseline = false;
const t = (s) => s.split("|")[zh ? 1 : 0];
const mode = (c) =>
  t(c === "direct" ? "Direct|直接作答" : "Evidence first|先找依据");
const display = (a) =>
  !a
    ? "—"
    : t(
        { yes: "Yes|符合", no: "No|不符合", unknown: "Unknown|待核实" }[
          a.verdict
        ],
      ) +
      " · " +
      a.source;
const allStats = models.map((model) =>
  conditions.map((c) => validate(model, c)),
);
const control = Object.fromEntries(
  ids.map((i) => [i, { verdict: "yes", source: "A" }]),
);
function changes(rows) {
  const [a, b] = rows;
  const overlap = ids.filter((i) => a[i] && b[i]);
  return [
    overlap.length,
    tally(overlap, (i) => !correct(a, i) && correct(b, i)),
    tally(overlap, (i) => correct(a, i) && !correct(b, i)),
    tally(overlap, (i) => !equal(a[i], b[i])),
  ];
}
function scoreTable(group) {
  const columns = group.map(stats);
  if (baseline) columns.push(stats(control));
  const labels = [
    "Responses|有效记录",
    "Correct decision|结论正确",
    "Decision + source|结论与依据都正确",
    "Both variants correct|两题均正确",
    "EN–ZH agreement|中英答案一致",
    "False approvals ↓|误判为符合 ↓",
    "Missed unknowns ↓|漏判待核实 ↓",
    "EN · decision + source|英文 · 结论与依据",
    "ZH · decision + source|中文 · 结论与依据",
    "Missed valid cases ↓|未识别符合者 ↓",
  ];
  const max = [24, 24, 24, 12, 12, 14, 4, 12, 12, 10];
  return `<table id="metrics"><thead><tr><th>${t("Measure|指标")}</th>${columns.map((_, k) => `<th>${k === 2 ? t("Fixed|固定") : mode(conditions[k])}</th>`).join("")}</tr></thead><tbody>${labels.map((l, i) => `<tr><th>${t(l)}</th>${columns.map((s) => `<td>${i && s[0] !== 24 ? "—" : s[i] + "/" + max[i]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function pair(rows) {
  const base = topic + "-",
    a = cases[base + "a-" + lang],
    b = cases[base + "b-" + lang];
  return `<aside><small class="kicker">${t("Shared notices|两题共用的材料")} · ${lang.toUpperCase()}</small>
 ${Object.entries(a.notice)
   .map(
     ([code, text]) =>
       `<div class="notice" lang="${lang}"><b>${code}</b><span>${esc(text)}</span></div>`,
   )
   .join("")}
 <p class="caption">${t("All other criteria are met. Missing facts require an unknown decision.|假设其他条件均满足。已知事实不足时须选待核实。")}</p>
 </aside><section class="variants">${[a, b]
   .map(
     (
       x,
       j,
     ) => `<article><small class="kicker">${t("Case|案例")} ${j + 1}</small><p lang="${lang}">${esc(x.case)}</p>
 <div class="outcome"><span>${t("Reference|参考答案")}</span><b>${display(x.key)}</b></div>
 ${rows.map((m, k) => `<div class="outcome ${m[x.id] && !correct(m, x.id) ? "wrong" : ""}"><span>${mode(conditions[k])}</span><b>${display(m[x.id])} ${!m[x.id] ? "" : correct(m, x.id) ? "✓" : "×"}</b></div>`).join("")}
 ${rows.some((m) => m[x.id]?.raw) ? `<details><summary>${t("Raw replies|原始输出")}</summary>${rows.map((m, k) => `<small>${mode(conditions[k])}</small><pre>${esc(m[x.id]?.raw)}</pre>`).join("")}</details>` : ""}
 </article>`,
   )
   .join("")}</section>`;
}
function differingCases(groups) {
  const [a, b] = groups;
  const links = ids
    .filter((i) => a[i] && b[i] && (!correct(a, i) || !correct(b, i)))
    .map((i) => {
      const [key, variant, language] = i.split("-");
      const label = correct(b, i)
        ? t("Gained|改正")
        : correct(a, i)
          ? t("Lost|改错")
          : t("Both missed|均错误");
      return `<button class="caseLink" data-item="${i}">${t(topics[key])} · ${variant === "a" ? 1 : 2} · ${language.toUpperCase()} / ${label}</button>`;
    });
  if (!links.length) return "";
  return `<details><summary>${t("Inspect every miss|逐题查看错误")} · ${links.length}</summary><div class="actions" style="margin-top:12px">${links.join("")}</div></details>`;
}

function observation(groups) {
  const [direct, prompted] = groups;
  const id = "revision-a-en";
  if (
    models[modelIndex] === "Qwen2.5-7B-Instruct" &&
    direct[id]?.verdict === "unknown" &&
    prompted[id]?.verdict === "yes" &&
    cases[id].key.verdict === "no"
  ) {
    return `<div class="finding"><strong>${t("One new false approval|新增一次误放行")}</strong>
    <p>${t("The extension covered films only. A poster submitted on May 3 was late. After the evidence prompt, the model changed from uncertain to approving the poster.|延期只适用于影片，5 月 3 日提交的海报已逾期。提示模型先找依据后，它把待核实改成了允许提交。")}</p>
    <button data-inspect="revision-a-en">${t("Read the notices ↓|查看英文公告 ↓")}</button></div>`;
  }
  if (!ids.every((i) => direct[i] && prompted[i])) return "";
  return `<div class="finding"><strong>${t("A check on refusals|检查漏判")}</strong><p>${t("Of ten eligible cases, the evidence prompt missed |十条符合条件的记录中，先找依据后漏掉 ")}${stats(prompted)[9]}${t(". A system that rarely approves anyone may appear safe on one measure alone.| 条。若只观察误放行，几乎总是否决的系统也会显得可靠。")}</p></div>`;
}
function render() {
  const groups = allStats[modelIndex] || [{}, {}];
  document.documentElement.lang = zh ? "zh-CN" : "en";
  document.title = t("MixYouth · Model comparison|MixYouth · 模型对照");
  $("#language").textContent = zh ? "English" : "中文";
  $("#back").textContent = t("← Case studio|← 返回工作台");
  $("#source").textContent = t("Protocol and scorer ↗|实验说明与评分代码 ↗");
  const summary = changes(groups);
  const full = groups.every((g) => Object.keys(g).length === 24);
  const prompts = record.prompts || {};
  $("main").innerHTML = `
 <div class="hero"><small class="kicker">${t("Model comparison|模型对照")} · ${esc(record.date || "—")}</small>
 <h1>${t("What changes the answer?|哪一个条件会改变结论？")}</h1>
 <p>${t("Change a job title, a deadline or one missing fact. Can a model give the right decision and cite the rule that supports it? Explore six pairs in English and Chinese.|只改一个岗位、一个日期或一条缺失的信息。模型能否答对，且找到直接依据？逐一查看六组成对案例的中英文版本。")}</p>
 </div>
 <p class="caption">${t("Recorded CPU inference · Q4_K_M · One generation per item and prompt. The live coach uses a different model.|CPU 实测 · Q4_K_M 量化 · 每题每种提示只生成一次。在线指导采用另一种模型。")} <a href="./?replay=1#assistant">${t("Inspect the free-text conversation ↗|查看开放式对话 ↗")}</a></p>
 <div class="row" style="margin-bottom:14px">
 <div class="actions">${models.map((m, k) => `<button data-model="${k}" aria-pressed="${modelIndex === k}" class="${modelIndex === k ? "primary" : ""}">${esc(m)}</button>`).join("")}</div>
 <button id="export" ${models.length ? "" : "disabled"}>${t("Export recorded runs ↓|导出原始作答 ↓")}</button></div>
 <div class="layout">
 <aside><small class="kicker">${t("Decision and source both right|结论与依据同时正确")}</small>
 <div class="totals">${groups
   .map((m, k) => {
     const s = stats(m);
     return `<div><span>${mode(conditions[k])}</span><strong>${s[0] === 24 ? s[2] + "/24" : "—"}</strong><div class="rail"><div style="width:${s[0] === 24 ? (s[2] / 24) * 100 : 0}%"></div></div></div>`;
   })
   .join("")}</div>
 <h3>${full ? t("What shifted?|哪些判断发生了变化？") : t("Incomplete comparison|对照数据未齐")}</h3>
 <p id="difference">${!full ? t("Missing or invalid batches have no aggregate score. Check case-level records below.|缺失或无效的批次不计算总分。可查看已记录的逐题作答。") : zh ? `先找依据后，有 ${summary[3]} 题答案变化。其中 ${summary[1]} 题从错误变正确，${summary[2]} 题从正确变错误。` : `With the evidence-first prompt, ${summary[3]} answers changed. Of these, ${summary[1]} became correct and ${summary[2]} became incorrect.`}</p>
 ${observation(groups)}
 <p class="caption">${t("Each item was sent separately. The model selected from nine decision and source combinations. Translations and paired cases are related. These observations cannot establish teaching effects or a model ranking.|每题单独推理，模型从九种结论与依据组合中选择。译文与成对案例相互关联，无法据此证明教学效果或模型排名。")}</p>
 </aside>
 <section>${scoreTable(groups)}
 <p class="caption">${t("A false approval says yes to a no or an unknown. A missed unknown makes a decision without enough evidence. Missed valid cases count no or unknown when the reference is yes.|“误判为符合”包含本应不符合或待核实的案例。“漏判待核实”指证据不足却给出确定结论。“未识别符合者”含本应符合却被判不符合或待核实。")}</p>
 <label class="caption" style="display:block"><input type="checkbox" id="baseline" ${baseline ? "checked" : ""}> ${t("Compare with a fixed answer · always Yes, A|对照固定答案 · 始终选择符合和 A")}</label>
 <p class="caption">${t("A second check uses the most common answer after seeing the key. Always choosing No, A yields 8/24 with no reasoning. This is a retrospective comparison.|查看答案分布后，始终选择最高频的“不符合、A”就能得到 8/24。这是事后对照。")}</p></section>
 </div>
 ${differingCases(groups)}
 <div id="inspect" class="row"><h2>${t("Inspect one pair|逐对核查")}</h2><div class="actions">
 <select id="topic" aria-label="${t("Rule|条件")}">${Object.entries(topics)
   .map(
     ([k, v]) =>
       `<option value="${k}" ${topic === k ? "selected" : ""}>${t(v)}</option>`,
   )
   .join("")}</select>
 <select id="lang" aria-label="${t("Case language|案例语言")}"><option value="en" ${lang === "en" ? "selected" : ""}>English</option><option value="zh" ${lang === "zh" ? "selected" : ""}>中文</option></select></div></div>
 <div class="layout" id="pair">${pair(groups)}</div>
 <details><summary>${t("All batches and prompt details|全部批次与提示词")}</summary>
 <table id="batch"><thead><tr><th>${t("Configuration|配置")}</th><th>${t("Joint|同时正确")}</th><th>${t("Batch time|批次耗时")}</th></tr></thead><tbody>${allStats
   .map((group, k) =>
     group
       .map((m, i) => {
         const n = stats(m);
         const r = record.runs.find(
           (a) => a.model === models[k] && a.condition === conditions[i],
         );
         return `<tr><th>${esc(models[k])} · ${mode(conditions[i])}</th><td>${n[0] === 24 ? n[2] + "/24" : "—"}</td><td>${Number.isFinite(r?.ms) ? (r.ms / 1000).toFixed(2) + " s" : "—"}</td></tr>`;
       })
       .join(""),
   )
   .join("")}</tbody></table>
 <p>${t("One complete pair requires the decision and source to be correct on both variants in one language. Agreement compares the full answer between languages. It can stay high when both answers are wrong.|同一语言下，两道题的结论与依据均正确才算答对一组。中英一致性比较结论和依据，两种语言同时答错仍可一致。")}</p>
 <p>${t("This replay uses saved outputs and a public answer key. It makes no model calls. All scenarios are fictional. No student response is included.|本页依据已保存的输出和公开答案复算，不调用模型。案例全为虚构，不包含任何学生作答。")}</p>
 ${conditions.map((c) => (prompts[c] ? `<b>${mode(c)}</b><pre>${esc(typeof prompts[c] === "string" ? prompts[c] : JSON.stringify(prompts[c], null, 2))}</pre>` : "")).join("")}
 </details>`;
  document.querySelectorAll("[data-model]").forEach(
    (button) =>
      (button.onclick = () => {
        modelIndex = +button.dataset.model;
        render();
        $(`[data-model="${modelIndex}"]`).focus({ preventScroll: true });
      }),
  );
  for (const selector of ["#baseline", "#topic", "#lang"]) {
    $(selector).onchange = (e) => {
      if (selector === "#baseline") baseline = e.target.checked;
      if (selector === "#topic") topic = e.target.value;
      if (selector === "#lang") lang = e.target.value;
      render();
      $(selector).focus({ preventScroll: true });
    };
  }
  document.querySelectorAll("[data-item],[data-inspect]").forEach(
    (button) =>
      (button.onclick = () => {
        const [k, variant, l] = (
          button.dataset.item || button.dataset.inspect
        ).split("-");
        topic = k;
        lang = l;
        render();
        const target = $(
          "#pair .variants article:nth-child(" +
            (variant === "a" ? 1 : 2) +
            ")",
        );
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "center" });
      }),
  );
  $("#export").onclick = () => {
    const a = document.createElement("a");
    a.download = "mixyouth-runs.json";
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(record, null, 2)], { type: "application/json" }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
}
$("#language").onclick = () => {
  zh = !zh;
  lang = zh ? "zh" : "en";
  render();
};
render();
