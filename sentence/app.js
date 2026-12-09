const list = document.querySelector('#sentence-list');
const search = document.querySelector('#search');
const status = document.querySelector('#status');
let entries = [];
let selectedLevel = '全部';

const clean = value => value.replace(/\s+/g, ' ').replace(/\s*\.{3,}\s*\d+\s*$/, '').trim();

function parseEntries(source) {
  const toc = source.split('===== PAGE 9 =====')[0];
  const result = [];
  const pattern = /(?:^|\n)\s*(\d+)\.\s*\[([^\]]+)\]\s*([\s\S]*?)(?=\n\s*\d+\.\s*\[|$)/g;
  let match;
  while ((match = pattern.exec(toc))) {
    const id = Number(match[1]);
    const sentence = clean(match[3]);
    result.push({ id, focus: match[2].replace(/\s+/g, ''), sentence,
      level: id <= 30 ? '基础提分' : id <= 70 ? '进阶突破' : '满分冲刺',
      page: id + 8,
      raw: source.split(`===== PAGE ${id + 8} =====`)[1]?.split('===== PAGE ')[0] || '' });
  }
  return result;
}

function analysis(raw) {
  return raw.replace(/^\s*第\s*\d+\s*页\s*/, '').replace(/^初中英语[^\n]*\n/, '')
    .replace(/\.{3,}\s*\d+\s*$/s, '').trim();
}

function render() {
  const query = search.value.trim().toLowerCase();
  const visible = entries.filter(item => {
    const inLevel = selectedLevel === '全部' || item.level === selectedLevel;
    return inLevel && (!query || `${item.id} ${item.focus} ${item.sentence}`.toLowerCase().includes(query));
  });
  status.textContent = `显示 ${visible.length} / ${entries.length} 句`;
  list.innerHTML = visible.length ? visible.map(item => `
    <article class="card">
      <div class="card-head"><span class="number">${String(item.id).padStart(2, '0')}</span><span class="level">${item.level} · PDF p.${item.page}</span></div>
      <p class="focus">${item.focus}</p>
      <p class="sentence">${item.sentence}</p>
      <a class="open-question" href="question.html?id=${item.id}">进入第 ${item.id} 题练习页 ↗</a>
    </article>`).join('') : '<div class="empty">没有找到匹配的题目。</div>';
}

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
  button.classList.add('active'); selectedLevel = button.dataset.level; render();
}));
search.addEventListener('input', render);
fetch('source.txt').then(response => response.text()).then(source => { entries = parseEntries(source); render(); })
  .catch(() => { status.textContent = '内容加载失败，请直接下载 PDF。'; });
