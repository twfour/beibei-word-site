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
  window.scrollTo({ top: lastPosition > 300 ? lastPosition : document.querySelector('#chapter-two').offsetTop, behavior: 'smooth' });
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

const icebreakers = {
  event: {
    warm: [
      ['询问信息', 'Do you know which session starts first?', '先借助议程开启接触，再自然聊到双方感兴趣的主题。'],
      ['观察环境', 'This turnout is bigger than I expected.', '共同看见的事实不要求回答，因此压力很低。'],
      ['使用共同点', 'What made you pick this event?', '双方都做出了“来这里”的选择，这就是第一个共同点。']
    ],
    playful: [
      ['询问意见', 'Which talk has the best chance of keeping us awake?', '轻微玩笑让问题不再像信息采集。'],
      ['观察环境', 'I think everyone here is pretending they know where to go.', '说破共同的小尴尬，会快速制造同盟感。'],
      ['使用共同点', 'We both chose the coffee line first—good priorities.', '从一个微小选择建立“我们”视角。']
    ],
    direct: [
      ['直接介绍', 'Hi, I’m new here. I’m Lin.', '直接并不等于唐突；清楚、简短、带微笑就够了。'],
      ['询问意见', 'What did you think of the opening?', '明确、具体，比“感觉怎么样”更容易回答。'],
      ['使用共同点', 'We seem to be heading to the same session.', '指出共同方向，然后让对方决定是否继续。']
    ]
  },
  class: {
    warm: [['询问信息', 'Have you taken a class with this teacher before?', '有真实理由，也容易带出经验。'],['观察环境', 'Everyone looks a little unsure where to sit.', '温和说出共同状态，降低紧张。'],['使用共同点', 'What made you choose this class?', '从共同选择走向兴趣。']],
    playful: [['询问意见', 'Do you think we picked the easy class or the brave class?', '用二选一玩笑代替严肃盘问。'],['观察环境', 'I’ve already forgotten half the names in the room.', '适度自嘲给对方安全感。'],['使用共同点', 'At least we both arrived early enough to look prepared.', '把共同处境变成轻松同盟。']],
    direct: [['直接介绍', 'Hi, I’m Chen. Mind if I sit here?', '介绍和行动放在一句里。'],['询问信息', 'Is this your first class in the program?', '问题具体，回答成本低。'],['使用共同点', 'Looks like we’re partners for this exercise.', '事实就是最自然的开场理由。']]
  },
  party: {
    warm: [['询问信息', 'How do you know the host?', '共同认识的人天然提供后续故事。'],['观察环境', 'The playlist is surprisingly good.', '先分享感受，让对方可同意也可反驳。'],['使用共同点', 'I think we’re both hiding near the snacks.', '轻轻指出共同动作。']],
    playful: [['询问意见', 'What’s the safest thing to eat here?', '把普通食物话题变成小任务。'],['观察环境', 'This room has exactly one good standing spot—and we found it.', '夸张一点，制造“同队”感。'],['使用共同点', 'We’re clearly the two people taking the snacks seriously.', '共同偏好就是入口。']],
    direct: [['直接介绍', 'Hi, I’m Mei. I don’t think we’ve met.', '坦率承认陌生，反而不尴尬。'],['询问意见', 'What brings you here tonight?', '开放，但仍与现场直接相关。'],['使用共同点', 'We both know Jia, but apparently not each other.', '把缺口直接变成话题。']]
  },
  queue: {
    warm: [['询问信息', 'Do you know if this is the right line?', '功能性问题最容易跨过开口门槛。'],['观察环境', 'This line is moving faster than it looks.', '对共同处境做中性观察。'],['使用共同点', 'Looks like we both picked the popular option.', '让排队本身成为共同选择。']],
    playful: [['询问意见', 'At what point do we deserve a loyalty card for waiting?', '温和吐槽，不攻击具体的人。'],['观察环境', 'I think this line has developed its own weather system.', '荒诞比单纯抱怨更轻。'],['使用共同点', 'We’ve been in line long enough to be neighbors.', '把时间转成临时熟悉感。']],
    direct: [['直接询问', 'Have you been waiting long?', '简单、相关、容易作答。'],['询问意见', 'Is it worth the wait?', '让对方贡献经验。'],['使用共同点', 'We’re here for the same thing—what did you order?', '共同目的带出具体偏好。']]
  }
};

let generatorScene = 'event';
let generatorTone = 'warm';
const generatorOutput = document.querySelector('#generatorOutput');

function renderIcebreakers() {
  const lines = icebreakers[generatorScene][generatorTone];
  generatorOutput.replaceChildren(...lines.map(([type, line, note], index) => {
    const article = document.createElement('article');
    article.className = 'generated-line';
    article.style.animationDelay = `${index * 70}ms`;
    article.innerHTML = `<small>${type}</small><p>“${line}”</p><em>${note}</em>`;
    return article;
  }));
}

document.querySelectorAll('[data-gen-scene]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-gen-scene]').forEach((item) => item.classList.remove('selected'));
  button.classList.add('selected');
  generatorScene = button.dataset.genScene;
  renderIcebreakers();
}));
document.querySelectorAll('[data-gen-tone]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-gen-tone]').forEach((item) => item.classList.remove('selected'));
  button.classList.add('selected');
  generatorTone = button.dataset.genTone;
  renderIcebreakers();
}));
document.querySelector('#generateIcebreaker').addEventListener('click', renderIcebreakers);
renderIcebreakers();

const radarInsights = [
  '先接住事实，不急着把话题换成“我也骑车”。',
  '偏好比事实更接近一个人的性格，也更容易找到真正的共同点。',
  '追问原因，会从活动本身走向动机与价值：自由、挑战、陪伴或安静。',
  '准确复述感受是一种确认：你不是在等着说自己，而是真的听见了他。'
];
const radarPositions = [['15%','48%'],['28%','27%'],['48%','20%'],['47%','46%']];
document.querySelectorAll('[data-radar]').forEach((button) => button.addEventListener('click', () => {
  const level = Number(button.dataset.radar);
  document.querySelectorAll('[data-radar]').forEach((item) => item.classList.remove('active'));
  button.classList.add('active');
  document.querySelector('#radarInsight').textContent = radarInsights[level];
  const dot = document.querySelector('#radarDot');
  dot.style.left = radarPositions[level][0];
  dot.style.top = radarPositions[level][1];
}));

document.querySelector('#buildDetail').addEventListener('click', () => {
  const plain = document.querySelector('#plainAnswer').value.trim() || '还不错。';
  const detail = document.querySelector('#extraDetail').value.trim();
  document.querySelector('#detailOutput').textContent = detail ? `${plain.replace(/[。.!！]$/, '')}，${detail}。` : `${plain} 再补一个具体人物、意外或感受，对方才有东西可以接。`;
});

const branchSteps = [
  {
    them: '周末？还行。',
    options: [
      ['“还行”听起来有故事。发生什么了？', 2, '有好奇心，但不替对方预设正负情绪。'],
      ['我周末去爬山了，特别累。', 0, '你迅速把球拿回自己手中，对方仍没有展开的机会。'],
      ['就还行吗？', 1, '表达了兴趣，但语气可能让人感觉被要求交作业。']
    ]
  },
  {
    them: '主要是在帮朋友搬家，累得够呛。',
    options: [
      ['搬家最能检验友情了。最离谱的东西是什么？', 2, '先共情，再问一个有画面的具体问题。'],
      ['你朋友住在哪里？', 1, '能继续，但只是收集事实，还没有接住“累”这个情绪。'],
      ['我最讨厌搬家。', 0, '共同抱怨可以连接，但这句话把焦点完全转到了你。']
    ]
  },
  {
    them: '一个没有电梯的六楼，还有一张巨重的实木桌。',
    options: [
      ['你们真的把它搬上去了？我已经能想象到五楼时的绝望。', 2, '复述画面和情绪，邀请对方讲故事的高潮。'],
      ['那确实很重。', 1, '回应正确，却没有给下一步。'],
      ['下次应该请搬家公司。', 0, '解决问题不是此刻的任务；对方更可能想分享经历。']
    ]
  }
];
let branchIndex = 0;
let branchPoints = 0;
const chatLog = document.querySelector('#chatLog');
const replyOptions = document.querySelector('#replyOptions');

function addBubble(text, who) {
  const bubble = document.createElement('div');
  bubble.className = `bubble ${who}`;
  bubble.textContent = text;
  chatLog.append(bubble);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function renderBranch() {
  document.querySelector('#branchStep').textContent = `${Math.min(branchIndex + 1, 3)} / 3`;
  document.querySelector('#branchScore').textContent = `${branchPoints} POINTS`;
  if (branchIndex >= branchSteps.length) {
    replyOptions.innerHTML = `<div class="branch-result"><b>${branchPoints >= 5 ? '你让对话展开了。' : '再给对方一点空间。'}</b><p>得分不是为了判断“正确话术”，而是提醒你：先回应对方，再贡献自己。</p></div>`;
    localStorage.setItem('smalltalk-chapter-2-practice', 'complete');
    return;
  }
  const step = branchSteps[branchIndex];
  if (branchIndex === 0 || !chatLog.lastElementChild?.textContent.includes(step.them)) addBubble(step.them, 'them');
  replyOptions.replaceChildren(...step.options.map(([label, points, feedback]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      addBubble(label, 'you');
      branchPoints += points;
      const note = document.createElement('div');
      note.className = 'scene-feedback';
      note.textContent = feedback;
      replyOptions.replaceChildren(note);
      branchIndex += 1;
      document.querySelector('#branchScore').textContent = `${branchPoints} POINTS`;
      setTimeout(renderBranch, 850);
    });
    return button;
  }));
}

function resetBranchPractice() {
  branchIndex = 0;
  branchPoints = 0;
  chatLog.replaceChildren();
  renderBranch();
}
document.querySelector('#resetBranch').addEventListener('click', resetBranchPractice);
resetBranchPractice();

const completeButton = document.querySelector('#completeChapterTwo');
if (localStorage.getItem('smalltalk-chapter-2') === 'complete') {
  completeButton.classList.add('done');
  completeButton.innerHTML = '第二章已完成 <span>✓</span>';
}
completeButton.addEventListener('click', () => {
  localStorage.setItem('smalltalk-chapter-2', 'complete');
  completeButton.classList.add('done');
  completeButton.innerHTML = '第二章已完成 <span>✓</span>';
});
