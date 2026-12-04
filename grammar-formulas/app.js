const state = { data: null, category: "all", query: "", expanded: false };
const grid = document.querySelector("#categoryGrid");
const list = document.querySelector("#formulaList");
const count = document.querySelector("#resultCount");
const search = document.querySelector("#searchInput");
const empty = document.querySelector("#emptyState");

const normalize = value => value.toLowerCase().replace(/\s+/g, "");

function renderCategories() {
  const all = `<button class="category-card active" data-category="all"><span class="num"><b>ALL</b><b>${state.data.items.length} CARDS</b></span><strong>全部公式</strong><p>按原资料编号搜索或顺序浏览</p></button>`;
  grid.innerHTML = all + state.data.categories.map((category, index) => `
    <button class="category-card" data-category="${category.id}">
      <span class="num"><b>0${index + 1}</b><b>${category.range}</b></span>
      <strong>${category.name}</strong><p>${category.note}</p>
    </button>`).join("");
}

function selectedItems() {
  const query = normalize(state.query);
  return state.data.items.filter(item => {
    const inCategory = state.category === "all" || item.category === state.category;
    if (!inCategory) return false;
    if (!query) return true;
    const haystack = normalize(`${item.label} ${item.number} ${item.formula} ${item.details}`);
    return haystack.includes(query);
  });
}

function splitFormula(text) {
  const meaningMatch = text.match(/^(.*?)(意为|表示)(.*)$/);
  if (meaningMatch) {
    return { expression: meaningMatch[1].trim(), meaning: `${meaningMatch[2]}${meaningMatch[3]}`.trim() };
  }
  const colonIndex = text.search(/[：:]/);
  if (colonIndex > 0) {
    const before = text.slice(0, colonIndex).trim();
    const after = text.slice(colonIndex + 1).trim();
    if (/[\u4e00-\u9fff]/.test(before) && /[+./()A-Za-z]/.test(after)) {
      return { expression: after, meaning: before };
    }
    return { expression: before, meaning: after };
  }
  return { expression: text, meaning: "" };
}

function card(item) {
  const category = state.data.categories.find(entry => entry.id === item.category);
  const parts = splitFormula(item.formula);
  const safeExpression = parts.expression.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const safeMeaning = parts.meaning.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const safeDetails = item.details.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return `<details class="formula-card" id="f-${item.key}" ${state.expanded ? "open" : ""}>
    <summary><span class="formula-main"><span class="formula-expression">${safeExpression}</span>${safeMeaning ? `<span class="formula-meaning">${safeMeaning}</span>` : ""}</span><span class="toggle">+</span></summary>
    <div class="formula-detail">${safeDetails || "原资料本条未附加例句。"}<br><span class="formula-tag">${category.name}</span></div>
  </details>`;
}

function renderItems() {
  const items = selectedItems();
  list.innerHTML = items.map(card).join("");
  count.textContent = state.category === "all" ? `显示 ${items.length} / ${state.data.items.length} 张规则卡` : `当前分类共 ${items.length} 张规则卡`;
  empty.hidden = items.length !== 0;
  list.hidden = items.length === 0;
}

function reset() {
  state.category = "all";
  state.query = "";
  search.value = "";
  document.querySelectorAll(".category-card").forEach((button, i) => button.classList.toggle("active", i === 0));
  renderItems();
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  document.querySelectorAll(".category-card").forEach(item => item.classList.toggle("active", item === button));
  renderItems();
  document.querySelector("#controls").scrollIntoView({ behavior: "smooth", block: "start" });
});

search.addEventListener("input", () => { state.query = search.value; renderItems(); });
document.querySelector("#clearSearch").addEventListener("click", () => { search.value = ""; state.query = ""; search.focus(); renderItems(); });
document.querySelector("#resetButton").addEventListener("click", reset);
document.querySelector("#expandAll").addEventListener("click", event => {
  state.expanded = !state.expanded;
  document.querySelectorAll(".formula-card").forEach(item => item.open = state.expanded);
  event.currentTarget.textContent = state.expanded ? "收起当前结果" : "展开当前结果";
});
document.querySelector("#randomButton").addEventListener("click", () => {
  const items = selectedItems();
  if (!items.length) return;
  const item = items[Math.floor(Math.random() * items.length)];
  const target = document.querySelector(`#f-${item.key}`);
  target.open = true;
  target.scrollIntoView({ behavior: "smooth", block: "center" });
});

fetch("data/formulas.json")
  .then(response => { if (!response.ok) throw new Error("data unavailable"); return response.json(); })
  .then(data => { state.data = data; renderCategories(); renderItems(); })
  .catch(() => { count.textContent = "公式数据载入失败，请刷新页面重试。"; });
