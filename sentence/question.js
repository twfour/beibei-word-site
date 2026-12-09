const params = new URLSearchParams(location.search);
const id = Math.min(100, Math.max(1, Number(params.get('id')) || 1));
const pad = String(id).padStart(3, '0');
const source = fetch('source.txt').then(response => response.text());

function parseEntry(text, target) {
  const toc = text.split('===== PAGE 9 =====')[0];
  const pattern = /(?:^|\n)\s*(\d+)\.\s*\[([^\]]+)\]\s*([\s\S]*?)(?=\n\s*\d+\.\s*\[|$)/g;
  let match;
  while ((match = pattern.exec(toc))) if (Number(match[1]) === target) {
    return { focus: match[2].replace(/\s+/g, ''), sentence: match[3].replace(/\s+/g, ' ').replace(/\s*\.{3,}\s*\d+\s*$/, '').trim() };
  }
  return { focus: '学生练习页', sentence: '' };
}

document.querySelector('#page-image').src = `pages/${pad}.jpg`;
document.querySelector('#page-image').alt = `第 ${id} 题学生练习页，保留下划线挖空`;
document.querySelector('#question-number').textContent = `第 ${String(id).padStart(2, '0')} 题`;
document.querySelector('#page-count').textContent = `${String(id).padStart(2, '0')} / 100`;
document.querySelector('#pdf-link').href = `source.pdf#page=${id + 8}`;
const prev = document.querySelector('#prev');
const next = document.querySelector('#next');
if (id > 1) prev.href = `question.html?id=${id - 1}`; else prev.classList.add('disabled');
if (id < 100) next.href = `question.html?id=${id + 1}`; else next.classList.add('disabled');
source.then(text => {
  const entry = parseEntry(text, id);
  document.querySelector('#question-focus').textContent = entry.focus;
  document.querySelector('#question-sentence').textContent = entry.sentence;
});
