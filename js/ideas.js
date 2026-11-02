// ==========================================================================
// صفحه مقالات: لیست عمودی مینیمال + فیلتر بر اساس نوع و موضوع (data/ideas.js)
// ==========================================================================
const ideaFilter = { type: "all", tag: "all" };

const ideaHasTag = (idea, tag) => (idea.tags || []).includes(tag);
const ideaMatches = (idea) =>
  (ideaFilter.type === "all" || idea.type === ideaFilter.type) &&
  (ideaFilter.tag === "all" || ideaHasTag(idea, ideaFilter.tag));

function ideaNum(n, lang) {
  return lang === "fa" ? n.toLocaleString("fa-IR") : String(n);
}

// نوار فیلتر: سمت اول کنترل بخش‌بخش «نوع»، سمت دوم لیست کشویی «موضوع»
const IDEA_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
const IDEA_CHEVRON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

function renderIdeaFilters(lang, ui, visibleCount) {
  const bar = document.getElementById("ideas-filters");
  if (!bar) return;

  const types = Object.keys(ideaTypes).filter(k => ideas.some(i => i.type === k));
  const tagTotals = {};
  ideas.forEach(i => (i.tags || []).forEach(t => { tagTotals[t] = (tagTotals[t] || 0) + 1; }));
  const tags = Object.keys(tagTotals).sort((a, b) => tagTotals[b] - tagTotals[a]);

  // اگه مقداری که انتخاب شده دیگه وجود نداره (مثلاً مقاله حذف شده)، ریست میشه
  if (ideaFilter.type !== "all" && !types.includes(ideaFilter.type)) ideaFilter.type = "all";
  if (ideaFilter.tag !== "all" && !tags.includes(ideaFilter.tag)) ideaFilter.tag = "all";

  // تعداد هر گزینه‌ی موضوع، بر اساس «نوع» انتخاب‌شده
  const byType = ideas.filter(i => ideaFilter.type === "all" || i.type === ideaFilter.type);

  const segment = types.length > 1 ? `
    <div class="idea-seg" role="group" aria-label="${esc(ui.filterType)}">
      <button type="button" class="idea-seg-btn${ideaFilter.type === "all" ? " active" : ""}" data-type="all" aria-pressed="${ideaFilter.type === "all"}">${esc(ui.all)}</button>
      ${types.map(k => `<button type="button" class="idea-seg-btn${ideaFilter.type === k ? " active" : ""}" data-type="${esc(k)}" aria-pressed="${ideaFilter.type === k}">${esc(ideaTypeLabel(k, lang))}</button>`).join("")}
    </div>` : "";

  const topicOption = (value, label, n, selected, extra) =>
    `<button type="button" class="idea-opt${extra || ""}" role="option" data-tag="${esc(value)}" aria-selected="${selected}"${n === 0 && !selected ? " disabled" : ""}>
      <span class="idea-opt-check" aria-hidden="true">${selected ? IDEA_CHECK : ""}</span>
      <span class="idea-opt-label">${esc(label)}</span>
      <span class="idea-opt-count">${ideaNum(n, lang)}</span>
    </button>`;
  const currentLabel = ideaFilter.tag === "all" ? ui.allTopics : ideaTagLabel(ideaFilter.tag, lang);

  const select = tags.length ? `
    <div class="idea-select-wrap${ideaFilter.tag !== "all" ? " active" : ""}">
      <button type="button" class="idea-select" aria-haspopup="listbox" aria-expanded="false" aria-controls="idea-menu" aria-label="${esc(ui.filterTopic)}: ${esc(currentLabel)}">
        <span class="idea-select-label">${esc(currentLabel)}</span>
      </button>
      <span class="idea-select-ico" aria-hidden="true">${IDEA_CHEVRON}</span>
      <div class="idea-menu" id="idea-menu" role="listbox" aria-label="${esc(ui.filterTopic)}">
        ${topicOption("all", ui.allTopics, byType.length, ideaFilter.tag === "all", " idea-opt--all")}
        ${tags.map(t => topicOption(t, ideaTagLabel(t, lang), byType.filter(i => ideaHasTag(i, t)).length, ideaFilter.tag === t)).join("")}
      </div>
    </div>` : "";

  const active = ideaFilter.type !== "all" || ideaFilter.tag !== "all";
  bar.innerHTML = `
    <div class="idea-toolbar">${segment}${select}</div>
    <div class="idea-result-row">
      <span class="idea-result" aria-live="polite">${esc(ui.results(visibleCount))}</span>
      ${active ? `<button type="button" class="idea-clear" data-clear>${esc(ui.clear)}</button>` : ""}
    </div>`;
}

function ideaRowHtml(idea, index, lang, ui) {
  const m = ideaMetaParts(idea, lang);
  const pills = [
    idea.type ? `<span class="idea-tag idea-tag--type">${esc(ideaTypeLabel(idea.type, lang))}</span>` : "",
    ...(idea.tags || []).slice(0, 3).map(t => `<span class="idea-tag">${esc(ideaTagLabel(t, lang))}</span>`)
  ].join("");

  return `
    <a class="idea-row" style="--i:${index}" href="idea.html?id=${encodeURIComponent(idea.id)}">
      <div class="idea-thumb">
        <span class="idea-thumb-fallback">${esc(idea.title[lang].charAt(0))}</span>
        ${idea.image ? `<img src="${esc(idea.image)}" alt="${esc(idea.title[lang])}" loading="lazy" onerror="this.remove()">` : ""}
      </div>
      <div class="idea-info">
        <h3>${esc(idea.title[lang])}</h3>
        <p>${esc(idea.description[lang])}</p>
        ${pills ? `<div class="idea-tags">${pills}</div>` : ""}
        <div class="idea-foot">
          <span class="idea-metaline">
            ${m.date ? `<span class="idea-meta-item"><span class="idea-meta-ico" aria-hidden="true">${iconSvg("calendar")}</span><span>${esc(m.date)}</span></span>` : ""}
            <span class="idea-meta-item"><span class="idea-meta-ico" aria-hidden="true">${iconSvg("clock")}</span><span>${esc(m.read)}</span></span>
          </span>
          <span class="card-cta idea-cta"><span>${ui.readMore}</span><span class="btn-ico" data-icon="arrow-right" aria-hidden="true">${iconSvg("arrow-right")}</span></span>
        </div>
      </div>
    </a>`;
}

function renderIdeasPage() {
  const list = document.getElementById("ideas-list");
  if (!list) return;

  const lang = document.documentElement.getAttribute("lang") || "en";
  const ui = ideasUI[lang];

  document.getElementById("id-title").textContent = ui.pageTitle;
  document.getElementById("id-sub").textContent = ui.pageSubtitle;

  const visible = ideas.filter(ideaMatches);
  renderIdeaFilters(lang, ui, visible.length);

  list.innerHTML = visible.length
    ? visible.map((idea, i) => ideaRowHtml(idea, i, lang, ui)).join("")
    : `<div class="idea-empty"><p>${esc(ui.empty)}</p><button type="button" class="idea-clear" data-clear>${esc(ui.clear)}</button></div>`;
}

// یک بار اجرا میشه (event delegation)؛ با رندر دوباره‌ی نوار هم کار می‌کنه
function initIdeaFilters() {
  const bar = document.getElementById("ideas-filters");
  const list = document.getElementById("ideas-list");
  if (!bar || !list) return;

  const wrapOf = () => bar.querySelector(".idea-select-wrap");
  const enabledOpts = (w) => [...w.querySelectorAll(".idea-opt:not(:disabled)")];

  function setMenu(open) {
    const w = wrapOf();
    if (!w) return;
    w.classList.toggle("open", open);
    w.querySelector(".idea-select").setAttribute("aria-expanded", String(open));
    if (open) (w.querySelector('.idea-opt[aria-selected="true"]') || enabledOpts(w)[0])?.focus();
  }

  const reset = (e) => {
    if (!e.target.closest("[data-clear]")) return;
    ideaFilter.type = "all";
    ideaFilter.tag = "all";
    renderIdeasPage();
  };

  bar.addEventListener("click", (e) => {
    reset(e);

    if (e.target.closest(".idea-select")) {
      const w = wrapOf();
      setMenu(!(w && w.classList.contains("open")));
      return;
    }
    const opt = e.target.closest(".idea-opt");
    if (opt) {
      if (opt.disabled) return;
      ideaFilter.tag = opt.dataset.tag;
      renderIdeasPage();
      bar.querySelector(".idea-select")?.focus();
      return;
    }
    const btn = e.target.closest(".idea-seg-btn");
    if (!btn) return;
    ideaFilter.type = btn.dataset.type;
    renderIdeasPage();
    bar.querySelector(`.idea-seg-btn[data-type="${ideaFilter.type}"]`)?.focus();
  });

  // کیبورد: فلش‌ها، Home/End، Esc، Tab
  bar.addEventListener("keydown", (e) => {
    const w = wrapOf();
    if (!w) return;
    if (e.target.closest(".idea-select") && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      setMenu(true);
      return;
    }
    if (!w.classList.contains("open")) return;
    const opts = enabledOpts(w);
    const i = opts.indexOf(document.activeElement);
    if (e.key === "Escape") { e.preventDefault(); setMenu(false); w.querySelector(".idea-select").focus(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); opts[(i + 1) % opts.length]?.focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length]?.focus(); }
    else if (e.key === "Home") { e.preventDefault(); opts[0]?.focus(); }
    else if (e.key === "End") { e.preventDefault(); opts[opts.length - 1]?.focus(); }
    else if (e.key === "Tab") setMenu(false);
  });

  // کلیک بیرون از منو = بسته شدن
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".idea-select-wrap")) setMenu(false);
  });

  list.addEventListener("click", reset);
}

document.addEventListener("DOMContentLoaded", renderIdeasPage);
document.addEventListener("DOMContentLoaded", initIdeaFilters);
document.addEventListener("languagechange", renderIdeasPage);
