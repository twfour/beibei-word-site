const body = document.body;
const progressBar = document.querySelector('#progressBar');
const languageToggle = document.querySelector('#languageToggle');
const themeToggle = document.querySelector('#themeToggle');
const resumeButton = document.querySelector('#resumeButton');

const savedTheme = localStorage.getItem('smalltalk-theme');
if (savedTheme === 'dark') body.classList.add('dark');

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  localStorage.setItem('smalltalk-theme', body.classList.contains('dark') ? 'dark' : 'light');
});

languageToggle.addEventListener('click', () => {
  const englishOnly = body.classList.toggle('english-focus');
  languageToggle.setAttribute('aria-pressed', String(englishOnly));
  languageToggle.querySelector('b').textContent = englishOnly ? '英文' : '双语';
});

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${Math.min(100, progress)}%`;
  localStorage.setItem('smalltalk-scroll', String(window.scrollY));
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

resumeButton.addEventListener('click', () => {
  const lastPosition = Number(localStorage.getItem('smalltalk-scroll') || 0);
  window.scrollTo({ top: lastPosition > 300 ? lastPosition : document.querySelector('#sample').offsetTop, behavior: 'smooth' });
});

document.querySelectorAll('.phrase-card').forEach((card) => {
  card.addEventListener('click', () => card.classList.toggle('flipped'));
});

document.querySelectorAll('[data-save]').forEach((field) => {
  const key = `smalltalk-workbook-${field.dataset.save}`;
  field.value = localStorage.getItem(key) || '';
  field.addEventListener('input', () => localStorage.setItem(key, field.value));
});

const drillButton = document.querySelector('#drillButton');
const drillTime = document.querySelector('#drillTime');
const drillLabel = document.querySelector('#drillLabel');
let timerId = null;
drillButton.addEventListener('click', () => {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
    drillTime.textContent = '00:30';
    drillLabel.textContent = '重新开始';
    return;
  }
  let remaining = 30;
  drillLabel.textContent = '大声读出来';
  timerId = setInterval(() => {
    remaining -= 1;
    drillTime.textContent = `00:${String(remaining).padStart(2, '0')}`;
    if (remaining <= 0) {
      clearInterval(timerId);
      timerId = null;
      drillLabel.textContent = '完成！再来一遍';
    }
  }, 1000);
});

const scenes = {
  event: {
    context: '你提前十分钟到了活动现场，旁边的人也独自站着，手里拿着同一份议程。',
    options: [
      ['这场活动好像比我想象中热门。你也是第一次来吗？', '观察共同环境，再补一个容易回答的问题。对方既可以谈活动，也可以谈自己。'],
      ['你是做什么工作的？', '可以使用，但很容易把交流变成面试。先从共同现场切入会更自然。'],
      ['这里有人吗？', '功能性很强，却没有给对方继续交流的材料。可以再加一句现场观察。']
    ]
  },
  coffee: {
    context: '咖啡店排队很长。前面的人回头看了一眼菜单，似乎也拿不定主意。',
    options: [
      ['菜单看起来都不错——你有选中的吗？', '你说出了双方都在经历的事，对方即使只回答一个品名，也会留下追问空间。'],
      ['你经常来这里吗？', '安全，但略显突然。先说菜单或队伍，会让问题有一个自然来源。'],
      ['这家店效率太低了。', '共同抱怨有时能建立连接，但开场就太负面，容易让对方只礼貌点头。']
    ]
  },
  elevator: {
    context: '下班时，你和一位见过几次但没说过话的同事一起进了电梯。外面刚开始下大雨。',
    options: [
      ['这场雨挑的时间真准。你带伞了吗？', '从眼前事实开始，很轻，也给对方提供了多个回应方向。'],
      ['你在哪个部门？', '问题本身没错，但可以在一句共同观察后再问，减少调查感。'],
      ['今天工作忙吗？', '范围太大，常得到“还好”。把问题缩小到某个项目或眼前情境会更好。']
    ]
  }
};

const contextEl = document.querySelector('#sceneContext');
const optionsEl = document.querySelector('#sceneOptions');
const feedbackEl = document.querySelector('#sceneFeedback');

function renderScene(key) {
  const scene = scenes[key];
  contextEl.textContent = scene.context;
  feedbackEl.textContent = '选择一句开场，看看它会把对话带向哪里。';
  optionsEl.replaceChildren(...scene.options.map(([label, feedback]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      optionsEl.querySelectorAll('button').forEach((item) => item.classList.remove('selected'));
      button.classList.add('selected');
      feedbackEl.textContent = feedback;
    });
    return button;
  }));
}

document.querySelectorAll('[data-scene]').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('[data-scene]').forEach((item) => item.classList.remove('active'));
    tab.classList.add('active');
    renderScene(tab.dataset.scene);
  });
});
renderScene('event');
