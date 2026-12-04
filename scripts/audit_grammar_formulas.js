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
  [/\bwhobroke\b/g, 'who broke'], [/\bdidwhen\b/g, 'did when'], [/\bwerepraised\b/g, 'were praised'],
  [/\bgoodfriends\b/g, 'good friends'], [/\bsubseribed\b/g, 'subscribed'],
  [/\ballother\b/g, 'all other'], [/\bfromthat\b/g, 'from that'],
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

Object.assign(separatedCorrections, {
  '030': ['that/as/so/too/how + 形容词 + a/an + 单数可数名词', '这类副词或限定词置于形容词之前，a/an 置于形容词之后；enough 不使用这一词序。'],
  '045': ['It is/has been + 时间段 + since + 一般过去时从句', '表示“自从……以来已经多长时间”。'],
  '046': ['It was + 时间段 + before + 一般过去时 / It will be + 时间段 + before + 一般现在时', '分别表示“过了多久才……”和“还要多久才……”。'],
  '053': ['(a) few/many + 复数可数名词；(a) little/much + 不可数名词', 'few、many 修饰复数可数名词；little、much 修饰不可数名词。'],
  '056': ['基数词 + dozen/hundred/thousand/million + 复数可数名词', '前有确切数词时，dozen、hundred、thousand、million 通常不用复数形式，也不接 of。'],
  '057': ['dozens/scores/hundreds/thousands/millions + of + 复数可数名词', '表示不确切的“数十、数百、数千、数百万……”。'],
  '058': ['分钟数 + past/after + 小时数', '表示“几点过几分”，通常用于半点以内；after 主要见于美式英语。'],
  '059': ['分钟数 + to + 下一小时数', '表示“差几分到几点”，通常用于半点以后。'],
  '061': ['a/an + 名词 + aged + 基数词 / a/an + 名词 + of + 基数词', '表示“一个……岁的……”。'],
  '063': ['in + the + 年份 + s', '表示某个年代，如 in the 1990s；标准写法通常不加撇号。'],
  '064': ['倍数 + as + 形容词/副词原级 + as...', '表示一方是另一方的若干倍。'],
  '065': ['倍数 + the + size/length/width/height + of...', '用名词结构表示大小、长度、宽度或高度的倍数。'],
  '066': ['倍数 + 形容词/副词比较级 + than...（慎用）', '这种倍数比较结构容易产生歧义；表达总倍数时优先使用“倍数 + as...as...”结构。'],
  '067': ['A + be + 比较级 + than B + by + 差额', 'by 后接两者的具体差额或百分比，不接表示总倍数的 twice。'],
  '095': ['名词 + 基数词 + 时间/度量单位 + 形容词', '年龄或度量短语作后置定语或补充说明，如 a man thirty years old。'],
  '096': ['限定词 + 观点 + 大小/形状 + 年龄 + 颜色 + 产地 + 材料 + 用途 + 名词', '多个形容词同时修饰名词时通常遵循这一大致次序，实际表达不必机械堆叠。'],
  '099': ['as + much + 不可数名词 + as... / as + many + 复数可数名词 + as...', '表示数量“和……一样多”。'],
  '100': ['as + 形容词 + a/an + 单数可数名词 + as...', '表示“一个和……一样……的事物”。'],
  '101': ['形容词比较级 (+ 名词) + than...', '表示一方比另一方更……。'],
  '102': ['not + 形容词比较级 + than...', '表示“不比……更……”；具体含义取决于语境。'],
  '103': ['no + 形容词比较级 + than...', '表示双方在某种较低程度上相同，如 no better than 表示“同样不好/不过是”。'],
  '107': ['the + 形容词比较级 + one / the + 比较级 + of the two', '表示“两者中较……的一个”。'],
  '110': ['the + 形容词最高级 (+ 名词) + 比较范围', '表示某一范围内“最……”。'],
  '111': ['one of the + 形容词最高级 + 复数名词 + 比较范围', '表示“最……的……之一”；最高级后面的可数名词用复数。'],
  '112': ['Which/Who + be + the + 形容词最高级, A, B or C?', '用于三者或三者以上的最高级选择。'],
  '113': ['Nothing/No one + be + 比较级 + than... / No other + 名词 + be + 比较级 + than...', '用“否定词 + 比较级”表达最高级意义。'],
  '116': ['a/an + most + 形容词 + 单数可数名词', 'most 前没有 the 时可表示“非常、很”，不表示比较范围内的最高级。'],
  '117': ['as + 副词原级 + as...', '表示动作在程度或方式上“和……一样……”。'],
  '125': ['(the) + 副词最高级 + 比较范围', '副词最高级前的 the 常可省略。'],
  '126': ['too + 形容词/副词 + to do...', '表示“太……而不能……”；to 后接动词原形。'],
  '127': ['形容词/副词 + enough + to do...', '表示“足够……而能做……”；enough 置于形容词或副词之后。'],
  '128': ['so + 主语 + be/助动词/情态动词', '表示“确实如此”；不要与“so + 助动词 + 主语”（……也一样）混淆。'],
  '143': ['will/shall + 动词原形；would/should + 动词原形', 'will 构成一般将来时；would 可构成过去将来时。shall、should 的用法受人称、语体和语义限制，不能简单视为完全对应。'],
  '147': ['would rather do...than do... / would do...rather than do...', '表示“宁愿做……而不愿做……”。'],
  '149': ["can’t help doing... / can’t help but do...", '表示“禁不住做……”或“不得不做……”，两种结构的含义和语体略有差异。'],
  '151': ['used to do... / would do...', '都可表示过去反复发生的动作；used to 还可表示过去的状态，would 通常不表示状态。'],
  '153': ['must have done...', '表示对过去情况的肯定推测，通常用于肯定句。'],
  '156': ['need not have done...', '表示某事实际上已经做了，但事后看来没有必要。'],
  '173': ['主语 + am/is/are + 现在分词', '现在进行时可表示已经安排好的近期将来动作。'],
  '174': ['主语 + am/is/are going to + 动词原形', '表示计划、打算或根据现有迹象作出的预测。'],
  '200': ['主语 + have/has been + 现在分词', '现在完成进行时的肯定句。'],
  '201': ['主语 + have/has not been + 现在分词', '现在完成进行时的否定句。'],
  '208': ['主语 + am/is/are + 过去分词 (+ by...)', '一般现在时的被动语态。'],
  '209': ['主语 + was/were + 过去分词 (+ by...)', '一般过去时的被动语态。'],
  '220': ['原宾语 + be + 过去分词 (+ by + 原主语)', '单宾语主动句变被动句：原宾语成为新主语。'],
  '221': ['原间接宾语 + be + 过去分词 + 原直接宾语 / 原直接宾语 + be + 过去分词 + to/for + 原间接宾语', '双宾语句通常有两种被动形式，介词用 to 还是 for 取决于原动词。'],
  '222': ['原宾语 + be + 过去分词 + 原宾语补足语', '宾补结构变被动后，原宾语补足语保留；使役动词 make 后被省略的 to 要恢复。'],
  '223': ['主语 + be + 短语动词的过去分词 (+ by...)', '短语动词变被动时通常不可漏掉其介词或副词。'],
  '226': ['主语 + be + 形容词 + to do...', '当主语是动词不定式的逻辑宾语时，不定式常用主动形式表达被动意义，如 The book is easy to read。'],
  '228': ['To do... + 谓语 / It + be + 表语 + to do...', '不定式作主语常表示具体或将来的动作；较长时常后置，由 it 作形式主语。'],
  '229': ['主语 + be + to do...', '不定式作表语，说明主语的内容、目标、职责或安排。'],
  '231': ['主语 + 动词 + 疑问词 + to do...', '“疑问词 + 不定式”可作动词的宾语。'],
  '234-B': ['感官动词/使役动词 + 宾语 + 不带 to 的不定式', '在主动语态中，see/hear/watch/let/make/have 等后可使用不带 to 的不定式；变为被动语态时 make 等通常恢复 to。'],
  '235-B': ['Doing... + 单数谓语', '动名词短语作主语通常表示一般或抽象行为，谓语一般用单数。'],
  '236': ['主语 + be + doing...', '动名词作表语，说明主语的内容；需根据语境区分进行时。'],
  '237': ['主语 + 动词/介词 + doing...', '动名词可作某些动词或介词的宾语。'],
  '238': ['stop doing...', '停止正在做的事情。'],
  '239': ['stop to do...', '停下原来的事情，转去做另一件事。'],
  '240': ['forget/remember doing...', '忘记/记得曾经做过某事。'],
  '242': ['mean doing...', '意味着做某事。'],
  '243': ['mean to do...', '打算做某事。'],
  '244': ['regret doing...', '后悔已经做过某事。'],
  '246': ['try doing...', '尝试用某种方法做某事，看看效果。'],
  '247': ['try to do...', '努力或设法做某事。'],
  '248': ['mean to do...', '打算做某事。'],
  '249': ['mean doing...', '意味着做某事。'],
  '252': ['动词原形 + 其他成分', '肯定祈使句；主语通常是省略的 you。be 动词也使用原形 Be。'],
  '265': ['祈使句, will/won’t you?', '祈使句的附加问句常用 will you；won’t you 可用于较客气的邀请。'],
  '267': ['主从复合句, 附加问句?', '附加问句通常与主句一致；但 I think/believe/suppose 等第一人称结构常与宾语从句一致。'],
  '282': ['主句 + (that) + 陈述性从句', 'that 引导陈述性内容从句并作动词的宾语；that 在许多情况下可以省略。'],
  '283': ['主语 + be + afraid/sorry/sure/glad 等形容词 + that 从句', 'that 从句是形容词的补足语；传统中学语法常将其归入“宾语从句”，严格说并不是动词的宾语。'],
  '284': ['主句 + who/whom/whose/which/what 引导的嵌入式疑问从句', '从句整体作宾语。who 通常指人并可作从句主语；whom 作宾语；whose 表所属；which 表示在限定范围中选择；what 询问事物或内容。which、what、whose 位于名词前时是疑问限定词，不能一概称为代词。'],
  '285': ['主句 + when/where/how/why 引导的嵌入式疑问从句', '从句整体作宾语；when、where、how、why 在从句中分别表达时间、地点、方式和原因，从句使用陈述语序。'],
  '286': ['主句 + whether/if 引导的嵌入式一般疑问从句', 'whether/if 表示“是否”。介词后、whether or not 结构中以及不定式前通常使用 whether，不使用 if。'],
  '287': ['介词 + whether 引导的从句', '介词后表示“是否”时使用 whether，通常不用 if。'],
  '288': ['动词 + whether or not 引导的从句', 'whether or not 表示“是否”；or not 紧跟引导词时不用 if or not。'],
  '289': ['discuss + whether 引导的从句', 'discuss 后可以直接接 whether 从句，不需要 about。'],
  '290': ['Whether + 从句 + 谓语', 'whether 引导主语从句，表示“是否……”。'],
  '293': ['抽象名词 + that/whether/who 等 + 同位语从句', '同位语从句说明 fact、idea、question、news 等抽象名词的具体内容。'],
  '300': ['先行词 reason + why 引导的定语从句', 'why 在定语从句中作原因状语，先行词通常是 reason；why 可替换为 for which。'],
  '354': ['class/family/group/team 等 + 单数或复数谓语', '强调整体时通常用单数谓语；强调成员时，英式英语常用复数谓语，美式英语更常把集合名词视为单数。'],
  '360': ['There + be + 主语...', '表示“某处有/存在……”，be 通常与其后最靠近的并列名词保持数的一致。'],
  '362': ['There + be/助动词/情态动词 + not + 主语...', 'there be 否定式可用 not any 等结构。'],
  '363': ['There + be + no + 主语...', 'no + 名词可替代 not any + 名词。'],
  '367': ['特殊疑问词 (+ 名词) + 助动词/情态动词 + there + be...?', '含助动词或情态动词的 there be 特殊疑问句。'],
  '369': ['There seems/appears to be + 主语...', '表示“似乎有……”。时态变化体现在 seems/seemed、appears/appeared。'],
  '370': ['It is/was + 被强调部分 + that/who + 其他部分', '强调人时可用 that；强调人的主语时也常用 who。其他情况通常用 that。'],
  '372': ['特殊疑问词 + is/was it that + 其他部分?', '强调句的特殊疑问句式。'],
  '373': ['否定或半否定词 + 助动词/be/情态动词 + 主语 + 其他部分', '否定或半否定成分置于句首时，主句通常使用部分倒装。'],
  '374': ['So + 形容词/副词 + 助动词/be + 主语 + that...', 'so...that 结构中的 so + 形容词/副词置于句首时，主句使用部分倒装。'],
  '378': ['Hardly/Scarcely had + 主语 + done...when... / No sooner had + 主语 + done...than...', '表示“一……就……”，前一分句使用过去完成时和部分倒装。'],
  '380': ['地点/方向副词或介词短语 + 不及物动词 + 名词主语', '地点或方向成分置于句首时可用完全倒装；主语为代词时通常不倒装。'],
  '391': ['引述动词 + (that) + 陈述语序从句', '直接引语为陈述句时，间接引语通常变为 (that) 引导的宾语从句。'],
  '392': ['ask/want to know + if/whether + 陈述语序从句', '直接引语为一般疑问句时，间接引语用 if/whether 引导并改为陈述语序。'],
  '393': ['ask + whether...or... + 陈述语序从句', '直接引语为选择疑问句时，用 whether...or... 引导间接引语。'],
  '394': ['ask + 原特殊疑问词 + 陈述语序从句', '直接引语为特殊疑问句时，保留原疑问词并改为陈述语序。'],
  '395': ['ask/tell/beg + 宾语 + (not) to do...', '祈使句变间接引语时常改为不定式；否定祈使句在 to do 前加 not。'],
  '396': ['引述动词 + what/how/that + 间接引语', '感叹句变间接引语时，可用 what/how 保留感叹结构，也可改写为 that 从句。'],
  '400': ['过去时引述动词 + 间接引语中的时态回移', '引述动词为过去时时，间接引语通常按语境回移时态；客观真理、仍然成立的事实或强调当前有效性时不一定回移。'],
});

const auditedDetails = {
  '045': 'It has been three months since they completed the project.\n他们完成这项工程已经三个月了。',
  '046': 'It was several minutes before we realized what was happening.\n过了几分钟，我们才明白发生了什么。\nIt will be two weeks before he returns.\n还要两周他才会回来。',
  '056': 'There were six hundred students in the school building.\n教学楼里有六百名学生。',
  '057': 'She bought dozens of books.\n她买了几十本书。',
  '058': 'five (minutes) past nine = 9:05\n九点过五分。',
  '059': 'five (minutes) to ten = 9:55\n差五分十点。',
  '061': 'an eighty-year-old man / a man aged eighty / a man of eighty\n一位八十岁的老人。',
  '062': 'My mother became a professor in her thirties.\n我母亲三十多岁时成为教授。',
  '063': 'This style was popular in the 1990s.\n这种风格在20世纪90年代很流行。',
  '064': 'The new stadium is three times as big as the present one.\n新体育场是现有体育场的三倍大。',
  '065': 'This street is twice the width of that one.\n这条街的宽度是那条街的两倍。',
  '066': 'This room is twice as large as yours.\n这个房间是你房间的两倍大。',
  '067': 'This line is longer than that one by ten centimetres.\n这条线比那条线长十厘米。\nThe new model is 20 percent cheaper than the old one.\n新型号比旧型号便宜20%。',
  '095': 'Yesterday, a Mr Brown, thirty years old, came to visit you.\n昨天，一位三十岁、名叫布朗的先生来拜访你。',
  '096': 'a beautiful small old Chinese wooden box\n一个漂亮的中式小旧木盒。',
  '099': 'I have as many books as Tom.\n我的书和汤姆的一样多。',
  '100': 'It is as difficult a problem as the last one.\n这个问题和上一个一样难。',
  '113': 'Nothing is more precious than time.\n没有什么比时间更宝贵。',
  '116': 'This is a most difficult question.\n这是一个非常难的问题。',
  '117': 'She runs as fast as her brother.\n她跑得和哥哥一样快。',
  '125': 'Of the three, Tom runs (the) fastest.\n三个人中，汤姆跑得最快。',
  '126': 'He got up too late to catch the first train.\n他起得太晚，没赶上首班车。',
  '127': 'The ice was thick enough to walk on.\n冰层足够厚，可以在上面行走。',
  '128': '—It was very cold yesterday.\n—So it was.\n——昨天很冷。——确实如此。',
  '143': 'We will help him finish the work.\n我们会帮助他完成这项工作。',
  '147': 'Sally would rather travel by train than fly.\n萨莉宁愿坐火车，也不愿乘飞机。',
  '149': 'I can’t help laughing when I see this picture.\n看到这张图片，我禁不住笑了。',
  '151': 'He used to live in a small village.\n他过去住在一个小村庄。\nWhen we were children, we would play outside for hours.\n小时候，我们常常在外面玩好几个小时。',
  '153': 'She knows the story very well. She must have read the book.\n她很熟悉这个故事，一定读过这本书。',
  '156': 'Mark needn’t have hurried; he arrived half an hour early.\n马克其实不必那么匆忙；他提前半小时到了。',
  '173': 'I am meeting my father at the station at five o’clock.\n我五点要去车站接父亲。',
  '174': 'I am going to attend an important meeting this afternoon.\n今天下午我打算参加一个重要会议。',
  '200': 'You have been studying hard this year.\n今年你一直在努力学习。',
  '201': 'He has not been watching TV all day.\n他并不是一整天都在看电视。',
  '208': 'A class meeting is held every Thursday.\n每周四召开班会。',
  '209': 'I was offered a better position at IBM.\nIBM给了我一个更好的职位。',
  '220': 'They are cleaning the house. → The house is being cleaned (by them).\n他们正在打扫房子。',
  '221': 'My aunt gave me an apple. → I was given an apple. / An apple was given to me.\n姑姑给了我一个苹果。',
  '222': 'He made the baby laugh. → The baby was made to laugh.\n他把婴儿逗笑了。',
  '223': 'We have sent for a doctor. → A doctor has been sent for.\n我们已经派人去请医生了。',
  '226': 'The book is easy to read.\n这本书很容易读。',
  '228': 'To help the poor is his duty. = It is his duty to help the poor.\n帮助穷人是他的职责。',
  '229': 'My goal is to become a writer.\n我的目标是成为作家。',
  '231': 'He can tell you where to get the book.\n他可以告诉你去哪里买到这本书。',
  '234-B': 'They heard him sing a song.\n他们听见他唱了一首歌。\nHe was made to apologize.\n他被迫道歉。',
  '235-B': 'Getting up early is a good habit.\n早起是个好习惯。\nIt is no use arguing with him.\n和他争论没有用。',
  '236': 'Seeing is believing.\n眼见为实。',
  '237': 'She enjoys reading. / He insisted on leaving.\n她喜欢阅读。/ 他坚持离开。',
  '238': 'They stopped providing free plastic bags.\n他们停止提供免费塑料袋。',
  '239': 'We stopped to have a rest.\n我们停下来休息。',
  '240': 'I remember locking the door.\n我记得锁过门。',
  '242': 'The new job will mean travelling a lot.\n这份新工作意味着要经常出差。',
  '243': 'I didn’t mean to upset you.\n我并不是有意让你难过。',
  '244': 'I regret not taking his advice.\n我后悔没有听他的建议。',
  '246': 'Try restarting the computer.\n试着重新启动电脑。',
  '247': 'He tried to stand up, but failed.\n他努力想站起来，但没有成功。',
  '248': 'I meant to call you yesterday.\n我昨天本来打算给你打电话。',
  '249': 'Doing that means wasting time.\n那样做意味着浪费时间。',
  '267': 'I don’t think he is right, is he?\n我认为他不对，是吗？',
  '282': 'I think (that) the meeting starts at nine.\n我认为会议九点开始。',
  '283': 'I am afraid that you cannot take photos here.\n恐怕这里不能拍照。',
  '284': 'I don’t know who broke the window.\n我不知道是谁打破了窗户。\nTell me whom you invited.\n告诉我你邀请了谁。\nI wonder whose bag this is and which train we should take.\n我想知道这是谁的包，以及我们该乘哪趟火车。',
  '285': 'No one knew why she was angry.\n没人知道她为什么生气。\nCan you tell me where he lives?\n你能告诉我他住在哪里吗？',
  '286': 'Did he tell you whether/if he would come the next day?\n他告诉你他第二天是否会来了吗？',
  '287': 'We talked about whether we should postpone the meeting.\n我们讨论了是否应该推迟会议。',
  '288': 'I don’t know whether or not they will help us.\n我不知道他们是否会帮助我们。',
  '289': 'We discussed whether we would hold a sports meeting the following week.\n我们讨论了下一周是否举行运动会。',
  '290': 'Whether this is true remains uncertain.\n这件事是否属实仍不确定。',
  '293': 'The question who should do the work requires consideration.\n谁该做这项工作，这个问题需要考虑。',
  '300': 'Tell me the reason why she was late.\n请告诉我她迟到的原因。',
  '354': 'The class is the best one in the grade.\n这个班是年级中最好的班。\nThe whole class are listening carefully. (BrE)\n全班同学都在认真听。',
  '360': 'There are four chairs and two tables in the room.\n房间里有四把椅子和两张桌子。',
  '362': 'There isn’t a telephone in the room. / There may not be enough time.\n房间里没有电话。/ 时间可能不够。',
  '363': 'There is no telephone in the room. = There isn’t any telephone in the room.\n房间里没有电话。',
  '367': 'What did there use to be here?\n这里过去有什么？',
  '369': 'There seems to be a lack of communication.\n似乎缺乏沟通。',
  '370': 'It was Jack who met Mary yesterday.\n昨天是杰克见到了玛丽。',
  '372': 'Why was it that he cried yesterday?\n他昨天究竟为什么哭？',
  '374': 'So fast does light travel that its speed is hard to imagine.\n光传播得如此之快，其速度难以想象。',
  '378': 'Hardly had he spoken when she began to laugh.\n他刚一开口，她就笑了。',
  '380': 'Up went the rocket. / Here it comes.\n火箭升空了。/ 它来了。',
  '391': 'He said, “I am tired.” → He said (that) he was tired.\n他说他累了。',
  '392': 'She asked, “Do you like it?” → She asked if/whether I liked it.\n她问我是否喜欢它。',
  '393': 'He asked, “Will you stay or leave?” → He asked whether I would stay or leave.\n他问我是留下还是离开。',
  '394': 'He asked, “Where do you live?” → He asked me where I lived.\n他问我住在哪里。',
  '395': 'The teacher said, “Be quiet.” → The teacher asked the students to be quiet.\n老师要求学生安静。',
  '396': 'She said, “What a lovely day!” → She said what a lovely day it was.\n她感叹天气真好。',
  '400': '“I never get up before 8 a.m. on Sundays,” he said. → He said that he never got up before 8 a.m. on Sundays.\n他说自己星期日从不在上午八点前起床。',
};

for (const item of data.items) {
  if (separatedCorrections[item.label]) [item.formula, item.meaning] = separatedCorrections[item.label];
  if (auditedDetails[item.label]) item.details = auditedDetails[item.label];
}

function removeOcrHardWraps(text) {
  let cleaned = text
    .replace(/己经/g, '已经')
    .replace(/[’']\nS\b/g, '’s')
    .replace(/([A-Za-z,;:])\n(?=[a-z])/g, '$1 ')
    .replace(/([.!?])(?=[\u3400-\u9fff])/g, '$1\n')
    .replace(/[ \t]+\n/g, '\n')
    .trim();
  // If the current physical line already contains Chinese, the next Chinese
  // line is an OCR wrap of the same paragraph regardless of whether the wrap
  // happens after a Han character, a number, an English token, or a bracket.
  const chineseHardWrap = /([^\n]*[\u3400-\u9fff][^\n]*)\n(?=[\u3400-\u9fff])/g;
  while (chineseHardWrap.test(cleaned)) {
    cleaned = cleaned.replace(chineseHardWrap, '$1');
    chineseHardWrap.lastIndex = 0;
  }
  const englishHardWrap = /^([^\n\u3400-\u9fff.!?]*[A-Za-z][^\n\u3400-\u9fff.!?]*)\n(?=[A-Za-z])/gm;
  while (englishHardWrap.test(cleaned)) {
    cleaned = cleaned.replace(englishHardWrap, '$1 ');
    englishHardWrap.lastIndex = 0;
  }
  return cleaned;
}

for (const item of data.items) {
  item.formula = removeOcrHardWraps(item.formula);
  item.meaning = removeOcrHardWraps(item.meaning);
  item.details = removeOcrHardWraps(item.details);
}

function splitBilingualExampleLines(text) {
  return text.split('\n').flatMap(line => {
    const firstChinese = line.search(/[\u3400-\u9fff]/);
    if (firstChinese <= 0) return [line];
    const english = line.slice(0, firstChinese).trim();
    const chinese = line.slice(firstChinese).trim();
    const words = english.match(/[A-Za-z]+(?:[’'][A-Za-z]+)?/g) || [];
    const looksLikeExample = /[.!?？:]\s*$/.test(english) ||
      (words.length >= 2 && !/[+=]/.test(english));
    return looksLikeExample ? [english, chinese] : [line];
  }).join('\n');
}

for (const item of data.items) item.details = splitBilingualExampleLines(item.details);

function moveLeadingExplanation(item) {
  const lines = item.details.split('\n').map(line => line.trim()).filter(Boolean);
  const firstExample = lines.findIndex(line => /^[^\u3400-\u9fff]*[A-Za-z]/.test(line));
  if (firstExample <= 0) return;

  const explanation = lines.slice(0, firstExample).join(' ').trim();
  if (!explanation) return;

  // A detailed reviewed meaning supersedes broken OCR continuation fragments.
  // Short labels such as “反意疑问句” are retained and expanded.
  if (!item.meaning) item.meaning = explanation;
  else if (item.meaning.length < 20 && !item.meaning.includes(explanation)) {
    item.meaning = `${item.meaning}；${explanation}`;
  }
  item.details = lines.slice(firstExample).join('\n');
}

for (const item of data.items) moveLeadingExplanation(item);

data.categories = categories;
data.source.note = '根据扫描版 PDF 以 macOS Vision 中英双语模式识别，并完成语法分类、句型和中文解释复核；原资料缺少编号023，并重复使用234、235、273三个编号。';
fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
