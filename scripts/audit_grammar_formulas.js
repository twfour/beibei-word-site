const fs = require('fs');
const path = require('path');

const file = path.resolve(__dirname, '../grammar-formulas/data/formulas.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const categories = [
  ['nouns', '名词、数量与所有格', 1, 13, '名词的数、数量表达、’s 所有格和 of 所有格'],
  ['articles', '冠词与限定词', 14, 32, '冠词、限定词及其固定用法'],
  ['pronouns', '代词与 it 句型', 33, 55, '人称、物主、反身、不定代词及 it 句型'],
  ['numerals', '数词与数量表达', 56, 68, '基数词、序数词、时间、年龄和倍数'],
  ['prepositions', '介词与介词短语', 69, 81, '时间、地点、方式及常用介词搭配'],
  ['conjunctions', '连词与并列结构', 82, 91, '并列连词、相关连词和连接结构'],
  ['adjectives', '形容词与比较', 92, 116, '形容词句型、比较级和最高级'],
  ['adverbs', '副词与程度表达', 117, 137, '副词比较、位置、顺序和程度'],
  ['verbs_modals', '动词与情态表达', 138, 156, '助动词、情态动词和动词搭配'],
  ['tense_aspect', '时态与体', 157, 203, '一般、进行、完成时及句式转换'],
  ['passive', '被动语态', 204, 227, '各时态的被动结构及主动表被动'],
  ['nonfinite', '非谓语动词', 228, 251, '不定式、动名词及其常用搭配'],
  ['sentence_types', '句子种类', 252, 271, '陈述句、疑问句、祈使句和感叹句'],
  ['sentence_patterns', '基本句型与并列句', 272, 279, '五种基本句型及并列句'],
  ['noun_clauses', '名词性从句', 280, 293, '主语、宾语、表语和同位语从句'],
  ['relative_clauses', '定语从句', 294, 303, '关系代词、关系副词及限制性差异'],
  ['adverbial_clauses', '状语从句', 304, 320, '时间、地点、条件、结果、让步、目的和方式'],
  ['subjunctive', '虚拟语气', 321, 337, '条件句、愿望、建议和特殊虚拟结构'],
  ['agreement', '主谓一致', 338, 359, '语法一致、意义一致和就近原则'],
  ['existential', 'There be 句型', 360, 369, '存在句、时态变化和非谓语形式'],
  ['emphasis_inversion', '强调与倒装', 370, 382, '强调句、部分倒装和完全倒装'],
  ['ellipsis', '省略与替代', 383, 390, '不定式省略、状语从句省略及 do 替代'],
  ['reported', '直接与间接引语', 391, 400, '引语转换中的人称、时态和语序'],
].map(([id, name, from, to, note]) => ({ id, name, range: `${String(from).padStart(3, '0')}—${String(to).padStart(3, '0')}`, from, to, note }));

const replacements = [
  [/\bal1\b/g, 'all'], [/\bdiffieulty\b/gi, 'difficulty'], [/\bShal\b/g, 'Shall'],
  [/\bshal\b/g, 'shall'], [/\bwil\b/g, 'will'], [/\bbesenior\b/g, 'be senior'],
  [/\brequiredoing\b/g, 'require doing'], [/\bSO on\b/g, 'go on'], [/\bgO on\b/g, 'go on'],
  [/\btil\b/g, 'till'], [/\baslong as\b/g, 'as long as'], [/\bnotonly\b/g, 'not only'],
  [/\btogetherwith\b/g, 'together with'], [/\btherest\b/g, 'the rest'], [/\binfront of\b/g, 'in front of'],
  [/\btheUnited States\b/g, 'the United States'], [/\bthenext\b/g, 'the next'],
  [/\btheother\b/g, 'the other'], [/\bthefields\b/g, 'the fields'], [/\bhavearrived\b/g, 'have arrived'],
  [/\bsotired\b/g, 'so tired'], [/\bshouldleave\b/g, 'should leave'], [/\baboutit\b/g, 'about it'],
  [/\bIwish\b/g, 'I wish'], [/\bsorude\b/g, 'so rude'], [/\bstartedsoon\b/g, 'started soon'],
  [/\bIhad\b/g, 'I had'], [/\bIyou\b/g, 'I you'], [/\bIf\b/g, 'If'],
  [/\bIf got\b/g, 'if I got'], [/\bWhetherthis\b/g, 'Whether this'], [/\blam not\b/g, 'I am not'],
  [/\bwere verytired\b/g, 'were very tired'], [/\bthirty three\b/g, 'thirty-three'],
  [/\bitis\b/g, 'it is'], [/\bhostessyesterday\b/g, 'hostess yesterday'],
  [/\btojoin\b/g, 'to join'], [/\bIpromised\b/g, 'I promised'], [/\bI’ d\b/g, 'I’d'],
  [/\bI’ mgoing\b/g, 'I’m going'], [/\banyparticular\b/g, 'any particular'],
  [/\bwhobroke\b/g, 'who broke'], [/\bdidwhen\b/g, 'did when'],
  [/\bwil1\b/g, 'will'], [/\b1ots\b/g, 'lots'], [/\bfootbal1\b/g, 'football'],
  [/\bbasketbal1\b/g, 'basketball'], [/\b1ive\b/g, 'live'], [/\b1eft\b/g, 'left'],
  [/\bwal1\b/g, 'wall'], [/\bnextSunday\b/g, 'next Sunday'], [/\bthathe\b/g, 'that he'],
  [/\btoAustralia\b/g, 'to Australia'], [/\btit\b/g, 't it'], [/\bonSundays\b/g, 'on Sundays'],
];

for (const item of data.items) {
  for (const field of ['formula', 'details']) {
    let text = item[field] || '';
    for (const [from, to] of replacements) text = text.replace(from, to);
    item[field] = text.replace(/\s+([,.;:?])/g, '$1').replace(/[ 	]{2,}/g, ' ').trim();
  }
  const cat = categories.find(c => item.number >= c.from && item.number <= c.to);
  item.category = cat.id;
}

const overrides = {
  '005': ["单数名词 + ’s：构成 ’s 所有格。", "the children’s toys\n孩子们的玩具\ntoday’s news\n今天的新闻"],
  '006': ["以 -s 结尾的复数名词 + ’：构成 ’s 所有格。", "My parents’ hometown is very beautiful.\n我父母的家乡很美。"],
  '007': ["A and B + ’s：表示两人或多人共同拥有。", "Professor Wang is Li Ming and Li Ling’s mother.\n王教授是李明和李玲共同的母亲。"],
  '008': ["A’s and B’s：表示两人或多人分别拥有。", "Tim’s and Peter’s fathers both teach in the same school.\n蒂姆的父亲和彼得的父亲都在同一所学校任教。"],
  '009': ["名词 + of + 名词：构成 of 所有格。", "of 所有格通常表示无生命事物之间的所属或部分关系，也可以用于人或其他有生命事物。\nThe windows of that house are broken.\n那座房子的窗户破了。"],
  '010': ["名词 + of + 名词性 ’s 所有格：构成双重所有格。", "I have read only four books of Dickens’s.\n我只读过狄更斯作品中的四本。\n双重所有格通常表示所属对象中的一个或一些。"],
  '014': ['a/an + 单数可数名词', 'A square has four sides.\n正方形有四条边。'],
  '015': ['the + 单数可数名词', 'The tiger is in danger of extinction.\n老虎正面临灭绝的危险。'],
  '016': ['零冠词 + 复数可数名词/不可数名词', 'Tigers are in danger of extinction.\n老虎正面临灭绝的危险。\nPlastic is hard to break down.\n塑料很难分解。'],
  '018': ['a/an + 专有名词', 'A Mr Smith called you this morning.\n今天上午有一位史密斯先生给你打过电话。\nThe story took place in an October in the 1980s.\n故事发生在20世纪80年代的某个十月。'],
  '020': ['a/an + 物质名词', 'I’d like a coffee, please.\n请给我一杯咖啡。\n物质名词表示“一份、一杯、一种”等可数概念时，可与 a/an 连用。'],
  '021': ['the + 名词', 'I visited a church in Jinan. The church was built in the early 1900s.\n我在济南参观了一座教堂。这座教堂建于20世纪初。'],
  '022': ['the + sun/earth/moon 等', 'The earth moves around the sun.\n地球绕太阳运行。\n行星名称通常不用冠词，如 Mars、Venus。'],
  '024': ['the + 特定类型的专有名称', 'The United States is a large country.\n美国是一个幅员辽阔的国家。\nWe sailed across the Pacific Ocean.\n我们横渡了太平洋。'],
  '025': ['the + 方位名词', 'The sun rises in the east.\n太阳从东方升起。\nTurn to the right.\n向右转。'],
  '027': ['play + the + 西洋乐器名词', 'I play the guitar in the school band.\n我在学校乐队里弹吉他。\n球类、棋类和一般运动名称前通常不用 the，如 play football、play chess。'],
  '028': ['动词 + sb. + 介词 + the + 身体部位', 'The father took his daughter by the hand.\n父亲牵着女儿的手。'],
  '032': ['all/both/double/half/twice + the + 名词', 'All the students in the class went out.\n班里所有学生都出去了。'],
  '033': ['you + he/she + I：多个单数人称并列时，通常按“第二人称、第三人称、第一人称”的顺序排列。', 'You, he and I have done our best.\n你、他和我都已经尽力了。'],
  '034': ['we + you + they：多个复数人称并列时，通常按“第一人称、第二人称、第三人称”的顺序排列。', 'We, you and they are all Chinese.\n我们、你们和他们都是中国人。'],
  '037': ['It is/was + 被强调部分 + that/who + 其他部分：用于强调主语、宾语或状语。', '被强调部分指人时可用 who 或 that，其他情况通常用 that。\nIt was not until I came here that I realized that this place was famous not only for its beauty but also for its weather.\n直到来到这里，我才意识到这个地方不仅以美景闻名，也以气候闻名。'],
  '044': ['It is (high) time for sb. to do sth.：到了某人该做某事的时候了。', 'Now it is time for me to study hard.\n现在是我该努力学习的时候了。'],
  '066': ['倍数 + 形容词/副词比较级 + than...：表示“比……大/多……倍”。', 'This room is twice larger than yours.\n这个房间比你的房间大两倍，即大小是你的房间的三倍。为避免歧义，表达总倍数时宜用“倍数 + as...as...”结构。'],
  '078': ['have difficulty/trouble (in) doing sth.：做某事有困难。', 'I have some trouble (in) working out this problem.\n解出这道题对我来说有些困难。'],
  '097': ['as + 形容词原级 + as...：表示“和……一样……”。', 'This table is as clean as that one.\n这张桌子和那张桌子一样干净。'],
  '109': ['be senior/junior/superior/inferior to...：表示“比……年长/年幼/优越/逊色”。', 'This photo is inferior to that one.\n这张照片不如那张照片。'],
  '145': ['Shall I/we do...? / Will you do...?：用于征求意见、提出建议或请求。', 'Shall we go for a walk after dinner?\n晚饭后我们去散步好吗？\nShall 通常用于第一人称 I/we；Will you...? 常用于向对方提出请求或询问意愿。'],
  '175': ['主语 + am/is/are to + 动词原形：表示按计划、约定、职责或要求将要做某事。', 'We are to see our English teacher next Sunday.\n我们按计划下星期天去看英语老师。'],
  '191': ['主语 + was/were not + 现在分词：过去进行时的否定句。', 'We weren’t holding a meeting between 8:00 and 9:00 last Sunday morning.\n上星期日上午8点至9点之间，我们没有在开会。'],
  '225': ['need/want/require + doing：动名词主动形式表示被动意义。', 'The flowers need watering. = The flowers need to be watered.\n这些花需要浇水。'],
  '234': ['in order (not) to do... / so as (not) to do...：不定式作目的状语。', 'In order not to be late, she cut across the fields.\n为了不迟到，她抄近路穿过田野。'],
  '235': ['so + 形容词/副词 + as to do... / too...to do... / 形容词或副词 + enough to do...：不定式作结果状语。', 'The box is too heavy to carry.\n这个箱子太重，搬不动。\nThe book is cheap enough to buy.\n这本书很便宜，值得购买。'],
  '250': ['go on to do：接着做另一件事。', 'He went on to speak of his war experiences.\n他接着谈起了自己的战争经历。'],
  '251': ['go on doing：继续做同一件事。', 'Go on doing the exercise after you have finished this part.\n完成这一部分后，继续做这项练习。'],
  '274': ['S + V + Oi + Od：主语 + 及物动词 + 间接宾语 + 直接宾语。', 'My parents bought me a nice Christmas present.\n我父母给我买了一件精美的圣诞礼物。'],
  '281': ['It（形式主语）+ 谓语 + 主语从句：用 it 后置真正的主语从句。', 'It is a pity that you missed such a good lecture.\n你错过了这么好的一场讲座，真可惜。\n引导词可以是 that、whether，也可以是 what、who、which、when、where、how 等。'],
  '286': ['主句 + whether/if 引导的宾语从句：表示“是否……”。', 'Did he tell you whether/if he would come the next day?\n他告诉你他第二天是否会来了吗？'],
  '290': ['Whether 引导的主语从句 + 主句：whether 表示“是否”。', 'Whether this is true or not, I am not sure.\n这是否属实，我不能确定。'],
  '291': ['主句 + whether 引导的宾语从句 + if 引导的条件状语从句。', 'He asked me whether I would move to New York if I got the job.\n他问我如果得到那份工作，是否会搬到纽约。'],
  '308': ['主句 + till/until 引导的时间状语从句：表示“直到……”。', 'I will stay here until you come back.\n我会一直待在这里，直到你回来。'],
  '314': ['主句 + if/unless/as long as 引导的条件状语从句。', 'Let’s go out for a walk unless you are too tired.\n如果你不是太累，我们出去散会儿步吧。'],
  '315': ['主句 + so/such...that + 结果状语从句：表示“如此……以至于……”。', 'He worked so hard that he got ill.\n他工作如此努力，结果病倒了。'],
  '320': ['as if/as though 引导方式状语从句；表示与事实相反时，从句常用虚拟语气。', 'She spoke as if she knew everything.\n她说起话来仿佛什么都知道。'],
  '321': ['If + 主语 + did/were..., 主语 + would/should/could/might do...：表示与现在事实相反。', '从句用一般过去时（be 通常用 were），主句用“would/should/could/might + 动词原形”。\nIf you were the manager, we would not be so tired.\n如果你是经理，我们就不会这么累了。'],
  '322': ['If + 主语 + had done..., 主语 + would/should/could/might have done...：表示与过去事实相反。', '从句用过去完成时，主句用“would/should/could/might have + 过去分词”。\nIf we had taken the other road, we might have arrived here in time for the meeting.\n如果我们走了另一条路，或许就能及时赶到会场。'],
  '323': ['If + 主语 + did/were to do/should do..., 主语 + would/should/could/might do...：表示与将来可能性较小的情况相反。', 'If it were fine tomorrow, I would go shopping.\n如果明天天气好，我就去购物。'],
  '324': ['If + 主语 + had done..., 主语 + would/should/could/might do...：过去条件影响现在的混合虚拟条件句。', 'If he had set out earlier, he would be home now.\n如果他早点出发，现在就已经到家了。'],
  '325': ['If + 主语 + did/were..., 主语 + would/should/could/might have done...：现在状态影响过去结果的混合虚拟条件句。', 'If I were more careful, I would not have made that mistake.\n如果我一向更细心，就不会犯那个错误了。'],
  '326': ['Should/Were/Had + 主语 + 其他成分, 主句...：省略 if 的虚拟条件句倒装。', '当虚拟条件句含 should、were 或 had 时，可省略 if 并将其置于主语之前。\nWere I you, I would go. (= If I were you, I would go.)\n如果我是你，我会去。'],
  '327': ['without/but for/otherwise 等 + 主句的虚拟语气：用介词短语或副词表达隐含条件。', 'Without the greenhouse effect, the earth would be about thirty-three degrees Celsius cooler than it is.\n如果没有温室效应，地球将比现在低约33摄氏度。'],
  '328': ['主句 + as if/as though + 主语 + did/had done...：表示与现在或过去事实相反。', '一般过去时表示与现在事实相反；过去完成时表示与过去事实相反。\nShe acted as if she had been the hostess yesterday.\n她昨天表现得好像自己是女主人。'],
  '329': ['主句 + so that/in order that + 主语 + can/could/may/might do...：引导目的状语从句。', 'He took a taxi to the station so that he would not miss the train.\n为了不错过火车，他乘出租车去车站。'],
  '330': ['主句 + lest + 主语 + (should) do...：表示“唯恐，以免”。', 'They spoke in whispers lest they (should) be heard.\n他们低声说话，以免被别人听见。'],
  '331': ['wish (that) + 主语 + did/had done/would do...：表达与现在、过去或将来愿望相反的情况。', '一般过去时表示对现在的愿望，过去完成时表示对过去的愿望，would do 表示对将来的愿望。\nI wish it were autumn in Beijing all year round.\n我希望北京全年都是秋天。'],
  '332': ['suggest/recommend/insist/order/demand 等 + that + 主语 + (should) do...：表示建议、要求或命令。', 'I suggest that we (should) set off at once.\n我建议我们立刻出发。\n注意：insist 表示“坚持要求”时使用该结构。'],
  '333': ['would rather + 主语 + did/had done...：表示宁愿某人现在、将来或过去做了某事。', '一般过去时表示现在或将来；过去完成时表示过去。\nI would rather you hadn’t told him.\n我宁愿你没有告诉他。'],
  '334': ['It is + 表示必要、重要、建议等的形容词/名词/过去分词 + that + 主语 + (should) do...。', '该结构并非适用于所有形容词、名词或过去分词。\nIt is essential that every member (should) be informed.\n通知每一位成员是必要的。'],
  '335': ['表示建议、命令、要求等的名词 + that + 主语 + (should) do...：用于表语从句或同位语从句。', 'My suggestion is that we (should) get started soon.\n我的建议是我们应该尽快出发。'],
  '336': ['It is (high/about) time that + 主语 + did/should do...：表示“早该做……了”。', 'It is high time that you went to school.\n你早该去上学了。'],
  '337': ['if only + 主语 + did/had done...：表示“要是……就好了”。', '一般过去时表示对现在或将来的愿望；过去完成时表示对过去的愿望。\nIf only I had another chance.\n要是我再有一次机会就好了。'],
  '383': ['would like/love/be glad/be happy to + 省略的不定式：保留 to，省略重复的动词内容。', '—Would you like to join me for a quick lunch before class?\n— I’d like to, but I promised Nancy to go out with her.\n——你愿意课前和我简单吃顿午饭吗？——我愿意，但我已经答应和南希出去。'],
  '384': ['if/when/while/unless/as + 分词：状语从句的主语与主句主语一致且含 be 时，可省略“主语 + be”。', 'The flowers his friend gave him will die unless watered every day.\n除非每天浇水，否则朋友送给他的花会枯死。'],
  '385': ['as...as possible / as...as sb. can：表示“尽可能……”。', 'Please come as soon as possible. = Please come as soon as you can.\n请尽早来。'],
  '386': ['if necessary/possible/any/ever：省略结构，表示“如果有必要/可能/有的话/曾经有的话”。', 'If possible, I’m going to visit some homes for the elderly in the city.\n如果可能，我打算去探访城里的几家养老院。'],
  '387': ['Why (not) do...?：用于提出建议，“为什么（不）……？”', 'Why not go and ask the teacher for help?\n为什么不去请老师帮忙呢？'],
  '388': ['主语 + do/does/did：用 do 的适当形式替代前面出现过的谓语。', 'John spoke German as fluently as Mary did when they studied in middle school.\n中学时，约翰的德语说得和玛丽一样流利。'],
  '389': ['主语 + do/does/did + so：so 指代前面提到的动作或情况。', 'The teacher asked him to hand in his composition at once, and he did so.\n老师让他立刻交作文，他照做了。'],
  '390': ['主语 + do/does/did + it/that：it 或 that 指代前面提到的动作或事情。', '—Do you know who broke the window?\n—I heard John did it.\n——你知道谁打破了窗户吗？——我听说是约翰。'],
};

for (const item of data.items) {
  if (overrides[item.label]) [item.formula, item.details] = overrides[item.label];
}

// The scan often joined the grammar pattern and its explanation into one line.
// Store them separately so typography never depends on a runtime text guess.
function separatePatternAndMeaning(text) {
  let formula = text.trim();
  let meaning = '';

  const colon = formula.search(/[：:]/);
  if (colon > 0) {
    const before = formula.slice(0, colon).trim();
    const after = formula.slice(colon + 1).trim();
    const beforeLooksLikePattern = /[+/.()…’']|\b(?:do|be|did|done|doing|that|if|as|to)\b/i.test(before);
    const beforeLooksLikeLabel = /(句式?|语态|从句|倒装|感叹句|祈使句)$/.test(before);
    if (beforeLooksLikeLabel && /[+/.()…?？]|\b(?:do|be|did|done|doing|that|if|as|to)\b/i.test(after)) {
      formula = after;
      meaning = before;
    } else if (beforeLooksLikePattern) {
      formula = before;
      meaning = after;
    } else if (after) {
      formula = after;
      meaning = before;
    }
  }

  if (!meaning) {
    const markers = [
      /\s+意为/, /意为/, /\s+表示(?!时间|地点|方式|工具|种类|数量|度量|种族|国籍)/,
      /\s+用于/, /\s+构成/, /\s+只修饰/, /\s+一般用于/, /\s+常用于/,
      /\s+这类/, /\s+表语说明/, /\s+助动词/, /\s+形容词修饰/,
      /\s+不定式作/, /\s+动名词作/, /\s+序数词前/, /\s+多个副词/,
      /\s+地点副词和时间副词/, /\s+方式副词短的/, /\s+如果动词有宾语/,
      /\s+肯定句/, /\s+否定句/, /\s+一般疑问句/, /\s+特殊疑问句/,
      /(?<=[.…）)])肯定句/, /(?<=[.…）)])否定句/, /(?<=[？?])一般疑问句/,
      /(?<=[？?])特殊疑问句/, /(?<=[.…])不定式作/, /(?<=[.…])动名词作/,
      /(?<=do\.\.)带 to 的不定式作/,
      /(?<=名词)用于/, /(?<=距离) for 多用于/, /(?<=形容词)，形容词修饰/,
      /(?<=名词…)\.形容词比较级用于/,
    ];
    let cut = -1;
    for (const marker of markers) {
      const match = formula.match(marker);
      if (match && (cut < 0 || match.index < cut)) cut = match.index;
    }
    if (cut > 0) {
      meaning = formula.slice(cut).trim();
      formula = formula.slice(0, cut).trim();
    }
  }

  return { formula: formula.replace(/[，,。；;]+$/, '').trim(), meaning: meaning.trim() };
}

for (const item of data.items) {
  const separated = separatePatternAndMeaning(item.formula);
  item.formula = separated.formula;
  item.meaning = separated.meaning || item.meaning || '';
  if (/^(?:There be(?: 的)?(?:肯定|否定|一般疑问|特殊疑问)句式|[^+]+(?:语态|从句|倒装))$/.test(item.formula) && /[+/.()…?？]/.test(item.meaning)) {
    [item.formula, item.meaning] = [item.meaning, item.formula];
  }
  if (/^意为/.test(item.formula) && /[+/.()…?？]/.test(item.meaning)) {
    [item.formula, item.meaning] = [item.meaning, item.formula];
  }
}

const separatedCorrections = {
  '008': ["A’s and B’s", '表示两人或多人分别拥有。'],
  '011': ['many / a great many / quite a few + 复数可数名词', '这些词或短语只修饰复数可数名词。'],
  '012': ['much / a good deal of / a large amount of + 不可数名词', '这些词或短语只修饰不可数名词。'],
  '013': ['a lot of / plenty of / quantities of + 复数可数名词或不可数名词', '这些短语既可修饰复数可数名词，也可修饰不可数名词。'],
  '014': ['a/an + 单数可数名词', '可用一个成员代表一类人或事物，也可表示泛指的单个事物。'],
  '015': ['the + 单数可数名词', '可用单数名词概括整个类别，常见于较正式的表达。'],
  '016': ['零冠词 + 复数可数名词/不可数名词', '用于泛指一类人、事物或物质。'],
  '017': ['a/an + 单数可数名词', '表示泛指、初次提到或“一、每”等意义。'],
  '018': ['a/an + 专有名词', '用于“某个叫……的人”、某位名人的作品或某个不确定的特定时间等特殊含义；不是专有名词的一般用法。'],
  '019': ['a/an + 抽象名词', '抽象名词具体化，表示具体的人、事物或某种情感体验。'],
  '020': ['a/an + 物质名词', '物质名词具体化，表示一种、一份或一次相关事物。'],
  '021': ['the + 名词', '表示上文已经提到、语境中可以确定或谈话双方都知道的人或事物。'],
  '022': ['the + sun/earth/moon 等', '用于在当前语境中独一无二的事物；普通行星名称通常不用 the。'],
  '024': ['the + 特定类型的专有名称', '用于复数国名或家族姓氏、含 Republic/Kingdom/States 等普通名词的国名、江河海洋与山脉、部分组织机构和报刊名称；多数人名、城市名及单数国家名不用 the。'],
  '025': ['the + 方位名词', '方位作名词或表示区域时常用 the，如 in the east、to the north；作副词时通常不用，如 go east。'],
  '027': ['play + the + 西洋乐器名词', '表示演奏西洋乐器时通常用 the；球类、棋类和一般运动名称前通常不用 the。'],
  '028': ['动词 + sb. + 介词 + the + 身体部位', '在“抓住、击打、牵引某人的某个身体部位”等结构中，常用“介词 + the + 身体部位”，而不是物主代词。'],
  '032': ['all/both/double/half/twice + the + 名词', 'all、both、double、half、twice 等前位限定词通常置于 the 之前。'],
  '054': ['such + be...', 'be 的单复数形式由其后的名词或代词决定。'],
  '055': ['none (+ of + 复数可数名词或不可数名词) / no one', 'none 可指人或物；no one 只指人。'],
  '068': ['the + 序数词 + 单数可数名词 / a/an + 序数词 + 单数可数名词', 'the 表示顺序；a/an 表示“又一、再一”。'],
  '071': ['after + 表示时间段的名词', '用于过去时，表示一段时间之后。'],
  '081': ['for + 时间段或距离', 'for 常置于时间段或距离之前。'],
  '092': ['复合不定代词 + 形容词', '形容词修饰复合不定代词时要后置。'],
  '093': ['名词 + 形容词短语', '形容词短语作定语时要后置。'],
  '094': ['名词 + 形容词 + and/or + 形容词', '两个意义相近或相反的形容词可用 and、or 等连接。'],
  '106': ['程度词 + 形容词比较级 + than...', '程度词用于说明比较级的程度。'],
  '114': ['形容词比较级 + than any other + 单数可数名词', '用比较级结构表达最高级意义。'],
  '115': ['否定词 + (a/an) + 形容词比较级 + 名词', '“否定词 + 比较级”可表达最高级意义。'],
  '130': ['地点副词 + 时间副词', '地点副词和时间副词同时出现时，通常地点在前、时间在后。'],
  '132': ['强调副词 + 其他副词', '强调动作的方式、状态或程度时，强调副词置于被强调副词之前。'],
  '134': ['主语 + 谓语 + 副词', '时间、地点、程度、方式或频度副词的位置取决于其功能。'],
  '138': ['主语 + 不及物动词（短语）', '不及物动词或短语后不直接接宾语。'],
  '139': ['be + 现在分词', '构成进行时，或构成系表结构。'],
  '140': ['be + 过去分词', '构成被动语态，或构成系表结构。'],
  '154': ['could (not) have done...', '表示对过去情况的推测，或表示与过去事实相反的结果。'],
  '155': ['should (not) have done...', '表示本应做而未做，或本不应做却做了。'],
  '176': ['主语 + am/is/are about to + 动词原形', '表示马上就要发生的事，通常不与具体将来时间状语连用。'],
  '177': ['主语 + 动词原形/第三人称单数形式', '一般现在时可表示按时刻表或安排发生的将来动作。'],
  '227': ['get + 过去分词', '构成 get 型被动，常表示突然、意外或状态变化。'],
  '232': ['主语 + 及物动词 + 宾语 + to do...', '带 to 的不定式作宾语补足语。'],
  '241': ['forget/remember to do...', '忘记或记得要做某事。'],
  '245': ['regret to do...', '很遗憾将要告知或做某事。'],
  '252': ['Be/动词原形 + 其他成分', '祈使句；主语通常是省略的第二人称 you。'],
  '268': ['I don’t think/suppose/expect/imagine/believe... + 宾语从句，肯定附加问句', '否定转移结构的反意疑问句通常与宾语从句保持一致。'],
  '276': ['简单句 + and/not only...but also... + 简单句', '表示并列或递进关系。'],
  '277': ['简单句 + or/either...or... + 简单句', '表示选择关系。'],
  '286': ['主句 + whether/if 引导的宾语从句', 'whether/if 表示“是否”。'],
  '302': ['先行词, + which/who/whom/whose/when/where + 定语从句', '构成非限制性定语从句。'],
  '308': ['主句 + till/until 引导的时间状语从句', '表示“直到……”。'],
  '312': ['疑问词-ever / no matter + 疑问词', '引导让步状语从句时，两种结构通常可以互换。'],
  '315': ['主句 + so/such...that + 结果状语从句', '表示“如此……以至于……”。'],
  '320': ['主句 + as if/as though + 方式状语从句', '表示与事实相反时，从句常用虚拟语气。'],
  '335': ['suggestion/advice/demand 等名词 + that + 主语 + (should) do...', '用于表示建议、命令或要求的名词后的表语从句或同位语从句。'],
  '397': ['“一随主”原则', '直接引语变间接引语时，第一人称代词通常随引述动词的主语变化。'],
  '398': ['“二随宾”原则', '直接引语变间接引语时，第二人称代词通常随引述动词的宾语变化。'],
  '399': ['“第三人称不更新”原则', '直接引语变间接引语时，第三人称代词通常不变。'],
};

for (const item of data.items) {
  if (separatedCorrections[item.label]) [item.formula, item.meaning] = separatedCorrections[item.label];
}

data.categories = categories;
data.source.note = '根据扫描版 PDF 以 macOS Vision 中英双语模式识别，并完成语法分类、句型和中文解释复核；原资料缺少编号023，并重复使用234、235、273三个编号。';
fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
