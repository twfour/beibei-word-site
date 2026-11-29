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
  window.scrollTo({ top: lastPosition > 300 ? lastPosition : document.querySelector('#chapter-six').offsetTop, behavior: 'smooth' });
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

// Phase 03: storytelling labs
const storyFields = ['storyBase', 'storyWho', 'storyTurn', 'storyFeeling'].map((id) => document.querySelector(`#${id}`));
function buildMiniStory() {
  const [base, who, turn, feeling] = storyFields.map((field) => field.value.trim());
  const parts = [base, who, turn, feeling].filter(Boolean);
  const score = Math.round((parts.length / 4) * 100);
  let story = base || '先写下一件最近发生的小事';
  if (who) story = `${story.replace(/[。.!！]$/, '')}，${who}`;
  if (turn) story += `。没想到${turn.replace(/^[，。,.]/, '')}`;
  if (feeling) story += `。${feeling}`;
  if (!/[。.!！]$/.test(story)) story += '。';
  document.querySelector('#storyOutput').textContent = story;
  document.querySelector('#storyMeter').style.width = `${score}%`;
  const hints = ['先写下原始回答', '再加一个人物或地点', '现在需要一个变化或意外', '最后补上你的反应', '完成度 100% · 读一遍，删掉不影响画面的词'];
  document.querySelector('#storyHint').textContent = score === 100 ? hints[4] : `完成度 ${score}% · ${hints[parts.length]}`;
  storyFields.forEach((field) => localStorage.setItem(`smalltalk-${field.id}`, field.value));
}
storyFields.forEach((field) => {
  const saved = localStorage.getItem(`smalltalk-${field.id}`);
  if (saved !== null) field.value = saved;
});
document.querySelector('#buildStory').addEventListener('click', buildMiniStory);

let chosenEmotion = '';
document.querySelectorAll('[data-emotion]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-emotion]').forEach((item) => item.classList.remove('selected'));
  button.classList.add('selected');
  chosenEmotion = button.dataset.emotion;
}));
document.querySelector('#check111').addEventListener('click', () => {
  const action = document.querySelector('#oneAction').value.trim();
  const sentence = document.querySelector('#oneSentence').value.trim();
  const result = document.querySelector('#result111');
  if (!action || !sentence || !chosenEmotion) {
    result.textContent = `还缺少：${[!action && '一个动作', !sentence && '一句话', !chosenEmotion && '一种情绪'].filter(Boolean).join('、')}。`;
    return;
  }
  const punctuation = (sentence.match(/[。！？.!?]/g) || []).length;
  const tooLong = sentence.length > 70 || punctuation > 2;
  result.textContent = tooLong
    ? `核心情绪是“${chosenEmotion}”，但这句话仍装了太多内容。试着从“${action}”开始，删到 70 字以内。`
    : `结构成立：动作清楚，目标情绪是“${chosenEmotion}”。现在停下来，让听众决定想追问哪个细节。`;
});

const spineSteps = [
  ['从前', '故事开始前，生活原本是什么样？'],
  ['每天', '当时重复发生的日常或处境是什么？'],
  ['有一天', '哪件事打破了原来的状态？'],
  ['因此 ①', '这件事直接导致了什么？'],
  ['因此 ②', '情况如何进一步升级？'],
  ['因此 ③', '最后一个阻碍或变化是什么？'],
  ['终于', '事情怎样解决或到达高潮？'],
  ['从此', '结束之后，新的状态是什么？']
];
let spineIndex = 0;
let spineValues = JSON.parse(localStorage.getItem('smalltalk-story-spine') || '[]');
if (!Array.isArray(spineValues)) spineValues = [];
while (spineValues.length < spineSteps.length) spineValues.push('');
const spineNav = document.querySelector('.spine-nav');

function saveCurrentSpine() {
  spineValues[spineIndex] = document.querySelector('#spineInput').value.trim();
  localStorage.setItem('smalltalk-story-spine', JSON.stringify(spineValues));
}
function renderSpine() {
  document.querySelector('#spineStepLabel').textContent = `${String(spineIndex + 1).padStart(2, '0')} / ${spineSteps[spineIndex][0]}`;
  document.querySelector('#spinePrompt').textContent = spineSteps[spineIndex][1];
  document.querySelector('#spineInput').value = spineValues[spineIndex];
  document.querySelector('#spineCount').textContent = `${spineValues.filter(Boolean).length} / 8 已填写`;
  document.querySelector('#spinePrev').disabled = spineIndex === 0;
  document.querySelector('#spineNext').textContent = spineIndex === 7 ? '完成 ✓' : '下一步 →';
  spineNav.replaceChildren(...spineSteps.map(([label], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = String(index + 1).padStart(2, '0');
    button.title = label;
    if (index === spineIndex) button.classList.add('active');
    button.addEventListener('click', () => { saveCurrentSpine(); spineIndex = index; renderSpine(); });
    return button;
  }));
  const preview = document.querySelector('#spinePreview');
  preview.replaceChildren(...spineSteps.map(([label], index) => {
    const item = document.createElement('li');
    item.classList.toggle('filled', Boolean(spineValues[index]));
    item.textContent = spineValues[index] ? `${label}：${spineValues[index]}` : `${label}：—`;
    return item;
  }));
}
document.querySelector('#spineInput').addEventListener('input', (event) => {
  const cursor = event.target.selectionStart;
  spineValues[spineIndex] = event.target.value.trim();
  localStorage.setItem('smalltalk-story-spine', JSON.stringify(spineValues));
  renderSpine();
  document.querySelector('#spineInput').focus();
  document.querySelector('#spineInput').setSelectionRange(cursor, cursor);
});
document.querySelector('#spinePrev').addEventListener('click', () => { saveCurrentSpine(); spineIndex = Math.max(0, spineIndex - 1); renderSpine(); });
document.querySelector('#spineNext').addEventListener('click', () => { saveCurrentSpine(); spineIndex = Math.min(7, spineIndex + 1); renderSpine(); });
document.querySelector('#clearSpine').addEventListener('click', () => { spineValues = Array(8).fill(''); localStorage.removeItem('smalltalk-story-spine'); spineIndex = 0; renderSpine(); });
renderSpine();

const storyQuestions = {
  weekend: ['“周末最出乎意料的事情是什么？当时发生了什么？”', '给出时间范围和一个明确方向，对方就不必从整整两天里猜该讲什么。'],
  work: ['“你的工作里，哪一部分最容易让外行误会？有没有发生过特别好笑的事？”', '从职位名称转向真实经历，回答里自然会出现性格和情绪。'],
  trip: ['“这趟旅行里有没有哪个瞬间和你出发前想象的完全不同？”', '转折是故事最天然的起点，也比“好不好玩”更容易唤起画面。'],
  day: ['“今天到现在，哪一刻最想让你按下重来键？”', '带一点比喻和情绪方向，可以绕开“挺好的”这种自动回答。']
};
document.querySelectorAll('[data-question]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-question]').forEach((item) => item.classList.remove('active'));
  button.classList.add('active');
  const [question, note] = storyQuestions[button.dataset.question];
  document.querySelector('#storyQuestion').textContent = question;
  document.querySelector('#storyQuestionNote').textContent = note;
}));

const clinicSentences = [
  ['上周六早上九点，我起床以后先刷了牙，然后喝了一杯和平时一样的咖啡。', true],
  ['天气有点阴，温度大约十八度，我犹豫了很久该穿哪件外套。', true],
  ['十点半，我带着刚领养三天的小狗第一次去了宠物公园。', false],
  ['我松开牵引绳不到五秒，它就冲进一场陌生人的婚礼，叼走了新娘的手捧花。', false],
  ['我一边追一边道歉，最后全场却开始给它鼓掌。', false],
  ['回家路上我又买了一杯咖啡，味道还不错。', true]
];
const clinicStory = document.querySelector('#clinicStory');
function renderClinic() {
  clinicStory.replaceChildren(...clinicSentences.map(([sentence, removable], index) => {
    const span = document.createElement('span');
    span.className = 'clinic-sentence';
    span.textContent = `${sentence} `;
    span.dataset.removable = String(removable);
    span.dataset.index = String(index);
    span.addEventListener('click', () => {
      span.classList.toggle('removed');
      const removed = clinicStory.querySelectorAll('.removed').length;
      document.querySelector('#clinicRemoved').textContent = String(removed);
      const wrong = [...clinicStory.querySelectorAll('.removed')].some((item) => item.dataset.removable === 'false');
      document.querySelector('#clinicFeedback').textContent = wrong ? '你删掉了故事的动作或转折。背景可以压缩，但变化发生的瞬间需要保留。' : removed >= 3 ? '很好：现在故事从“小狗第一次去公园”迅速开始，动作、意外和情绪都还在。' : '继续找：哪些句子既没有推动动作，也没有增加情绪？';
    });
    return span;
  }));
  document.querySelector('#clinicRemoved').textContent = '0';
}
document.querySelector('#resetClinic').addEventListener('click', renderClinic);
renderClinic();

const completeThree = document.querySelector('#completeChapterThree');
if (localStorage.getItem('smalltalk-chapter-3') === 'complete') {
  completeThree.classList.add('done');
  completeThree.innerHTML = '第三章已完成 <span>✓</span>';
}
completeThree.addEventListener('click', () => {
  localStorage.setItem('smalltalk-chapter-3', 'complete');
  completeThree.classList.add('done');
  completeThree.innerHTML = '第三章已完成 <span>✓</span>';
});

// Phase 04: conversational flow labs
const motionTopics = {
  weather: { origin: '“今天雨真大。”', routes: {
    deeper: ['向深处', '你喜欢雨天，是因为安静，还是因为不用出门？'], specific: ['更具体', '你刚才是在哪一段路被淋到的？'], personal: ['个人经验', '这让我想到有次旅行，连续一周都在下雨。'], related: ['相关话题', '这种天气最适合找一家安静的咖啡店。'], emotion: ['情绪', '大雨会让你烦躁，还是反而觉得放松？'] } },
  coffee: { origin: '“我每天都要喝咖啡。”', routes: {
    deeper: ['向深处', '你喜欢的是味道，还是喝咖啡那段暂停的时间？'], specific: ['更具体', '你最常点哪一种？'], personal: ['个人经验', '我第一次喝黑咖啡时，觉得像在喝药。'], related: ['相关话题', '说到咖啡，你会专门为了早餐去一家店吗？'], emotion: ['情绪', '第一口咖啡是不是你一天真正开始的时刻？'] } },
  commute: { origin: '“我每天通勤一小时。”', routes: {
    deeper: ['向深处', '这么长的通勤改变了你选择工作的标准吗？'], specific: ['更具体', '你通常坐地铁还是开车？'], personal: ['个人经验', '我以前也有一段很长的通勤，反而听完了很多书。'], related: ['相关话题', '如果可以远程工作，你更想住在城市还是郊区？'], emotion: ['情绪', '每天被拿走两个小时，会不会特别消耗？'] } },
  movie: { origin: '“我昨晚看了一部电影。”', routes: {
    deeper: ['向深处', '它有没有改变你对某件事的看法？'], specific: ['更具体', '哪一个镜头你到现在还记得？'], personal: ['个人经验', '我上次看完一部电影，坐在字幕后面很久都没动。'], related: ['相关话题', '你更喜欢电影院，还是在家慢慢看？'], emotion: ['情绪', '看完以后，你最强烈的感觉是什么？'] } }
};
const motionLabels = { deeper:'向深处', specific:'更具体', personal:'个人经验', related:'相关话题', emotion:'情绪' };
let currentMotionTopic = 'weather';
const motionRoutes = document.querySelector('#motionRoutes');
function renderMotionLab() {
  const topic = motionTopics[currentMotionTopic];
  document.querySelector('#motionOrigin').textContent = topic.origin;
  motionRoutes.replaceChildren(...Object.entries(topic.routes).map(([key, [label, line]]) => {
    const button = document.createElement('button'); button.type = 'button'; button.dataset.route = key;
    button.innerHTML = `<span>${label}</span><b>${line}</b>`;
    button.addEventListener('click', () => {
      motionRoutes.querySelectorAll('button').forEach((item) => item.classList.remove('selected')); button.classList.add('selected');
      document.querySelector('#motionDirection').textContent = label;
      document.querySelector('#motionLine').textContent = line;
    }); return button;
  }));
  document.querySelector('#motionDirection').textContent = '选择一个方向';
  document.querySelector('#motionLine').textContent = '不要把话题耗尽，再寻找出口；从第一句开始就留意它能往哪里走。';
}
document.querySelectorAll('[data-motion-topic]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-motion-topic]').forEach((item) => item.classList.remove('selected')); button.classList.add('selected'); currentMotionTopic = button.dataset.motionTopic; renderMotionLab();
}));
document.querySelectorAll('[data-motion]').forEach((button) => button.addEventListener('click', () => {
  document.querySelector(`[data-route="${button.dataset.motion}"]`)?.click();
  document.querySelector('.motion-lab')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}));
renderMotionLab();

const associationWords = ['摩托车','猫','咖啡','火车','海边','雨伞','书店','夜晚','气球','电梯'];
let associationWordIndex = 0;
let associationTimerId = null;
function setAssociationWord() { associationWordIndex = (associationWordIndex + 1) % associationWords.length; document.querySelector('#associationWord').textContent = associationWords[associationWordIndex]; document.querySelector('#associationInput').value = ''; document.querySelector('#associationResult').innerHTML = '<span>完成后，这里会把你的联想变成可用的回应入口。</span>'; }
document.querySelector('#newAssociationWord').addEventListener('click', setAssociationWord);
function finishAssociation() {
  if (associationTimerId) clearInterval(associationTimerId); associationTimerId = null;
  document.querySelector('#startAssociation').textContent = '再试一次';
  const words = document.querySelector('#associationInput').value.split(/[，,、\n]+/).map((word) => word.trim()).filter(Boolean).slice(0, 8);
  const result = document.querySelector('#associationResult');
  if (!words.length) { result.innerHTML = '<p>先随便写一个联想。速度比“正确”重要。</p>'; return; }
  const chips = document.createElement('div'); chips.className = 'association-chips';
  words.forEach((word) => { const button = document.createElement('button'); button.type='button'; button.textContent=word; button.addEventListener('click',()=>{ result.querySelector('p')?.remove(); const p=document.createElement('p'); p.textContent=`可以这样接：“说到${word}，这让我想到……”`; result.append(p); }); chips.append(button); });
  result.replaceChildren(chips); const p=document.createElement('p'); p.textContent=`你找到了 ${words.length} 条出口。任选一个，都比逼自己留在原话题上更容易。`; result.append(p);
}
document.querySelector('#startAssociation').addEventListener('click', () => {
  if (associationTimerId) { finishAssociation(); return; }
  let remaining=15; document.querySelector('#associationTime').textContent=String(remaining); document.querySelector('#associationInput').focus(); document.querySelector('#startAssociation').textContent='提前完成';
  associationTimerId=setInterval(()=>{remaining-=1;document.querySelector('#associationTime').textContent=String(remaining);if(remaining<=0){finishAssociation();document.querySelector('#startAssociation').textContent='再试一次';}},1000);
});

const responseData = {
  ski: { H:'我小时候第一次滑雪，整天都在摔跤。',P:'我觉得滑雪最迷人的其实是对速度的控制。',M:'滑雪是不是有点像在山上冲浪？',S:'你滑的是哪一种雪道？',B:'你和谁一起去的？',R:'说到雪山，你也喜欢其他冬季活动吗？',E:'听起来你到现在还很兴奋。',D:'你什么时候开始学滑雪的？',R2:'所以你上周专程去了山里滑雪？' },
  job: { H:'我上次换工作时，最不习惯的是新的节奏。',P:'我觉得换工作常常是在选择生活方式。',M:'新工作有点像搬进一个还没拆完箱子的家。',S:'第一周最意外的事情是什么？',B:'是什么让你决定离开上一份工作？',R:'新环境会不会也改变你的通勤和作息？',E:'你说起来既期待又有一点紧张。',D:'新团队大概有多少人？',R2:'所以你终于决定开始一份全新的工作？' },
  dog: { H:'我第一次养狗时，连续几晚都没睡好。',P:'我觉得宠物会重新安排一个人的生活优先级。',M:'领养像是突然多了一位不会说话的室友。',S:'它到家的第一晚做了什么？',B:'你为什么决定现在领养？',R:'养狗以后，你是不是会更常去户外？',E:'你提到它时整个人都变得很开心。',D:'它多大、是什么性格？',R2:'所以这只小狗现在正式成为你的家人了？' },
  trip: { H:'我第一次独自旅行时，连登机口都找错了。',P:'一个人旅行最珍贵的是不用和别人协商。',M:'独自旅行像把日常生活按下重新启动。',S:'第一站准备去哪里？',B:'是什么让你想要一个人出发？',R:'你会提前计划，还是到了再决定？',E:'听起来你既期待自由，也有点不安。',D:'这次准备去多久？',R2:'所以你下个月要第一次独自出发？' }
};
const frameworkGroups = [{code:'HPM',name:'从自己出发',items:[['H','History / 经历'],['P','Philosophy / 观点'],['M','Metaphor / 联想']]},{code:'SBR',name:'从话题出发',items:[['S','Specific / 具体'],['B','Broad / 背景'],['R','Related / 相关']]},{code:'EDR',name:'从对方出发',items:[['E','Emotion / 情绪'],['D','Detail / 细节'],['R2','Restatement / 复述']]}];
function renderFrameworks(){const wrap=document.querySelector('#acronymGroups');wrap.replaceChildren(...frameworkGroups.map(group=>{const section=document.createElement('section');section.className='acronym-group';section.innerHTML=`<header><b>${group.code}</b><small>${group.name}</small></header>`;group.items.forEach(([key,label])=>{const button=document.createElement('button');button.type='button';button.innerHTML=`<b>${key.replace('2','')}</b><span>${label}</span>`;button.addEventListener('click',()=>{wrap.querySelectorAll('button').forEach(item=>item.classList.remove('selected'));button.classList.add('selected');const prompt=document.querySelector('#responsePrompt').value;document.querySelector('#responseFramework').textContent=`${group.code} · ${label}`;document.querySelector('#responseExample').textContent=`“${responseData[prompt][key]}”`;document.querySelector('#responseWhy').textContent=group.code==='HPM'?'你贡献自己的经历或判断，让对话不变成单方面采访。':group.code==='SBR'?'你继续开发眼前的话题，让对方更容易展开。':'你回应对方的状态与原话，让“被听见”本身推动对话。';});section.append(button)});return section;}));}
document.querySelector('#responsePrompt').addEventListener('change',()=>{document.querySelector('#responseFramework').textContent='选择一种回应框架';document.querySelector('#responseExample').textContent='九种方法不是九句标准答案，而是九个思考方向。';document.querySelector('#responseWhy').textContent='轮换使用，才能避免只谈自己或只盘问对方。';renderFrameworks();});renderFrameworks();

document.querySelectorAll('[data-balance]').forEach((button)=>button.addEventListener('click',()=>{const value=button.dataset.balance,needle=document.querySelector('#balanceNeedle'),advice=document.querySelector('#balanceAdvice');needle.style.transform=`rotate(${value==='inward'?-42:value==='outward'?42:0}deg)`;advice.textContent=value==='inward'?'如果你总在提问，补一段自己的经历或观点。连接需要双方都被看见。':value==='outward'?'如果你一直在讲自己，试着复述对方的一句话，再问一个具体细节。':'保持轮换：贡献一点自己，再把注意力交还给对方。';}));

const flowRounds=[{them:'“我最近开始学做面包。”',options:[['HPM','我第一次做面包时，烤出了一块砖。'],['SBR','你第一次做的是哪一种？'],['EDR','听起来你对这件事很投入。']]},{them:'“一开始只是想省钱，后来发现特别解压。”',options:[['HPM','做东西确实像给大脑按下暂停键。'],['SBR','你通常会在什么时候做？'],['EDR','所以你真正喜欢的是那个放松的过程。']]},{them:'“对，而且现在朋友都开始点单了。”',options:[['HPM','这已经从爱好变成小型创业了。'],['SBR','最受欢迎的是哪一种面包？'],['EDR','你说起朋友点单时特别有成就感。']]}];
let flowIndex=0,flowPoints=0,lastFlow='';const flowLog=document.querySelector('#flowLog'),flowOptions=document.querySelector('#flowOptions');
function renderFlow(){document.querySelector('#flowScore').textContent=String(flowPoints);if(flowIndex>=flowRounds.length){flowOptions.innerHTML='<div class="branch-result"><b>对话继续向前了。</b><p>最稳定的流动来自不同角度的轮换，而不是连续追问或连续讲自己。</p></div>';localStorage.setItem('smalltalk-chapter-4-practice','complete');return;}const round=flowRounds[flowIndex];const entry=document.createElement('div');entry.className='flow-entry';entry.innerHTML=`<small>对方</small>${round.them}`;flowLog.append(entry);flowOptions.replaceChildren(...round.options.map(([type,line])=>{const button=document.createElement('button');button.type='button';button.innerHTML=`<b>${type}</b> · “${line}”`;button.addEventListener('click',()=>{const mine=document.createElement('div');mine.className='flow-entry';mine.innerHTML=`<small>你 · ${type}</small>${line}`;flowLog.append(mine);flowPoints+=type===lastFlow?1:2;lastFlow=type;flowIndex+=1;renderFlow();});return button;}));}
function resetFlow(){flowIndex=0;flowPoints=0;lastFlow='';flowLog.replaceChildren();renderFlow();}document.querySelector('#resetFlow').addEventListener('click',resetFlow);resetFlow();

const completeFour=document.querySelector('#completeChapterFour');if(localStorage.getItem('smalltalk-chapter-4')==='complete'){completeFour.classList.add('done');completeFour.innerHTML='第四章已完成 <span>✓</span>';}completeFour.addEventListener('click',()=>{localStorage.setItem('smalltalk-chapter-4','complete');completeFour.classList.add('done');completeFour.innerHTML='第四章已完成 <span>✓</span>';});

// Phase 05: depth, listening, and better questions
const complimentData={jacket:['“你衣服真好看。”','“这件外套的颜色很大胆，你把它穿得很有自己的风格。”','看见对方的审美选择，而不是笼统评价外表。'],idea:['“你好聪明。”','“你刚才把那个很复杂的问题说得特别清楚，尤其是你换角度的那一步。”','指出具体的思考动作，让赞美可信、可感知。'],habit:['“你人真好。”','“每次有人没说上话，你都会把他带回话题里。这种体贴很少见。”','赞美可重复观察的行为，而不是给人贴上空泛标签。']};
document.querySelectorAll('[data-compliment]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-compliment]').forEach(item=>item.classList.remove('selected'));button.classList.add('selected');const [shallow,deep,why]=complimentData[button.dataset.compliment];document.querySelector('#shallowCompliment').textContent=shallow;document.querySelector('#deepCompliment').textContent=deep;document.querySelector('#complimentWhy').textContent=why;}));

let pauseTimer=null;document.querySelector('#pauseButton').addEventListener('click',()=>{if(pauseTimer)return;const button=document.querySelector('#pauseButton'),count=document.querySelector('#pauseCount'),response=document.querySelector('#pauseResponse');let tenths=20;button.classList.add('running');response.innerHTML='<small>先留在对方的话里……</small>';count.textContent='2.0';pauseTimer=setInterval(()=>{tenths-=1;count.textContent=(tenths/10).toFixed(1);if(tenths<=0){clearInterval(pauseTimer);pauseTimer=null;button.classList.remove('running');count.textContent='✓';response.innerHTML='<blockquote>“你明明选了想走的方向，却还是会怀疑自己。最常让你动摇的是什么？”</blockquote>';setTimeout(()=>{count.textContent='2.0';},1600);}},100);});

const questionStrategies=[['01','开放式','“现在这份工作里，什么最让你觉得自己在成长？”','从是否判断转向经历与感受，答案才有展开的空间。'],['02','追问前提','“什么经历让你开始把‘自由’看得比稳定更重要？”','不急着同意或反对，先理解一个判断从哪里来。'],['03','补全视角','“如果是一个不同意你的人，他最可能提出什么？”','邀请另一个角度，不把复杂经历压成非黑即白。'],['04','跟进问题','“你刚才说它让你更勇敢了。这种变化后来还出现在哪里？”','从对方刚刚说过的词出发，证明你在跟随而不是照着题库提问。'],['05','容纳沉默','“不急，你可以想一想。”','沉默不一定是无话可说，也可能是一个新想法正在形成。'],['06','促成洞见','“现在回头看，你觉得那段经历改变了你对什么的看法？”','不替对方下结论，而是邀请他产生自己的新理解。']];
const questionWrap=document.querySelector('#questionStrategies');questionStrategies.forEach(([number,name,question,note],index)=>{const button=document.createElement('button');button.type='button';button.className=index===0?'selected':'';button.innerHTML=`<b>${number}</b><span>${name}</span>`;button.addEventListener('click',()=>{questionWrap.querySelectorAll('button').forEach(item=>item.classList.remove('selected'));button.classList.add('selected');document.querySelector('#questionLevel').textContent=`${number} / ${name}`;document.querySelector('#deepQuestion').textContent=question;document.querySelector('#questionNote').textContent=note;});questionWrap.append(button);});

const thirdThings={news:['从“新闻”谈价值观','“你通常从哪里了解新闻？什么会让你觉得一个来源可信？”','一个外部话题，会自然透露他如何判断信息、相信什么。'],film:['从“电影”谈情感','“有没有哪个角色的选择，你明知道不对却还是能理解？”','评价虚构角色比直接自我剖析更安全，却会暴露对人性的真实理解。'],city:['从“城市”谈生活','“如果不考虑工作，你会选择什么样的城市生活？”','对空间的选择，常常折射一个人如何排列自由、关系、便利与安宁。'],food:['从“食物”谈记忆','“有哪种味道会让你立刻回到一个具体的时刻？”','日常的食物是通向家庭、地方和身份的低压力入口。']};document.querySelectorAll('[data-third]').forEach((button,index)=>{if(index===0)button.classList.add('selected');button.addEventListener('click',()=>{document.querySelectorAll('[data-third]').forEach(item=>item.classList.remove('selected'));button.classList.add('selected');const [topic,question,insight]=thirdThings[button.dataset.third];document.querySelector('#thirdTopic').textContent=topic;document.querySelector('#thirdQuestion').textContent=question;document.querySelector('#thirdInsight').textContent=insight;});});

const depthRounds=[{prompt:'对方：“我最近总是睡不好，可能是新项目的原因。”',options:[['我也是，我上周几乎没睡。',false],['新项目里最让你放不下的是哪一部分？',true],['你应该早点上床。',false]]},{prompt:'对方：“我决定暂时不回老家工作了。”',options:[['为什么？',false],['所以你现在更想留下来。是什么让你做了这个决定？',true],['留在大城市确实机会更多。',false]]},{prompt:'对方：“这次旅行和我想的完全不一样。”',options:[['哪一个瞬间最先让你意识到，这趟旅行已经偏离预想了？',true],['是好还是不好？',false],['旅行总是这样。',false]]}];let depthIndex=0,depthScore=0;const depthOptions=document.querySelector('#depthOptions');function renderDepth(){document.querySelector('#depthScore').textContent=String(depthScore);document.querySelector('#depthFeedback').textContent='选一句回应。';if(depthIndex>=depthRounds.length){document.querySelector('#depthPrompt').textContent='三轮结束：好回应会抓住对方刚才的词，再给他展开的空间。';depthOptions.replaceChildren();localStorage.setItem('smalltalk-chapter-5-practice','complete');return;}const round=depthRounds[depthIndex];document.querySelector('#depthPrompt').textContent=round.prompt;depthOptions.replaceChildren(...round.options.map(([line,correct])=>{const button=document.createElement('button');button.type='button';button.textContent=line;button.addEventListener('click',()=>{depthOptions.querySelectorAll('button').forEach(item=>item.disabled=true);button.classList.add(correct?'correct':'wrong');document.querySelector('#depthFeedback').textContent=correct?'对。它回应了对方的关键词，又留出叙述的空间。':'这句话把焦点拉回了自己、结论或简单事实。';if(correct)depthScore+=1;setTimeout(()=>{depthIndex+=1;renderDepth();},850);});return button;}));}document.querySelector('#resetDepth').addEventListener('click',()=>{depthIndex=0;depthScore=0;renderDepth();});renderDepth();

const completeFive=document.querySelector('#completeChapterFive');if(localStorage.getItem('smalltalk-chapter-5')==='complete'){completeFive.classList.add('done');completeFive.innerHTML='第五章已完成 <span>✓</span>';}completeFive.addEventListener('click',()=>{localStorage.setItem('smalltalk-chapter-5','complete');completeFive.classList.add('done');completeFive.innerHTML='第五章已完成 <span>✓</span>';});

// Phase 06: looking inwards and course finale
const resumeSixIds=['resumeDid','resumeLearned','resumeBuilding','resumeQuestion'];const savedResumeSix=JSON.parse(localStorage.getItem('smalltalk-resume-six')||'{}');resumeSixIds.forEach(id=>{document.querySelector(`#${id}`).value=savedResumeSix[id]||'';});document.querySelector('#saveResumeSix').addEventListener('click',()=>{const values={};resumeSixIds.forEach(id=>{values[id]=document.querySelector(`#${id}`).value.trim();});localStorage.setItem('smalltalk-resume-six',JSON.stringify(values));const filled=Object.values(values).filter(Boolean).length;document.querySelector('#resumeSixOutput').textContent=filled?`你已经准备了 ${filled} 个真实的对话入口。不必炫耀，只要在相关的时候诚实分享。`:'先写下一件你真正做过、学过或正在好奇的事。';});

const curiosityLabels={world:'世界新闻：追踪一件事的来龙去脉',science:'科学原理：弄懂一个日常现象',craft:'手艺技能：亲手完成一个小作品',history:'历史瞬间：读一段当事人的经历',art:'艺术作品：看完后说出你真正的感受',people:'人物经历：理解一次关键选择'};const curiositySelected=[];document.querySelectorAll('[data-curiosity]').forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.curiosity,index=curiositySelected.indexOf(key);if(index>=0){curiositySelected.splice(index,1);button.classList.remove('selected');}else if(curiositySelected.length<3){curiositySelected.push(key);button.classList.add('selected');}document.querySelector('#curiosityRecipe').replaceChildren(...(curiositySelected.length?curiositySelected.map(item=>{const li=document.createElement('li');li.textContent=curiosityLabels[item];return li;}):[Object.assign(document.createElement('li'),{textContent:'选择三种原料'})]));document.querySelector('#curiosityPrompt').textContent=curiositySelected.length===3?'配方已完成：每天十分钟，一周后你会多三条通向世界的路。':`还可以选择 ${3-curiositySelected.length} 种原料。`; }));

const opinionStages=[['01 / 只有结论','“这个规定太糟糕了。”','有立场，但没有为对话提供理由或空间。'],['02 / 加上理由','“我不喜欢这个规定，因为它把本来需要判断的情况变成了一刀切。”','理由让别人知道你如何思考，而不只是知道你在反对。'],['03 / 留下开口','“我担心它太一刀切，但可能漏掉了它要解决的问题。你觉得它最有价值的地方是什么？”','清楚表达自己，也承认信息有限，让不同观点能够进入。']];document.querySelector('#opinionRange').addEventListener('input',event=>{const [stage,line,note]=opinionStages[Number(event.target.value)];document.querySelector('#opinionStage').textContent=stage;document.querySelector('#opinionLine').textContent=line;document.querySelector('#opinionNote').textContent=note;});

const judgmentData={late:['他不尊重别人。','“我不知道他的时间发生了什么。这种迟到是什么时候开始的？”','保留边界，但不用有限的信息替一个人定性。'],job:['她不靠谱。','“频繁换工作背后，会不会有我不知道的目标、环境或不得不做的选择？”','把可见的履历与不可见的动机分开。'],quiet:['他对人没兴趣。','“他安静时是在观察、紧张，还是更喜欢有具体内容的话题？”','同一种行为可以有很多原因，好奇心比结论更接近真相。']};document.querySelectorAll('[data-judgment]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-judgment]').forEach(item=>item.classList.remove('selected'));button.classList.add('selected');const [verdict,question,note]=judgmentData[button.dataset.judgment];document.querySelector('#judgmentVerdict').textContent=verdict;document.querySelector('#judgmentQuestion').textContent=question;document.querySelector('#judgmentNote').textContent=note;}));

const finaleData={1:['01 / UGH, SMALL TALK','“别等自信出现，先用十秒钟关系把自己热起来。”'],2:['02 / INITIAL IMPRESSIONS','“把人当朋友一样说话，对方才有机会以朋友的方式回应。”'],3:['03 / BE CAPTIVATING','“一个动作、一种情绪、一句总结，就能把答案变成故事。”'],4:['04 / KEEP IT FLOWING','“对话不需要预设终点，但它需要不断移动。”'],5:['05 / GO DEEPER','“清空你的下一句，真正回应对方刚才说的话。”'],6:['06 / LOOKING INWARDS','“你向生活投入得越多，对话就越不需要刻意制造。”']};document.querySelectorAll('[data-final-chapter]').forEach((button,index)=>{if(index===0)button.classList.add('selected');button.addEventListener('click',()=>{document.querySelectorAll('[data-final-chapter]').forEach(item=>item.classList.remove('selected'));button.classList.add('selected');const [number,line]=finaleData[button.dataset.finalChapter];document.querySelector('#finaleNumber').textContent=number;document.querySelector('#finaleLine').textContent=line;});});

const completeSix=document.querySelector('#completeChapterSix');if(localStorage.getItem('smalltalk-chapter-6')==='complete'){completeSix.classList.add('done');completeSix.innerHTML='六章课程已完成 <span>✓</span>';}completeSix.addEventListener('click',()=>{localStorage.setItem('smalltalk-chapter-6','complete');completeSix.classList.add('done');completeSix.innerHTML='六章课程已完成 <span>✓</span>';});
