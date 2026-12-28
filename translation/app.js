const makeDailyExercise = (chinese, answer, core, meaning, words, note, source) => ({
  chinese, answer, core, meaning,
  vocabulary: words,
  keywords: `${chinese} · ${answer}`,
  frame: answer,
  note,
  analysis: note,
  syntaxDiagram: { label: "句子结构图", note, parts: [
    { type: "subject", mark: "S", label: "主语", tokens: [{ text: answer.split(' ').slice(0, 2).join(' '), kind: "noun" }] },
    { type: "verb", mark: "V", label: "谓语", tokens: [{ text: answer.split(' ').slice(2, 4).join(' '), kind: "verb" }] },
    { type: "object", mark: "O", label: "主要信息", tokens: [{ text: answer.split(' ').slice(4).join(' '), kind: "marker" }] }
  ] },
  grammarLinks: [{ label: "句子成分", href: "/grammar/chapter-09.html#five" }],
  source
});

const december11Exercises = [
  makeDailyExercise("美联储加息是为了保护人们的购买力。", "The Fed raised rates to protect people's buying power.", "to protect", "为了保护", [{word:"raise",ipa:"/reɪz/",meaning:"提高"},{word:"rate",ipa:"/reɪt/",meaning:"利率"},{word:"buying power",ipa:"/\u02c8ba\u026a\u026a\u014b \u02c8pa\u028a\u0259r/",meaning:"购买力"}], "to protect 是目的状语，说明加息的目的。", "The Federal Reserve continues to show welcome seriousness about restoring the purchasing power of the American people."),
  makeDailyExercise("持续的通胀会侵蚀稳健的货币体系。", "Persistent inflation undermines a sound monetary system.", "undermine", "削弱；损害", [{word:"persistent",ipa:"/pər\u02c8s\u026astənt/",meaning:"持续的"},{word:"inflation",ipa:"/\u026an\u02c8fle\u026a\u0283ən/",meaning:"通胀"},{word:"monetary",ipa:"/\u02c8m\u028cn\u026ater\u026a/",meaning:"货币的"}], "Persistent inflation 作主语，undermines 作谓语，后面接宾语。", "Persistent inflation undermines sound money, and with it the foundation of a free market economy."),
  makeDailyExercise("特朗普否认通胀的存在。", "Trump seems inclined to deny that inflation exists.", "deny that", "否认……", [{word:"inclined",ipa:"/\u026an\u02c8kla\u026and/",meaning:"倾向于"},{word:"deny",ipa:"/d\u026a\u02c8na\u026a/",meaning:"否认"},{word:"exist",ipa:"/\u026a\u0261\u02c8z\u026ast/",meaning:"存在"}], "seem inclined to do 表示似乎倾向于做某事；deny 后接 that 从句。", "President Donald Trump seems inclined to deny inflation exists."),
  makeDailyExercise("政客们也应该反思自己的政策。", "Politicians ought to look in the mirror.", "look in the mirror", "反思自己", [{word:"politician",ipa:"/\u02ccp\u0251\u02d0l\u0259\u02c8t\u026a\u0283\u0259n/",meaning:"政客"},{word:"ought to",ipa:"/\u0254\u02d0t tu\u02d0/",meaning:"应该"},{word:"mirror",ipa:"/\u02c8m\u026ar\u0259r/",meaning:"镜子"}], "ought to 后接动词原形；look in the mirror 是“反思自己”的比喻。", "Politicians also ought to look in the mirror."),
  makeDailyExercise("美联储必须关注劳动力市场的疲软迹象。", "The Fed must remain attentive to signs of weakness in the labor market.", "remain attentive to", "保持关注", [{word:"attentive",ipa:"/\u0259\u02c8tent\u026av/",meaning:"注\u610f的"},{word:"sign",ipa:"/sa\u026an/",meaning:"迹\u8c61"},{word:"weakness",ipa:"/\u02c8wi\u02d0kn\u0259s/",meaning:"疲\u8f6f"}], "must remain 后接形容词表示持续保持某种状态。", "The Fed must remain attentive to signs of weakness in the labor market."),
  makeDailyExercise("货币政策不应该在错误的时间加速经济波动。", "Monetary policy should not amplify economic swings at the wrong time.", "at the wrong time", "在错误的时间", [{word:"monetary",ipa:"/\u02c8m\u028cn\u026ater\u026a/",meaning:"货\u5e01\u7684"},{word:"amplify",ipa:"/\u02c8\u00e6mpl\u026afa\u026a/",meaning:"放\u5927"},{word:"swing",ipa:"/sw\u026a\u014b/",meaning:"波\u52a8"}], "should not 后接动词原形；at the wrong time 作时间状语。", "Designing monetary policy in pro-cyclical fashion would amplify economic swings.")
];

const december12Exercises = [
  makeDailyExercise("Anthropic上市后成为最有价值的人工智能公司之一。", "Anthropic became one of the most valuable AI companies after its IPO.", "one of the most", "最……之一", [{word:"valuable",ipa:"/\u02c8v\u00e6lju\u0259b\u0259l/",meaning:"有价值的"},{word:"IPO",ipa:"/\u02cca\u026a pi\u02d0 \u02c8o\u028a/",meaning:"首次公开发\u884c"},{word:"exchange",ipa:"/\u026ak\u02c8st\u0283e\u026and\u0292/",meaning:"交易所"}], "one of the most + 形容词复数表示“最……的之一”。", "The company was valued at about $1.5 trillion after its IPO."),
  makeDailyExercise("阿莫代伊既然预测AI的希望，也警告它的风险。", "Amodei both predicts AI's promise and warns about its risks.", "both ... and ...", "既……又……", [{word:"promise",ipa:"/\u02c8pr\u0251\u02d0m\u026as/",meaning:"希\u671b；潜\u529b"},{word:"warn",ipa:"/w\u0254\u02d0rn/",meaning:"警告"},{word:"risk",ipa:"/r\u026ask/",meaning:"风\u9669"}], "both A and B 连接两个并列谓语。", "Amodei embodies both the promise and the risks of the AI age."),
  makeDailyExercise("这家公司最初旨在安全地研究人工智能。", "The company was originally designed to study AI safely.", "be designed to", "旨在……", [{word:"originally",ipa:"/\u0259\u02c8r\u026ad\u0292\u0259n\u0259li/",meaning:"最初"},{word:"design",ipa:"/d\u026a\u02c8za\u026an/",meaning:"设\u8ba1"},{word:"safely",ipa:"/\u02c8se\u026afli/",meaning:"安全地"}], "be designed to do 表示被设计用来做某事。", "Anthropic was designed to develop AI in a safer way."),
  makeDailyExercise("Claude正在被许多大型公司使用。", "Claude is being used by many large companies.", "be being used", "正在被使用", [{word:"model",ipa:"/\u02c8m\u0251\u02d0d\u0259l/",meaning:"模型"},{word:"enterprise",ipa:"/\u02c8ent\u0259rpra\u026az/",meaning:"企业"},{word:"adopt",ipa:"/\u0259\u02c8d\u0251\u02d0pt/",meaning:"采\u7528"}], "is being used 是现在进行时的被动语态。", "Claude is now being adopted by major businesses."),
  makeDailyExercise("人工智能可能改变每个人，但收益未必平均分配。", "AI may change everyone, but its benefits may not be shared equally.", "may not", "可能不……", [{word:"benefit",ipa:"/\u02c8ben\u026af\u026at/",meaning:"收益"},{word:"share",ipa:"/\u0283er/",meaning:"分\u4eab"},{word:"equally",ipa:"/\u02c8i\u02d0kw\u0259li/",meaning:"平\u7b49地"}], "but 连接转折分句；may not be shared 是情态动词与被动语态。", "What is increasingly certain is that it will change us all."),
  makeDailyExercise("《时代》选择阿莫代伊，因为他能影响这项技术的发展。", "TIME chose Amodei because he can influence the development of this technology.", "influence the development of", "影响……的发展", [{word:"influence",ipa:"/\u02c8\u026anflu\u0259ns/",meaning:"影\u54cd"},{word:"development",ipa:"/d\u026a\u02c8vel\u0259pm\u0259nt/",meaning:"发\u5c55"},{word:"technology",ipa:"/tek\u02c8n\u0251\u02d0l\u0259d\u0292i/",meaning:"技\u672f"}], "because 引出原因状语从句；can 后接动词原形。", "TIME chose Amodei because his decisions can influence the future of AI.")
];

const december14Exercises = [
  makeDailyExercise("内塔尼亚胡利用以色列社会中的分裂来巩固权力。", "Netanyahu used divisions in Israeli society to strengthen his power.", "use ... to", "利用……来……", [{word:"division",ipa:"/d\u026a\u02c8v\u026a\u0292\u0259n/",meaning:"分裂"},{word:"society",ipa:"/s\u0259\u02c8sa\u026a\u0259ti/",meaning:"社会"},{word:"strengthen",ipa:"/\u02c8stre\u014b\u03b8\u0259n/",meaning:"巩固"}], "use A to do B 表示利用A做B。", "He used social divisions to gain and consolidate power."),
  makeDailyExercise("反对派因阿拉伯选民更积极地投票而获胜。", "The opposition won because Arab citizens voted in larger numbers.", "because", "因为", [{word:"opposition",ipa:"/\u02cc\u0251\u02d0p\u0259\u02c8z\u026a\u0283\u0259n/",meaning:"反对派"},{word:"citizen",ipa:"/\u02c8s\u026at\u026az\u0259n/",meaning:"公民"},{word:"number",ipa:"/\u02c8n\u028cmb\u0259r/",meaning:"数\u91cf"}], "because 引出原因状语从句，voted 用一般过去时。", "The opposition won because Arab citizens voted in larger numbers."),
  makeDailyExercise("他反对奥斯陆和平进程，因为他认为巴勒斯坦国会威胁以色列。", "He opposed the Oslo peace process because he thought a Palestinian state would threaten Israel.", "would threaten", "将威胁", [{word:"oppose",ipa:"/\u0259\u02c8po\u028az/",meaning:"反\u5bf9"},{word:"process",ipa:"/\u02c8pr\u0251\u02d0ses/",meaning:"进\u7a0b"},{word:"threaten",ipa:"/\u02c8\u03b8ret\u0259n/",meaning:"威\u80c1"}], "thought 后接宾语从句；would 表示从当时视角看来的将来。", "Mr Netanyahu claimed that the process would lead to a Palestinian state which would threaten Israel."),
  makeDailyExercise("内塔尼亚胡把宗教和民族身份变成政治武器。", "Netanyahu turned religious and ethnic identities into political weapons.", "turn ... into ...", "把……变成……", [{word:"religious",ipa:"/r\u026a\u02c8l\u026ad\u0292\u0259s/",meaning:"宗教的"},{word:"ethnic",ipa:"/\u02c8e\u03b8n\u026ak/",meaning:"民\u65cf的"},{word:"weapon",ipa:"/\u02c8wep\u0259n/",meaning:"武\u5668"}], "turn A into B 表示把A变成B。", "These divisions were turned into political weapons."),
  makeDailyExercise("以色列经济快速增长，但内塔尼亚胡不应把功劳全部归于自己。", "Israel's economy grew quickly, but Netanyahu should not take all the credit.", "take the credit", "将功劳归于自己", [{word:"economy",ipa:"/\u026a\u02c8k\u0251\u02d0n\u0259mi/",meaning:"经\u6d4e"},{word:"credit",ipa:"/\u02c8kred\u026at/",meaning:"功\u52b3"},{word:"technology",ipa:"/tek\u02c8n\u0251\u02d0l\u0259d\u0292i/",meaning:"科\u6280"}], "but 连接转折；take the credit 表示把功劳归于自己。", "He praised Israel's economic success and took much of the credit for it."),
  makeDailyExercise("现在判断内塔尼亚胡的政治生涯为时过早。", "It is premature to write Netanyahu's political obituary.", "It is premature to", "现在说……还太早", [{word:"premature",ipa:"/\u02ccpri\u02d0m\u0259\u02c8t\u0283\u028a\u0259r/",meaning:"过早的"},{word:"political",ipa:"/p\u0259\u02c8l\u026at\u026ak\u0259l/",meaning:"政\u6cbb\u7684"},{word:"obituary",ipa:"/o\u028a\u02c8b\u026at\u0283u\u0259ri/",meaning:"追\u60bc\u6587"}], "It is + 形容词 + to do 用it作形式主语，评价做某事。", "It is premature to write Mr Netanyahu's political obituary." )
];

const december15Exercises = [
  makeDailyExercise("婴儿潮一代主导美国政治已经三十多年。", "The baby-boomer generation has dominated American politics for more than thirty years.", "dominate", "主导", [{word:"generation",ipa:"/ˌdʒenəˈreɪʃən/",meaning:"世代"},{word:"dominate",ipa:"/ˈdɑːməneɪt/",meaning:"主导"},{word:"politics",ipa:"/ˈpɑːlətɪks/",meaning:"政治"}], "has dominated 是现在完成时，表示过去开始并持续到现在。", "The baby-boomer generation has dominated American politics for more than thirty years."),
  makeDailyExercise("千禧一代可能更有希望接掌权力。", "Millennials may now be more likely to take power.", "be likely to", "很可能……", [{word:"millennial",ipa:"/mɪˈleniəl/",meaning:"千禧一代的人"},{word:"likely",ipa:"/ˈlaɪkli/",meaning:"可能的"},{word:"power",ipa:"/ˈpaʊər/",meaning:"权力"}], "may 表示可能，be likely to 表示更有可能做某事。", "Millennials may now be more likely to take power."),
  makeDailyExercise("如果千禧一代在2028年获胜，X世代可能会被跳过。", "If a millennial wins in 2028, Generation X may be skipped.", "If ... may ...", "如果……可能……", [{word:"win",ipa:"/wɪn/",meaning:"获胜"},{word:"skip",ipa:"/skɪp/",meaning:"跳过"},{word:"transfer",ipa:"/trænsˈfɜːr/",meaning:"交接"}], "真实条件句用if加一般现在时，主句用may表示可能结果。", "If a millennial wins in 2028, Generation X may be skipped."),
  makeDailyExercise("婴儿潮一代有效地利用电视，而千禧一代学会了使用互联网。", "Boomers used television effectively, while millennials learned to use the internet.", "while", "而；同时", [{word:"effectively",ipa:"/ɪˈfektɪvli/",meaning:"有效地"},{word:"television",ipa:"/ˈtelɪvɪʒən/",meaning:"电视"},{word:"internet",ipa:"/ˈɪntərnet/",meaning:"互联网"}], "while 连接两个对比分句。", "Boomers used television effectively, while millennials learned to use the internet."),
  makeDailyExercise("现在判断未来会发生什么还为时过早。", "It is still too early to know what will happen.", "It is too early to", "现在还太早，无法……", [{word:"early",ipa:"/ˈɜːrli/",meaning:"早的"},{word:"know",ipa:"/noʊ/",meaning:"知道"},{word:"happen",ipa:"/ˈhæpən/",meaning:"发生"}], "It is + 形容词 + to do 中it是形式主语，what will happen是宾语从句。", "It is still too early to know what will happen."),
  makeDailyExercise("X世代的政治人物必须找到吸引注意力的方法。", "Generation X politicians must find a way to attract attention.", "find a way to", "找到……的方法", [{word:"politician",ipa:"/ˌpɑːləˈtɪʃən/",meaning:"政治人物"},{word:"attract",ipa:"/əˈtrækt/",meaning:"吸引"},{word:"attention",ipa:"/əˈtenʃən/",meaning:"注意力"}], "find a way to do 表示找到做某事的方法。", "Generation X politicians must find a way to attract attention.")
];

const december16Exercises = [
  makeDailyExercise("这场峰会看起来更像是一场以特朗普为中心的表演。", "The event looks more like a performance centred on Trump.", "look more like", "更像是……", [{word:"event",ipa:"/ɪˈvent/",meaning:"活动"},{word:"performance",ipa:"/pərˈfɔːrməns/",meaning:"表演"},{word:"centre",ipa:"/ˈsentər/",meaning:"以……为中心"}], "look more like 后接名词，比较活动的实际性质。", "The event looks more like a performance centred on Trump."),
  makeDailyExercise("全球领导人真正需要关注的议题可能会得到更少关注。", "Important global issues may receive less attention.", "receive less attention", "得到更少关注", [{word:"global",ipa:"/ˈɡloʊbəl/",meaning:"全球的"},{word:"issue",ipa:"/ˈɪʃuː/",meaning:"议题"},{word:"attention",ipa:"/əˈtenʃən/",meaning:"关注"}], "may receive 表示可能得到，less 修饰不可数名词attention。", "Important global issues may receive less attention."),
  makeDailyExercise("特朗普希望延长与中国达成的贸易休战。", "Trump wants to extend the trade truce with China.", "want to extend", "希望延长", [{word:"extend",ipa:"/ɪkˈstend/",meaning:"延长"},{word:"trade",ipa:"/treɪd/",meaning:"贸易"},{word:"truce",ipa:"/truːs/",meaning:"休战"}], "want to do 后接动词原形，with China修饰贸易休战。", "Trump wants to extend the trade truce with China."),
  makeDailyExercise("美国国会正在推动收紧对华芯片销售限制。", "Congress is trying to restrict chip sales to China.", "try to restrict", "试图限制", [{word:"Congress",ipa:"/ˈkɑːŋɡres/",meaning:"美国国会"},{word:"restrict",ipa:"/rɪˈstrɪkt/",meaning:"限制"},{word:"sales",ipa:"/seɪlz/",meaning:"销售"}], "is trying to do 是现在进行时，to China说明销售对象。", "Congress is trying to restrict chip sales to China."),
  makeDailyExercise("这场峰会在很大程度上只是礼仪性的。", "The summit is mostly ceremonial.", "be mostly ceremonial", "主要是礼仪性的", [{word:"summit",ipa:"/ˈsʌmɪt/",meaning:"峰会"},{word:"mostly",ipa:"/ˈmoʊstli/",meaning:"主要地"},{word:"ceremonial",ipa:"/ˌserəˈmoʊniəl/",meaning:"礼仪性的"}], "be + 副词 + 形容词构成系表结构。", "The summit is mostly ceremonial."),
  makeDailyExercise("英国明年接任G20领导权。", "Britain will take over the G20 leadership next year.", "take over", "接管；接任", [{word:"Britain",ipa:"/ˈbrɪtən/",meaning:"英国"},{word:"take over",ipa:"/teɪk ˈoʊvər/",meaning:"接任"},{word:"leadership",ipa:"/ˈliːdərʃɪp/",meaning:"领导权"}], "will take over 表示将来的接任，next year作时间状语。", "Britain will take over the G20 leadership next year.")
];

const december17Exercises = [
  makeDailyExercise("比亚迪希望在2030年成为全球最大的汽车制造商。", "BYD wants to become the world's largest carmaker by 2030.", "want to become", "希望成为", [{word:"carmaker",ipa:"/ˈkɑːrmeɪkər/",meaning:"汽车制造商"},{word:"largest",ipa:"/ˈlɑːrdʒɪst/",meaning:"最大的"},{word:"by",ipa:"/baɪ/",meaning:"不晚于"}], "want to do后接动词原形，by 2030表示截止时间。", "BYD wants to become the world's largest carmaker by 2030."),
  makeDailyExercise("比亚迪的销量仍远低于丰田。", "BYD's sales are still far below Toyota's.", "far below", "远低于", [{word:"sales",ipa:"/seɪlz/",meaning:"销量"},{word:"below",ipa:"/bɪˈloʊ/",meaning:"低于"},{word:"still",ipa:"/stɪl/",meaning:"仍然"}], "are below 是比较结构，Toyota's省略了sales。", "BYD's sales are still far below Toyota's."),
  makeDailyExercise("比亚迪正在扩大巴西、匈牙利和泰国的工厂。", "BYD is expanding factories in Brazil, Hungary and Thailand.", "expand factories", "扩大工厂", [{word:"expand",ipa:"/ɪkˈspænd/",meaning:"扩大"},{word:"factory",ipa:"/ˈfæktəri/",meaning:"工厂"},{word:"overseas",ipa:"/ˌoʊvərˈsiːz/",meaning:"海外的"}], "is expanding是现在进行时，列举三个地点作后置修饰。", "BYD is expanding factories in Brazil, Hungary and Thailand."),
  makeDailyExercise("美国市场可能会对中国汽车关闭。", "The American market may be closed to Chinese cars.", "be closed to", "对……关闭", [{word:"market",ipa:"/ˈmɑːrkɪt/",meaning:"市场"},{word:"closed",ipa:"/kloʊzd/",meaning:"关闭的"},{word:"Chinese",ipa:"/ˌtʃaɪˈniːz/",meaning:"中国的"}], "may be closed是情态动词加被动语态，to引出对象。", "The American market may be closed to Chinese cars."),
  makeDailyExercise("海外销售可能成为公司的主要增长来源。", "Overseas sales could become the company's main source of growth.", "become a source of", "成为……的来源", [{word:"overseas",ipa:"/ˌoʊvərˈsiːz/",meaning:"海外的"},{word:"source",ipa:"/sɔːrs/",meaning:"来源"},{word:"growth",ipa:"/ɡroʊθ/",meaning:"增长"}], "could表示可能，become后接名词补语。", "Overseas sales could become the company's main source of growth."),
  makeDailyExercise("即使比亚迪没有在2030年击败丰田，它也已经改变了汽车行业。", "Even if BYD does not beat Toyota by 2030, it has already changed the car industry.", "Even if", "即使……", [{word:"beat",ipa:"/biːt/",meaning:"击败"},{word:"industry",ipa:"/ˈɪndəstri/",meaning:"行业"},{word:"already",ipa:"/ɔːlˈredi/",meaning:"已经"}], "even if引导让步条件从句，主句用现在完成时强调已经产生的影响。", "Even if BYD does not beat Toyota by 2030, it has already changed the car industry.")
];

const december18Exercises = [
  makeDailyExercise("美国限制向中国出售英伟达最强大的芯片。", "The United States restricts sales of Nvidia's most powerful chips to China.", "restrict sales of", "限制销售……", [{word:"restrict",ipa:"/rɪˈstrɪkt/",meaning:"限制"},{word:"powerful",ipa:"/ˈpaʊərfəl/",meaning:"强大的"},{word:"chip",ipa:"/tʃɪp/",meaning:"芯片"}], "restrict sales of后接被限制销售的物品，to China说明对象。", "The United States restricts sales of Nvidia's most powerful chips to China."),
  makeDailyExercise("中国公司通过海外数据中心租用算力。", "Chinese companies rent computing power from data centres overseas.", "rent ... from ...", "从……租用……", [{word:"rent",ipa:"/rent/",meaning:"租用"},{word:"computing power",ipa:"/kəmˈpjuːtɪŋ ˈpaʊər/",meaning:"算力"},{word:"data centre",ipa:"/ˈdeɪtə ˌsentər/",meaning:"数据中心"}], "rent A from B表示从B租用A。", "Chinese companies rent computing power from data centres overseas."),
  makeDailyExercise("最大的瓶颈仍然是先进算力的供应。", "The biggest problem is still the supply of advanced computing power.", "the supply of", "……的供应", [{word:"bottleneck",ipa:"/ˈbɑːtlnek/",meaning:"瓶颈"},{word:"advanced",ipa:"/ədˈvænst/",meaning:"先进的"},{word:"supply",ipa:"/səˈplaɪ/",meaning:"供应"}], "the biggest problem is是主系表结构，of短语修饰supply。", "The biggest problem is still the supply of advanced computing power."),
  makeDailyExercise("公司正在尝试让许多较弱的芯片一起工作。", "Companies are trying to make many weaker chips work together.", "make ... work", "使……工作", [{word:"weaker",ipa:"/ˈwiːkər/",meaning:"较弱的"},{word:"work together",ipa:"/wɜːrk təˈɡeðər/",meaning:"一起工作"},{word:"efficiently",ipa:"/ɪˈfɪʃəntli/",meaning:"高效地"}], "make + 宾语 + 动词原形构成使役结构。", "Companies are trying to make many weaker chips work together."),
  makeDailyExercise("中国企业也依赖美国人工智能模型进行训练。", "Chinese companies also depend on American AI models for training.", "depend on", "依赖", [{word:"depend",ipa:"/dɪˈpend/",meaning:"依赖"},{word:"model",ipa:"/ˈmɑːdl/",meaning:"模型"},{word:"training",ipa:"/ˈtreɪnɪŋ/",meaning:"训练"}], "depend on后接依赖对象，for training说明用途。", "Chinese companies also depend on American AI models for training."),
  makeDailyExercise("压力最终可能推动中国建立更强大的本土人工智能系统。", "The pressure may eventually push China to build a stronger local AI system.", "push ... to do", "推动……做……", [{word:"eventually",ipa:"/ɪˈventʃuəli/",meaning:"最终"},{word:"push",ipa:"/pʊʃ/",meaning:"推动"},{word:"local",ipa:"/ˈloʊkəl/",meaning:"本土的"}], "push + 宾语 + to do表示推动某人或某物做某事。", "The pressure may eventually push China to build a stronger local AI system.")
];

const december19Exercises = [
  makeDailyExercise("《经济学人》每年评选年度国家。", "The Economist chooses a country of the year every December.", "choose ... of the year", "评选年度……", [{word:"choose",ipa:"/tʃuːz/",meaning:"选择"},{word:"country",ipa:"/ˈkʌntri/",meaning:"国家"},{word:"December",ipa:"/dɪˈsembər/",meaning:"十二月"}], "一般现在时描述每年重复发生的事实，every December作时间状语。", "The Economist chooses a country of the year every December."),
  makeDailyExercise("它奖励过去一年进步最大的国家。", "It rewards the country that has improved the most during the past year.", "the country that", "……的国家", [{word:"reward",ipa:"/rɪˈwɔːrd/",meaning:"奖励"},{word:"improve",ipa:"/ɪmˈpruːv/",meaning:"进步"},{word:"during",ipa:"/ˈdʊrɪŋ/",meaning:"在……期间"}], "that引导定语从句修饰country，has improved用现在完成时。", "It rewards the country that has improved the most during the past year."),
  makeDailyExercise("尼泊尔民众通过抗议赶走了旧的统治集团。", "Nepalis removed the old ruling group through protests.", "through protests", "通过抗议", [{word:"remove",ipa:"/rɪˈmuːv/",meaning:"赶走"},{word:"ruling",ipa:"/ˈruːlɪŋ/",meaning:"统治的"},{word:"protest",ipa:"/ˈproʊtest/",meaning:"抗议"}], "through + 名词表示实现动作的方式。", "Nepalis removed the old ruling group through protests."),
  makeDailyExercise("加拿大顶住了特朗普的羞辱并推动贸易多元化。", "Canada resisted Trump's insults and promoted trade diversification.", "resist ... and promote ...", "抵制……并推动……", [{word:"resist",ipa:"/rɪˈzɪst/",meaning:"抵制"},{word:"insult",ipa:"/ɪnˈsʌlt/",meaning:"侮辱"},{word:"diversification",ipa:"/daɪˌvɜːrsɪfɪˈkeɪʃən/",meaning:"多元化"}], "and连接同一主语的两个并列过去时谓语。", "Canada resisted Trump's insults and promoted trade diversification."),
  makeDailyExercise("今年的奖项授予了匈牙利，因为它罢免了欧尔班。", "This year's prize went to Hungary because it removed Viktor Orban.", "go to", "授予；归于", [{word:"prize",ipa:"/praɪz/",meaning:"奖项"},{word:"remove",ipa:"/rɪˈmuːv/",meaning:"罢免"},{word:"because",ipa:"/bɪˈkɔːz/",meaning:"因为"}], "go to表示奖项授予某人或某国，because引出原因。", "This year's prize went to Hungary because it removed Viktor Orban."),
  makeDailyExercise("新政府迅速采取行动打击腐败并恢复欧洲的支持。", "The new government acted quickly to fight corruption and restore European support.", "act to do", "采取行动做……", [{word:"government",ipa:"/ˈɡʌvərnmənt/",meaning:"政府"},{word:"corruption",ipa:"/kəˈrʌpʃən/",meaning:"腐败"},{word:"restore",ipa:"/rɪˈstɔːr/",meaning:"恢复"}], "to fight和restore并列，说明act quickly的目的。", "The new government acted quickly to fight corruption and restore European support.")
];

const december21Exercises = [
  makeDailyExercise("如果人工智能终结匮乏，人类将不再需要打卡上班。", "If artificial intelligence ends scarcity, humans will no longer need to punch a clock.", "no longer need to", "不再需要……", [{word:"scarcity",ipa:"/ˈskersəti/",meaning:"匮乏"},{word:"human",ipa:"/ˈhjuːmən/",meaning:"人类"},{word:"punch a clock",ipa:"/pʌntʃ ə klɑːk/",meaning:"打卡上班"}], "if 从句用一般现在时，主句用 will；need to 表示需要做某事。", "The article asks what people will do if AI creates abundance and removes the need to work."),
  makeDailyExercise("人工智能和机器人可能会给所有人带来丰富的财富。", "AI and robots may deliver fabulous abundance to everyone.", "deliver ... to", "把……带给……", [{word:"deliver",ipa:"/dɪˈlɪvər/",meaning:"带来；交付"},{word:"abundance",ipa:"/əˈbʌndəns/",meaning:"丰富；充足"},{word:"fabulous",ipa:"/ˈfæbjələs/",meaning:"极大的；惊人的"}], "may 表示可能，deliver A to B 表示把 A 带给 B。", "AI and robots may deliver fabulous abundance to everyone."),
  makeDailyExercise("即使人们很富有，他们也可能继续工作。", "Even if people are rich, they may continue to work.", "Even if", "即使……", [{word:"rich",ipa:"/rɪtʃ/",meaning:"富有的"},{word:"continue",ipa:"/kənˈtɪnjuː/",meaning:"继续"},{word:"work",ipa:"/wɜːrk/",meaning:"工作"}], "even if 引导让步条件从句，主句用 may 表示可能结果。", "Even if people are rich, they may continue to work."),
  makeDailyExercise("工作不仅带来收入，也带来目标感和成就感。", "Work provides not only income but also a sense of purpose and accomplishment.", "not only ... but also ...", "不仅……而且……", [{word:"provide",ipa:"/prəˈvaɪd/",meaning:"提供"},{word:"purpose",ipa:"/ˈpɜːrpəs/",meaning:"目标；意义"},{word:"accomplishment",ipa:"/əˈkɑːmplɪʃmənt/",meaning:"成就"}], "not only A but also B 连接两个并列宾语。", "Work provides not only income but also a sense of purpose and accomplishment."),
  makeDailyExercise("有些人会竞争稀缺的地位和资源。", "Some people will compete for scarce status and resources.", "compete for", "为……竞争", [{word:"compete",ipa:"/kəmˈpiːt/",meaning:"竞争"},{word:"scarce",ipa:"/skers/",meaning:"稀缺的"},{word:"resource",ipa:"/ˈriːsɔːrs/",meaning:"资源"}], "compete for 后接竞争的目标，scarce 修饰 status and resources。", "Some people will compete for scarce status and resources."),
  makeDailyExercise("真正的问题是人们如何在没有工作的世界里找到意义。", "The real question is how people will find meaning in a world without work.", "how ... will ...", "如何……", [{word:"meaning",ipa:"/ˈmiːnɪŋ/",meaning:"意义"},{word:"without",ipa:"/wɪˈðaʊt/",meaning:"没有"},{word:"real",ipa:"/riːl/",meaning:"真正的"}], "how 引导表语从句；without work 是介词短语作后置修饰。", "The real question is how people will find meaning in a world without work.")
];

const december22Exercises = [
  makeDailyExercise("人工智能似乎每天都在用新的能力给我们带来惊喜。", "AI seems to surprise us with a new ability every day.", "seem to do", "似乎做……", [{word:"seem",ipa:"/siːm/",meaning:"似乎"},{word:"ability",ipa:"/əˈbɪləti/",meaning:"能力"},{word:"surprise",ipa:"/sərˈpraɪz/",meaning:"使惊讶"}], "seem to do 表示似乎做某事，with 短语说明带来惊喜的方式。", "AI seems to surprise us with a new ability every day."),
  makeDailyExercise("人工智能可以从一堆碎纸中还原文件。", "AI can reconstruct documents from a pile of shredded paper.", "reconstruct ... from ...", "从……中还原……", [{word:"reconstruct",ipa:"/ˌriːkənˈstrʌkt/",meaning:"重建；还原"},{word:"document",ipa:"/ˈdɑːkjəmənt/",meaning:"文件"},{word:"shredded",ipa:"/ˈʃredɪd/",meaning:"被撕碎的"}], "can 后接动词原形，from 引出材料来源。", "AI can reconstruct documents from a pile of shredded paper."),
  makeDailyExercise("这个过程需要人类先把纸片摆在桌子上。", "The process requires a human to arrange the fragments on a table first.", "require sb to do", "要求某人做……", [{word:"require",ipa:"/rɪˈkwaɪər/",meaning:"需要；要求"},{word:"arrange",ipa:"/əˈreɪndʒ/",meaning:"排列"},{word:"fragment",ipa:"/ˈfræɡmənt/",meaning:"碎片"}], "require sb to do 是要求某人做某事的结构，first 作时间副词。", "The process requires a human to arrange the fragments on a table first."),
  makeDailyExercise("它能识别每张纸片应该放在哪里。", "It can identify where each scrap of paper belongs.", "identify where", "识别……在哪里；判断……归属", [{word:"identify",ipa:"/aɪˈdentɪfaɪ/",meaning:"识别"},{word:"scrap",ipa:"/skræp/",meaning:"小片；碎片"},{word:"belong",ipa:"/bɪˈlɔːŋ/",meaning:"属于；应放在"}], "where 引导 identify 的宾语从句，belongs 表示应当放置的位置。", "It can identify where each scrap of paper belongs."),
  makeDailyExercise("这项演示并不意味着所有碎纸机都已经过时。", "The demonstration does not mean that every shredder is obsolete.", "does not mean that", "并不意味着……", [{word:"demonstration",ipa:"/ˌdemənˈstreɪʃən/",meaning:"演示"},{word:"shredder",ipa:"/ˈʃredər/",meaning:"碎纸机"},{word:"obsolete",ipa:"/ˌɑːbsəˈliːt/",meaning:"过时的"}], "that 引导 mean 的宾语从句，does not mean 表示否定含义。", "The demonstration does not mean that every shredder is obsolete."),
  makeDailyExercise("人工智能甚至可能在摄像头看不见的情况下推断敏感信息。", "AI may infer sensitive information even when it is not visible to a camera.", "even when", "即使在……时", [{word:"infer",ipa:"/ɪnˈfɜːr/",meaning:"推断"},{word:"sensitive",ipa:"/ˈsensətɪv/",meaning:"敏感的"},{word:"visible",ipa:"/ˈvɪzəbəl/",meaning:"可见的"}], "even when 引导让步时间从句，it 指代信息或相关内容。", "AI may infer sensitive information even when it is not visible to a camera.")
];

const december23Exercises = [
  makeDailyExercise("特朗普的权力正在从第二任期总统身上流失。", "Power is draining away from the president in his second term.", "drain away from", "从……逐渐流失", [{word:"drain",ipa:"/dreɪn/",meaning:"逐渐减少"},{word:"president",ipa:"/ˈprezɪdənt/",meaning:"总统"},{word:"term",ipa:"/tɜːrm/",meaning:"任期"}], "现在进行时表示正在发生的变化，from 引出权力流失的对象。", "Power is draining away from the president in his second term."),
  makeDailyExercise("共和党人曾经认为反对特朗普等同于政治自杀。", "Republicans once thought that opposing Trump meant political suicide.", "think that", "认为……", [{word:"oppose",ipa:"/əˈpoʊz/",meaning:"反对"},{word:"mean",ipa:"/miːn/",meaning:"意味着"},{word:"suicide",ipa:"/ˈsuːɪsaɪd/",meaning:"自杀"}], "that 引导宾语从句，opposing Trump 是动名词短语作主语。", "Republicans once thought that opposing Trump meant political suicide."),
  makeDailyExercise("中期选举的惨败打破了特朗普身上的魔咒。", "The midterm defeat has broken Trump's spell.", "break one's spell", "打破某人的魔咒；使某人失去控制力", [{word:"midterm",ipa:"/ˈmɪdtɜːrm/",meaning:"中期选举"},{word:"defeat",ipa:"/dɪˈfiːt/",meaning:"惨败"},{word:"spell",ipa:"/spel/",meaning:"魔力；影响"}], "现在完成时强调选举结果对现在的影响，break one's spell 是固定表达。", "The midterm defeat has broken Trump's spell."),
  makeDailyExercise("国会将调查特朗普及其家人的商业交易。", "Congress will investigate the business dealings of Trump and his family.", "investigate the dealings of", "调查……的交易", [{word:"Congress",ipa:"/ˈkɑːŋɡres/",meaning:"美国国会"},{word:"investigate",ipa:"/ɪnˈvestɪɡeɪt/",meaning:"调查"},{word:"dealing",ipa:"/ˈdiːlɪŋ/",meaning:"交易；经营活动"}], "will investigate 表示将要调查，of 短语修饰 business dealings。", "Congress will investigate the business dealings of Trump and his family."),
  makeDailyExercise("参议院一致通过了收紧人工智能芯片出口管制的法案。", "The Senate unanimously passed a bill tightening controls on AI-chip exports.", "pass a bill", "通过法案", [{word:"Senate",ipa:"/ˈsenət/",meaning:"参议院"},{word:"unanimously",ipa:"/juːˈnænɪməsli/",meaning:"一致地"},{word:"export",ipa:"/ˈekspɔːrt/",meaning:"出口"}], "passed 是一般过去时，tightening 分词短语补充说明法案内容。", "The Senate unanimously passed a bill tightening controls on AI-chip exports."),
  makeDailyExercise("随着白宫压力增加，政府成员可能会互相攻击。", "As pressure on the White House mounts, members of the administration may turn on one another.", "turn on one another", "互相攻击", [{word:"mount",ipa:"/maʊnt/",meaning:"增加；加剧"},{word:"administration",ipa:"/ədˌmɪnɪˈstreɪʃən/",meaning:"政府；行政部门"},{word:"one another",ipa:"/wʌn əˈnʌðər/",meaning:"彼此"}], "as 引导时间或原因状语从句，may turn on 表示可能互相攻击。", "As pressure on the White House mounts, members of the administration may turn on one another.")
];

const december24Exercises = [
  makeDailyExercise("有史以来第一次，一枚火箭进入轨道后完整返回地球。", "For the first time ever, a rocket has gone to orbit and returned to Earth whole.", "for the first time ever", "有史以来第一次", [{word:"orbit",ipa:"/ˈɔːrbɪt/",meaning:"轨道"},{word:"return",ipa:"/rɪˈtɜːrn/",meaning:"返回"},{word:"whole",ipa:"/hoʊl/",meaning:"完整的"}], "现在完成时 has gone and returned 表示历史上刚刚实现的成就。", "For the first time ever, a rocket has gone to orbit and returned to Earth whole."),
  makeDailyExercise("星舰的上面级重新点燃发动机并落入发射塔的机械臂中。", "The Starship's upper stage relit its engines and fell into the launch tower's arms.", "relight ... and fall into", "重新点燃……并落入……", [{word:"upper stage",ipa:"/ˈʌpər steɪdʒ/",meaning:"上面级"},{word:"relight",ipa:"/ˌriːˈlaɪt/",meaning:"重新点燃"},{word:"launch tower",ipa:"/lɔːntʃ ˈtaʊər/",meaning:"发射塔"}], "and 连接同一主语的两个过去时谓语。", "The Starship's upper stage relit its engines and fell into the launch tower's arms."),
  makeDailyExercise("SpaceX以前分别完成过这两项任务，但从未在一次任务中同时完成。", "SpaceX had completed the two feats separately before, but never in one mission.", "separately before", "以前分别地", [{word:"feat",ipa:"/fiːt/",meaning:"壮举"},{word:"separately",ipa:"/ˈseprətli/",meaning:"分别地"},{word:"mission",ipa:"/ˈmɪʃən/",meaning:"任务"}], "had completed 表示过去某一时点以前已经完成，but 引出转折。", "SpaceX had completed the two feats separately before, but never in one mission."),
  makeDailyExercise("超级重型助推器在起飞后六分半钟被发射塔从半空中夹住。", "The Super Heavy booster was caught by the tower six and a half minutes after liftoff.", "be caught by", "被……抓住；捕获", [{word:"booster",ipa:"/ˈbuːstər/",meaning:"助推器"},{word:"catch",ipa:"/kætʃ/",meaning:"捕获"},{word:"liftoff",ipa:"/ˈlɪftɔːf/",meaning:"升空；发射"}], "was caught 是一般过去时的被动语态，after liftoff 表示时间。", "The Super Heavy booster was caught by the tower six and a half minutes after liftoff."),
  makeDailyExercise("回收火箭并不等于重复使用火箭。", "Catching a rocket is not the same as reusing one.", "not the same as", "不同于；不等同于", [{word:"catch",ipa:"/kætʃ/",meaning:"捕获"},{word:"reuse",ipa:"/ˌriːˈjuːz/",meaning:"重复使用"},{word:"same",ipa:"/seɪm/",meaning:"相同的"}], "动名词短语作主语，not the same as 表示两者并不等同。", "Catching a rocket is not the same as reusing one."),
  makeDailyExercise("隔热罩能否经受住炽热的再入过程，可能和捕获本身一样重要。", "How well the heat shield survives re-entry may be as critical as the catch itself.", "as ... as", "和……一样……", [{word:"heat shield",ipa:"/hiːt ʃiːld/",meaning:"隔热罩"},{word:"survive",ipa:"/sərˈvaɪv/",meaning:"经受住"},{word:"critical",ipa:"/ˈkrɪtɪkəl/",meaning:"关键的"}], "how well 引导主语从句，as critical as 表示同等重要。", "How well the heat shield survives re-entry may be as critical as the catch itself.")
];

const december25Exercises = [
  makeDailyExercise("许多商业帝国建立在可信品牌可以收取更高价格这一理念之上。", "Many business empires have been built on the idea that a trusted brand can charge higher prices.", "be built on the idea that", "建立在……理念之上", [{word:"empire",ipa:"/ˈempaɪər/",meaning:"帝国；商业集团"},{word:"trusted",ipa:"/ˈtrʌstɪd/",meaning:"值得信赖的"},{word:"charge",ipa:"/tʃɑːrdʒ/",meaning:"收取（价格）"}], "have been built 是现在完成时被动语态，that 引导 idea 的同位语从句。", "Many business empires have been built on the idea that a trusted brand can charge higher prices."),
  makeDailyExercise("中国企业正在挑战高品质必须高溢价这一观念。", "Chinese companies are challenging the notion that quality must come at a hefty premium.", "challenge the notion that", "挑战……的观念", [{word:"notion",ipa:"/ˈnoʊʃən/",meaning:"观念"},{word:"quality",ipa:"/ˈkwɑːləti/",meaning:"品质"},{word:"premium",ipa:"/ˈpriːmiəm/",meaning:"溢价"}], "that 引导 notion 的同位语从句，must come at 表示必须以某种代价获得。", "Chinese companies are challenging the notion that quality must come at a hefty premium."),
  makeDailyExercise("汽车制造商正在用简单的理念建立声誉：价格实惠但配置齐全。", "Carmakers are building their reputation on a simple idea: all the extras at affordable prices.", "build one's reputation on", "把声誉建立在……之上", [{word:"carmaker",ipa:"/ˈkɑːrmeɪkər/",meaning:"汽车制造商"},{word:"reputation",ipa:"/ˌrepjuˈteɪʃən/",meaning:"声誉"},{word:"affordable",ipa:"/əˈfɔːrdəbəl/",meaning:"价格可承受的"}], "are building 表示正在建立，冒号后解释 simple idea 的具体内容。", "Carmakers are building their reputation on a simple idea: all the extras at affordable prices."),
  makeDailyExercise("它们提供配置丰富的车型，价格低于根基深厚的品牌。", "They offer well-equipped models at prices that undercut established names.", "undercut established names", "以更低价格胜过老牌品牌", [{word:"well-equipped",ipa:"/ˌwel ɪˈkwɪpt/",meaning:"配置齐全的"},{word:"undercut",ipa:"/ˌʌndərˈkʌt/",meaning:"以更低价胜过"},{word:"established",ipa:"/ɪˈstæblɪʃt/",meaning:"知名的；成熟的"}], "that 引导定语从句修饰 prices，undercut 表示价格竞争。", "They offer well-equipped models at prices that undercut established names."),
  makeDailyExercise("价格与品质的结合也能打动其他行业的买家。", "That combination of price and quality resonates with buyers in other sectors.", "resonate with", "引起……共鸣；打动……", [{word:"combination",ipa:"/ˌkɑːmbɪˈneɪʃən/",meaning:"结合"},{word:"resonate",ipa:"/ˈrezəneɪt/",meaning:"引起共鸣"},{word:"sector",ipa:"/ˈsektər/",meaning:"行业"}], "that combination 作主语，resonate with 后接产生共鸣的对象。", "That combination of price and quality resonates with buyers in other sectors."),
  makeDailyExercise("中国品牌有潜力在几乎每个高端消费类别中创造全球竞争者。", "Brand China has the potential to produce global competitors in almost every premium consumer category.", "have the potential to", "有潜力做……", [{word:"potential",ipa:"/pəˈtenʃəl/",meaning:"潜力"},{word:"competitor",ipa:"/kəmˈpetɪtər/",meaning:"竞争者"},{word:"premium",ipa:"/ˈpriːmiəm/",meaning:"高端的"}], "have the potential to do 表示有潜力做某事，in 引出范围。", "Brand China has the potential to produce global competitors in almost every premium consumer category.")
];

const december26Exercises = [
  makeDailyExercise("尽管股市动荡，全球经济预计仍将增长超过3%。", "Despite stock-market jitters, global GDP is expected to grow by more than 3%.", "be expected to", "预计……", [{word:"despite",ipa:"/dɪˈspaɪt/",meaning:"尽管"},{word:"jitter",ipa:"/ˈdʒɪtər/",meaning:"紧张；剧烈波动"},{word:"GDP",ipa:"/ˌdʒiː diː ˈpiː/",meaning:"国内生产总值"}], "despite 后接名词短语，is expected to grow 是被动结构表示预计。", "Despite stock-market jitters, global GDP is expected to grow by more than 3%."),
  makeDailyExercise("人工智能投资热潮支撑了全球经济增长。", "The artificial-intelligence investment boom has supported global economic growth.", "support economic growth", "支撑经济增长", [{word:"investment",ipa:"/ɪnˈvestmənt/",meaning:"投资"},{word:"boom",ipa:"/buːm/",meaning:"繁荣；热潮"},{word:"support",ipa:"/səˈpɔːrt/",meaning:"支撑"}], "现在完成时 has supported 表示过去发生并对现在仍有影响。", "The artificial-intelligence investment boom has supported global economic growth."),
  makeDailyExercise("今年表现最佳的经济体是只有两百万人口的斯洛文尼亚。", "This year's best-performing economy is Slovenia, a country of just two million people.", "best-performing economy", "表现最佳的经济体", [{word:"best-performing",ipa:"/ˌbest pərˈfɔːrmɪŋ/",meaning:"表现最佳的"},{word:"Slovenia",ipa:"/sloʊˈviːniə/",meaning:"斯洛文尼亚"},{word:"population",ipa:"/ˌpɑːpjuˈleɪʃən/",meaning:"人口"}], "best-performing 是复合形容词，逗号后同位语补充说明 Slovenia。", "This year's best-performing economy is Slovenia, a country of just two million people."),
  makeDailyExercise("韩国受益于人工智能基础设施热潮。", "South Korea has benefited from the AI-infrastructure bonanza.", "benefit from", "从……中受益", [{word:"benefit",ipa:"/ˈbenəfɪt/",meaning:"受益"},{word:"infrastructure",ipa:"/ˈɪnfrəstrʌktʃər/",meaning:"基础设施"},{word:"bonanza",ipa:"/bəˈnænzə/",meaning:"意外的巨大收益"}], "has benefited from 是现在完成时，from 后接受益来源。", "South Korea has benefited from the AI-infrastructure bonanza."),
  makeDailyExercise("冰岛今年表现最差，GDP大幅下降，核心通胀接近7%。", "Iceland performed worst this year, with GDP tumbling and core inflation close to 7%.", "with + 名词 + 分词", "伴随……", [{word:"perform",ipa:"/pərˈfɔːrm/",meaning:"表现"},{word:"tumble",ipa:"/ˈtʌmbəl/",meaning:"大幅下降"},{word:"core inflation",ipa:"/kɔːr ɪnˈfleɪʃən/",meaning:"核心通胀"}], "with 复合结构补充说明 Iceland 表现最差时的伴随情况。", "Iceland performed worst this year, with GDP tumbling and core inflation close to 7%."),
  makeDailyExercise("在人工智能受到热议之际，波兰的经济增长表现最佳。", "For all the fuss about AI, Poland takes the cake for economic growth.", "for all the fuss about", "尽管围绕……有很多议论", [{word:"fuss",ipa:"/fʌs/",meaning:"大惊小怪；热议"},{word:"take the cake",ipa:"/teɪk ðə keɪk/",meaning:"最突出；夺冠"},{word:"economic growth",ipa:"/ˌiːkəˈnɑːmɪk ɡroʊθ/",meaning:"经济增长"}], "for all 表示尽管，take the cake 是‘最突出、夺冠’的习语。", "For all the fuss about AI, Poland takes the cake for economic growth.")
];

const december10Exercises = [
  {
    chinese: "特斯拉和SpaceX终止了合并谈判，因为它们无法就各自的价值达成一致。",
    answer: "Tesla and SpaceX ended their merger talks because they could not agree on how much each company was worth.",
    core: "agree on",
    meaning: "就……达成一致",
    vocabulary: [
      { word: "merger", ipa: "/ˈmɜːrdʒər/", meaning: "合并" },
      { word: "agree", ipa: "/əˈɡriː/", meaning: "同意；达成一致" },
      { word: "worth", ipa: "/wɜːrθ/", meaning: "值……钱的" }
    ],
    keywords: "特斯拉和SpaceX Tesla and SpaceX · 终止合并谈判 ended their merger talks · 因为 because · 无法达成一致 could not agree · 各自值多少 how much each company was worth",
    frame: "... ended ... because they could not agree on how much ... was worth.",
    note: "because 引出原因状语从句；how much 引出 agree on 的间接疑问从句。",
    analysis: "主句是 Tesla and SpaceX + ended + their merger talks。because 后是原因，其中 how much each company was worth 说明双方不能达成一致的具体内容。",
    syntaxDiagram: { label: "句子结构图", note: "主句 + because 原因从句，内嵌 how much 从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Tesla and SpaceX", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "ended", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "their merger talks", kind: "noun" }] }
    ], branches: [{ kind: "embedded", label: "because · 原因状语从句", relation: "解释谈判终止原因", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "they", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "could not agree on", kind: "verb" }] },
      { type: "object", mark: "O", label: "how much 从句", tokens: [{ text: "how much each company was worth", kind: "link" }] }
    ] }] },
    grammarLinks: [{ label: "状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "名词性从句", href: "/grammar/chapter-12.html#noun-clause" }],
    source: "Tesla and SpaceX ended merger discussions because they couldn’t come to terms. The only sticking point ... was how much each company was worth."
  },
  {
    chinese: "特斯拉和SpaceX的市盈率非常高，尽管它们已经成立了二十多年。",
    answer: "Tesla and SpaceX trade at very high multiples although they are more than twenty years old.",
    core: "although ...",
    meaning: "尽管……",
    vocabulary: [
      { word: "trade", ipa: "/treɪd/", meaning: "以某价格交易" },
      { word: "multiple", ipa: "/ˈmʌltɪpəl/", meaning: "估值倍数" },
      { word: "although", ipa: "/ɔːlˈðoʊ/", meaning: "尽管" }
    ],
    keywords: "特斯拉和SpaceX Tesla and SpaceX · 以很高的倍数交易 trade at very high multiples · 尽管 although · 成立二十多年 more than twenty years old",
    frame: "... trade at ... although they are ...",
    note: "although 引出让步状语从句，强调“企业已经成熟”与“估值仍极高”的反差。",
    analysis: "主句用 Tesla and SpaceX + trade + at very high multiples。although 从句中 they 指两家公司，are 是系动词。",
    syntaxDiagram: { label: "句子结构图", note: "主句 + although 让步状语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Tesla and SpaceX", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "trade", kind: "verb" }] },
      { type: "object", mark: "A", label: "估值水平", tokens: [{ text: "at very high multiples", kind: "marker" }] }
    ], branches: [{ kind: "embedded", label: "although · 让步状语从句", relation: "表示反差", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "they", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "are", kind: "verb" }] },
      { type: "object", mark: "C", label: "表语", tokens: [{ text: "more than twenty years old", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "让步状语从句", href: "/grammar/chapter-12.html#adverbial" }],
    source: "Tesla trades at about 250 times its estimated net income ... SpaceX trades closer to 300 times ... Tesla and SpaceX are huge companies a couple of decades old."
  },
  {
    chinese: "作者估计，特斯拉的四项主要业务合计约值5000亿美元。",
    answer: "The writer estimates that Tesla's four main businesses are worth about $500 billion together.",
    core: "be worth",
    meaning: "价值为……",
    vocabulary: [
      { word: "estimate", ipa: "/ˈestəmeɪt/", meaning: "估计" },
      { word: "business", ipa: "/ˈbɪznəs/", meaning: "业务" },
      { word: "billion", ipa: "/ˈbɪljən/", meaning: "十亿" }
    ],
    keywords: "作者 the writer · 估计 estimates · 特斯拉的四项主要业务 Tesla's four main businesses · 合计 together · 约值5000亿美元 are worth about $500 billion",
    frame: "The writer estimates that ... are worth ... together.",
    note: "that 引出 estimates 的宾语从句；be worth + 金额表示“价值为……”。",
    analysis: "主句只有 The writer + estimates。that 后的宾语从句是 businesses + are worth + $500 billion。",
    syntaxDiagram: { label: "句子结构图", note: "主句内嵌 that 宾语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The writer", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "estimates", kind: "verb" }] }
    ], branches: [{ kind: "embedded", label: "that · 宾语从句", relation: "说明估值结果", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "Tesla's four main businesses", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "are worth", kind: "verb" }] },
      { type: "object", mark: "C", label: "价值", tokens: [{ text: "about $500 billion together", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "宾语从句", href: "/grammar/chapter-12.html#noun-clause" }, { label: "主系表", href: "/grammar/chapter-09.html#five" }],
    source: "I calculate that Tesla’s four main businesses are together worth about a half trillion dollars."
  },
  {
    chinese: "市场给特斯拉和SpaceX各自约1万亿美元的马斯克溢价。",
    answer: "The market gives Tesla and SpaceX about $1 trillion each in Musk premium.",
    core: "give ... each",
    meaning: "给……各自……",
    vocabulary: [
      { word: "market", ipa: "/ˈmɑːrkɪt/", meaning: "市场" },
      { word: "trillion", ipa: "/ˈtrɪljən/", meaning: "万亿" },
      { word: "premium", ipa: "/ˈpriːmiəm/", meaning: "溢价" }
    ],
    keywords: "市场 the market · 给 gives · 特斯拉和SpaceX Tesla and SpaceX · 各自约1万亿美元 about $1 trillion each · 马斯克溢价 in Musk premium",
    frame: "The market gives ... about ... each in ...",
    note: "give 后先放间接宾语 Tesla and SpaceX，再放金额；each 表示两家各自获得同样的溢价。",
    analysis: "句子是简单的 SVOO：The market（S）+ gives（V）+ Tesla and SpaceX（间接 O）+ about $1 trillion（直接 O）。",
    syntaxDiagram: { label: "句子结构图", note: "SVOO + each 分配关系", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The market", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "gives", kind: "verb" }] },
      { type: "object", mark: "O₁", label: "间接宾语", tokens: [{ text: "Tesla and SpaceX", kind: "noun" }] },
      { type: "object", mark: "O₂", label: "直接宾语", tokens: [{ text: "about $1 trillion each in Musk premium", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "双宾语", href: "/grammar/chapter-09.html#double-object" }],
    source: "The market is awarding Tesla and SpaceX about a trillion dollars each in Musk premium."
  },
  {
    chinese: "如果两家公司合并，马斯克不会因此产生两倍的成功创意。",
    answer: "If the two companies combine, Musk will not produce twice as many successful ideas.",
    core: "twice as many",
    meaning: "两倍数量的……",
    vocabulary: [
      { word: "combine", ipa: "/kəmˈbaɪn/", meaning: "合并；结合" },
      { word: "produce", ipa: "/prəˈduːs/", meaning: "产生" },
      { word: "successful", ipa: "/səkˈsesfəl/", meaning: "成功的" }
    ],
    keywords: "如果 if · 两家公司 the two companies · 合并 combine · 马斯克 Musk · 不会产生 will not produce · 两倍的成功创意 twice as many successful ideas",
    frame: "If ... combine, ... will not produce twice as many ...",
    note: "真实条件句中，if 从句用一般现在时，主句用 will；twice as many 后接可数名词复数。",
    analysis: "if 从句先给出合并条件，主句用 Musk + will not produce + ideas 表达结果。",
    syntaxDiagram: { label: "句子结构图", note: "if 条件状语从句 + 主句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Musk", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "will not produce", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "twice as many successful ideas", kind: "noun" }] }
    ], branches: [{ kind: "embedded", label: "if · 条件状语从句", relation: "设定合并条件", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "the two companies", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "combine", kind: "verb" }] }
    ] }] },
    grammarLinks: [{ label: "条件状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "倍数表达", href: "/grammar/chapter-13.html#comparison" }],
    source: "Yet how does he double his successful ideas if the companies combine? It seems that he won’t."
  },
  {
    chinese: "投资者通常通过把伯克希尔的各项资产相加来评估它的价值。",
    answer: "Investors usually valued Berkshire Hathaway by adding up its different assets.",
    core: "by doing",
    meaning: "通过做……",
    vocabulary: [
      { word: "investor", ipa: "/ɪnˈvestər/", meaning: "投资者" },
      { word: "value", ipa: "/ˈvæljuː/", meaning: "评估……的价值" },
      { word: "asset", ipa: "/ˈæset/", meaning: "资产" }
    ],
    keywords: "投资者 investors · 通常 usually · 评估伯克希尔 valued Berkshire Hathaway · 通过 by · 把不同资产相加 adding up its different assets",
    frame: "Investors usually valued ... by adding up ...",
    note: "by + 动名词说明做事的方式；add up 表示“把……加起来”。",
    analysis: "主干是 Investors + valued + Berkshire Hathaway。by adding up... 作方式状语，回答“怎样评估”。",
    syntaxDiagram: { label: "句子结构图", note: "SVO + by doing 方式状语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Investors", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "usually valued", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "Berkshire Hathaway", kind: "noun" }] },
      { type: "object", mark: "A", label: "方式", tokens: [{ text: "by adding up its different assets", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "介词短语", href: "/grammar/chapter-06.html#phrase" }, { label: "动名词", href: "/grammar/chapter-14.html#gerund" }],
    source: "Investors usually valued his company by more or less adding up its parts: the cash, the shares in Apple, See’s Candies, GEICO and so on."
  }
];

const december9Exercises = [
  {
    chinese: "曼焦内在致法官的信中说自己不是英雄，但一些人仍在追捧他。",
    answer: "Mangione said in a letter to the judge that he was not a hero, but some people still praise him.",
    core: "say that",
    meaning: "说……",
    vocabulary: [
      { word: "judge", ipa: "/dʒʌdʒ/", meaning: "法官" },
      { word: "hero", ipa: "/ˈhɪroʊ/", meaning: "英雄" },
      { word: "praise", ipa: "/preɪz/", meaning: "赞扬；追捧" }
    ],
    keywords: "曼焦内 Mangione · 说 said · 在致法官的信中 in a letter to the judge · 自己不是英雄 that he was not a hero · 但 but · 一些人仍追捧他 some people still praise him",
    frame: "... said ... that ..., but ... still praise ...",
    note: "that 引出 said 的宾语从句；but 连接两个对比的分句。",
    analysis: "找谓语：said / was / praise。主句是 Mangione + said，that 从句表达他信中的话；but 再转向一些人的相反反应。",
    syntaxDiagram: { label: "句子结构图", note: "that 宾语从句 + but 转折并列", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Mangione", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "said", kind: "verb" }] },
      { type: "object", mark: "A", label: "地点", tokens: [{ text: "in a letter to the judge", kind: "marker" }] },
      { type: "object", mark: "O", label: "that 宾语从句", tokens: [{ text: "that he was not a hero", kind: "link" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "but · 转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "some people", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "still praise", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "him", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "宾语从句", href: "/grammar/chapter-12.html#noun-clause" }, { label: "并列与转折", href: "/grammar/chapter-13.html#logic" }],
    source: "“I am certainly not a hero,” Luigi Mangione wrote in a letter to a federal judge ... Tell that to the people still lionizing him."
  },
  {
    chinese: "超过4.2万名捐款者已向他的法律辩护基金捐出约150万美元。",
    answer: "More than 42,000 contributors have donated about $1.5 million to his legal defence fund.",
    core: "donate ... to ...",
    meaning: "向……捐赠……",
    vocabulary: [
      { word: "contributor", ipa: "/kənˈtrɪbjətər/", meaning: "捐款者" },
      { word: "donate", ipa: "/ˈdoʊneɪt/", meaning: "捐赠" },
      { word: "defence", ipa: "/dɪˈfens/", meaning: "辩护" }
    ],
    keywords: "超过4.2万名捐款者 more than 42,000 contributors · 已捐出 have donated · 约150万美元 about $1.5 million · 向他的法律辩护基金 to his legal defence fund",
    frame: "More than ... contributors have donated ... to ...",
    note: "have donated 用现在完成时，强调截至现在的累计结果；donate A to B 表示把A捐给B。",
    analysis: "只有一套 SVO 骨架：contributors + have donated + $1.5 million。to 介词短语说明捐款去向。",
    syntaxDiagram: { label: "句子结构图", note: "SVO + 捐赠去向", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "More than 42,000 contributors", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "have donated", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "about $1.5 million", kind: "noun" }] },
      { type: "object", mark: "A", label: "去向", tokens: [{ text: "to his legal defence fund", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "现在完成时", href: "/grammar/chapter-15.html#perfect" }, { label: "介词短语", href: "/grammar/chapter-06.html#phrase" }],
    source: "More than 42,000 contributors have given roughly $1.5 million to his legal defense fund."
  },
  {
    chinese: "曼焦内的名字屡次出现在模仿案件中，迫使企业在安保上花费更多。",
    answer: "Mangione's name has appeared in several copycat cases, forcing companies to spend more on security.",
    core: "force ... to ...",
    meaning: "迫使……做……",
    vocabulary: [
      { word: "copycat", ipa: "/ˈkɑːpikæt/", meaning: "模仿者；模仿的" },
      { word: "force", ipa: "/fɔːrs/", meaning: "迫使" },
      { word: "security", ipa: "/sɪˈkjʊrəti/", meaning: "安保；安全" }
    ],
    keywords: "曼焦内的名字 Mangione's name · 已出现 has appeared · 在多起模仿案件中 in several copycat cases · 迫使企业 forcing companies · 在安保上花费更多 to spend more on security",
    frame: "... has appeared in ..., forcing ... to spend ...",
    note: "forcing... 是现在分词结果状语；force sb to do 表示迫使某人做某事。",
    analysis: "主干是 Mangione's name + has appeared。逗号后 forcing 表示前面现象带来的结果，companies 是 forcing 的宾语。",
    syntaxDiagram: { label: "句子结构图", note: "主句 + 现在分词结果状语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Mangione's name", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "has appeared", kind: "verb" }] },
      { type: "object", mark: "A", label: "范围", tokens: [{ text: "in several copycat cases", kind: "marker" }] }
    ], branches: [{ kind: "embedded", label: "forcing · 结果状语", relation: "说明造成的影响", parts: [
      { type: "verb", mark: "V", label: "动作", tokens: [{ text: "forcing", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "companies", kind: "noun" }] },
      { type: "object", mark: "C", label: "宾补", tokens: [{ text: "to spend more on security", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "现在分词", href: "/grammar/chapter-14.html#participle" }, { label: "宾语补足语", href: "/grammar/chapter-09.html#object-complement" }],
    source: "Mangione’s name has cropped up repeatedly in other cases ... corporate boards have felt compelled to spend more on security."
  },
  {
    chinese: "曼焦内的律师请求判处25年监禁，而不是检方所要求的终身监禁。",
    answer: "Mangione's lawyers are asking for 25 years in prison rather than the life sentence prosecutors want.",
    core: "rather than",
    meaning: "而不是",
    vocabulary: [
      { word: "lawyer", ipa: "/ˈlɔːjər/", meaning: "律师" },
      { word: "prison", ipa: "/ˈprɪzn/", meaning: "监狱；监禁" },
      { word: "prosecutor", ipa: "/ˈprɑːsɪkjuːtər/", meaning: "检察官；检方" }
    ],
    keywords: "曼焦内的律师 Mangione's lawyers · 正在请求 are asking for · 25年监禁 25 years in prison · 而不是 rather than · 检方要求的终身监禁 the life sentence prosecutors want",
    frame: "... are asking for ... rather than ... prosecutors want.",
    note: "rather than 连接两个量刑选项；prosecutors want 是省略 that 的定语从句，修饰 sentence。",
    analysis: "主句是 lawyers + are asking for + 25 years。rather than 引出对比项；prosecutors want 说明终身监禁是谁的诉求。",
    syntaxDiagram: { label: "句子结构图", note: "SVO + rather than 对比 + 定语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Mangione's lawyers", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "are asking for", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "25 years in prison", kind: "noun" }] },
      { type: "object", mark: "A", label: "对比", tokens: [{ text: "rather than the life sentence", kind: "marker" }] }
    ], branches: [{ kind: "embedded", label: "省略 that · 定语从句", relation: "修饰 the life sentence", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "prosecutors", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "want", kind: "verb" }] }
    ] }] },
    grammarLinks: [{ label: "并列与对比", href: "/grammar/chapter-13.html#logic" }, { label: "定语从句", href: "/grammar/chapter-12.html#relative" }],
    source: "Mangione’s lawyers are asking for a 25-year prison sentence ... rather than life imprisonment, which is what prosecutors want."
  },
  {
    chinese: "法官必须考虑他能否改变，以及判决能否震慑其他人。",
    answer: "The judge must consider whether he can change and whether the sentence can deter others.",
    core: "consider whether",
    meaning: "考虑是否……",
    vocabulary: [
      { word: "consider", ipa: "/kənˈsɪdər/", meaning: "考虑" },
      { word: "sentence", ipa: "/ˈsentəns/", meaning: "判决；刑罚" },
      { word: "deter", ipa: "/dɪˈtɜːr/", meaning: "震慑；阻止" }
    ],
    keywords: "法官 the judge · 必须考虑 must consider · 他能否改变 whether he can change · 以及 and · 判决能否震慑其他人 whether the sentence can deter others",
    frame: "The judge must consider whether ... and whether ...",
    note: "and 连接两个并列的 whether 宾语从句，共同作 consider 的宾语。",
    analysis: "主干是 The judge + must consider。后面两个 whether 从句结构平行，分别对应改造可能和刑罚震慑。",
    syntaxDiagram: { label: "句子结构图", note: "主句 + 两个并列 whether 宾语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The judge", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "must consider", kind: "verb" }] }
    ], branches: [
      { kind: "embedded", label: "whether · 宾语从句 A", relation: "考虑改造可能", parts: [{ type: "subject", mark: "S", label: "主语", tokens: [{ text: "he", kind: "noun" }] }, { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "can change", kind: "verb" }] }] },
      { kind: "parallel", label: "whether · 宾语从句 B", relation: "and · 并列", parts: [{ type: "subject", mark: "S", label: "主语", tokens: [{ text: "the sentence", kind: "noun" }] }, { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "can deter", kind: "verb" }] }, { type: "object", mark: "O", label: "宾语", tokens: [{ text: "others", kind: "noun" }] }] }
    ] },
    grammarLinks: [{ label: "宾语从句", href: "/grammar/chapter-12.html#noun-clause" }, { label: "并列结构", href: "/grammar/chapter-13.html#parallel" }],
    source: "Mangione’s prospects for rehabilitation will be one consideration ... Federal law also obliges the judge to consider deterrence."
  },
  {
    chinese: "尽管手术消除了疼痛，他的腰部以下却仍然麻木。",
    answer: "Although the surgery removed the pain, it left him numb below the waist.",
    core: "leave ... + adjective",
    meaning: "使……处于某种状态",
    vocabulary: [
      { word: "surgery", ipa: "/ˈsɜːrdʒəri/", meaning: "手术" },
      { word: "remove", ipa: "/rɪˈmuːv/", meaning: "消除" },
      { word: "numb", ipa: "/nʌm/", meaning: "失去知觉的；麻木的" }
    ],
    keywords: "尽管 although · 手术 the surgery · 消除了疼痛 removed the pain · 它 it · 使他仍然麻木 left him numb · 腰部以下 below the waist",
    frame: "Although ... removed ..., it left ... numb ...",
    note: "although 引出让步状语从句；leave + 宾语 + 形容词表示使某人保持某种状态。",
    analysis: "两套骨架是 surgery + removed + pain 和 it + left + him + numb。although 让步从句强调“疼痛消失但麻木仍在”的反差。",
    syntaxDiagram: { label: "句子结构图", note: "although 让步从句 + SVOC 主句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "it", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "left", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "him", kind: "noun" }] },
      { type: "object", mark: "C", label: "宾补", tokens: [{ text: "numb below the waist", kind: "marker" }] }
    ], branches: [{ kind: "embedded", label: "although · 让步状语从句", relation: "先承认手术效果", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "the surgery", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "removed", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the pain", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "让步状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "宾语补足语", href: "/grammar/chapter-09.html#object-complement" }],
    source: "Even though the back surgery was successful in removing the pain, Mangione was left with numbness."
  }
];

const december8Exercises = [
  {
    chinese: "华人厨师梁杰才在纽约地铁遭到袭击九天后去世。",
    answer: "Chinese chef Jie Cai Liang died nine days after he was attacked on the New York subway.",
    core: "after ...",
    meaning: "在……之后",
    vocabulary: [
      { word: "chef", ipa: "/ʃef/", meaning: "厨师" },
      { word: "attack", ipa: "/əˈtæk/", meaning: "袭击" },
      { word: "subway", ipa: "/ˈsʌbweɪ/", meaning: "地铁" }
    ],
    keywords: "华人厨师 Chinese chef · 梁杰才 Jie Cai Liang · 去世 died · 九天后 nine days after · 遭到袭击 he was attacked · 纽约地铁 on the New York subway",
    frame: "... died nine days after he was attacked on ...",
    note: "after 引出时间状语从句；he was attacked 是一般过去时的被动语态。",
    analysis: "找谓语：died / was attacked，有两套骨架。主句是 Jie Cai Liang + died；after 把第二套骨架标成时间状语从句。",
    syntaxDiagram: { label: "句子结构图", note: "主句 + after 时间状语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Chinese chef Jie Cai Liang", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "died", kind: "verb" }] },
      { type: "object", mark: "A", label: "时间", tokens: [{ text: "nine days", kind: "marker" }] }
    ], branches: [{ kind: "embedded", label: "after · 时间状语从句", relation: "说明去世发生在何事之后", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "he", kind: "noun" }] },
      { type: "verb", mark: "V", label: "被动谓语", tokens: [{ text: "was attacked", kind: "verb" }] },
      { type: "object", mark: "A", label: "地点", tokens: [{ text: "on the New York subway", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "时间状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "被动语态", href: "/grammar/chapter-09.html#passive" }],
    source: "On Friday, Liang had been fighting for his life, paralyzed and in a coma for nine days after the attack."
  },
  {
    chinese: "这起杀害事件引发了愤怒，因为许多纽约人觉得地铁正变得更危险。",
    answer: "The killing caused anger because many New Yorkers feel that the subway is becoming more dangerous.",
    core: "cause anger",
    meaning: "引发愤怒",
    vocabulary: [
      { word: "killing", ipa: "/ˈkɪlɪŋ/", meaning: "杀害事件" },
      { word: "anger", ipa: "/ˈæŋɡər/", meaning: "愤怒" },
      { word: "dangerous", ipa: "/ˈdeɪndʒərəs/", meaning: "危险的" }
    ],
    keywords: "杀害事件 the killing · 引发愤怒 caused anger · 因为 because · 许多纽约人 many New Yorkers · 觉得 feel · 地铁正变得更危险 the subway is becoming more dangerous",
    frame: "... caused anger because ... feel that ... is becoming ...",
    note: "because 引出原因状语从句；feel 后面的 that 引出宾语从句。",
    analysis: "主句是 The killing + caused + anger。because 从句给出原因，其中又嵌入 that 宾语从句，说明纽约人的具体感受。",
    syntaxDiagram: { label: "句子结构图", note: "原因状语从句内嵌宾语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The killing", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "caused", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "anger", kind: "noun" }] }
    ], branches: [{ kind: "embedded", label: "because · 原因状语从句", relation: "解释为何引发愤怒", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "many New Yorkers", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "feel", kind: "verb" }] },
      { type: "object", mark: "O", label: "that 宾语从句", tokens: [{ text: "that the subway is becoming more dangerous", kind: "link" }] }
    ] }] },
    grammarLinks: [{ label: "状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "宾语从句", href: "/grammar/chapter-12.html#noun-clause" }],
    source: "The horrific details of the killing have unleashed an explosion of anger over the city’s failure to stop a surge in felony assaults."
  },
  {
    chinese: "今年在地铁因重大犯罪被捕的734人中，超过一半以前至少被捕过三次。",
    answer: "More than half of the 734 people arrested for major subway crimes this year had been arrested at least three times before.",
    core: "more than half of",
    meaning: "超过……的一半",
    vocabulary: [
      { word: "major", ipa: "/ˈmeɪdʒər/", meaning: "重大的" },
      { word: "crime", ipa: "/kraɪm/", meaning: "犯罪" },
      { word: "arrest", ipa: "/əˈrest/", meaning: "逮捕" }
    ],
    keywords: "734人 the 734 people · 因地铁重大犯罪被捕 arrested for major subway crimes · 今年 this year · 超过一半 more than half of · 以前 before · 至少三次 at least three times",
    frame: "More than half of ... arrested for ... had been arrested ... before.",
    note: "arrested for... 是过去分词短语，修饰 people；had been arrested 是过去完成时的被动语态。",
    analysis: "主干是 More than half ... + had been arrested。第一个 arrested 不是主句谓语，而是后置修饰 people；主句谓语是 had been arrested。",
    syntaxDiagram: { label: "句子结构图", note: "过去分词定语 + 过去完成时被动", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "More than half of the 734 people", kind: "noun" }] },
      { type: "object", mark: "M", label: "后置修饰", tokens: [{ text: "arrested for major subway crimes this year", kind: "marker" }] },
      { type: "verb", mark: "V", label: "被动谓语", tokens: [{ text: "had been arrested", kind: "verb" }] },
      { type: "object", mark: "A", label: "次数 + 时间", tokens: [{ text: "at least three times before", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "非谓语动词", href: "/grammar/chapter-14.html#participle" }, { label: "过去完成时", href: "/grammar/chapter-15.html#perfect" }],
    source: "More than half of the 734 people arrested in the city’s subway system so far this year for felony assault and other major crimes had been arrested at least three times before."
  },
  {
    chinese: "约5000名示威者带着美国国旗和写有“我们属于这里”的黄色口哨参加了抗议。",
    answer: "About 5,000 demonstrators joined the protest with American flags and yellow whistles that read “We Belong”.",
    core: "join the protest",
    meaning: "参加抗议",
    vocabulary: [
      { word: "demonstrator", ipa: "/ˈdemənstreɪtər/", meaning: "示威者" },
      { word: "protest", ipa: "/ˈproʊtest/", meaning: "抗议" },
      { word: "whistle", ipa: "/ˈwɪsəl/", meaning: "口哨" }
    ],
    keywords: "约5000名示威者 about 5,000 demonstrators · 参加抗议 joined the protest · 带着 with · 美国国旗 American flags · 黄色口哨 yellow whistles · 写有 that read “We Belong”",
    frame: "... joined the protest with ... that read ...",
    note: "with 表示携带；that read... 是定语从句，修饰 whistles。",
    analysis: "主句是 demonstrators + joined + the protest。with 后列出携带的物品；that 代替 whistles 在定语从句中作主语。",
    syntaxDiagram: { label: "句子结构图", note: "SVO + that 定语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "About 5,000 demonstrators", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "joined", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the protest", kind: "noun" }] },
      { type: "object", mark: "A", label: "伴随", tokens: [{ text: "with American flags and yellow whistles", kind: "marker" }] }
    ], branches: [{ kind: "embedded", label: "that · 定语从句", relation: "修饰 yellow whistles", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "that", kind: "link" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "read", kind: "verb" }] },
      { type: "object", mark: "O", label: "文字内容", tokens: [{ text: "“We Belong”", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "定语从句", href: "/grammar/chapter-12.html#relative" }, { label: "介词短语", href: "/grammar/chapter-06.html#phrase" }],
    source: "Equipped with American flags and deafening yellow whistles that read “We Belong,” they came out in force during the protest."
  },
  {
    chinese: "文章认为，虽然孩子可以改变，但极其残酷的犯罪需要更深入的干预。",
    answer: "The article argues that although children can change, extremely cruel crimes require stronger intervention.",
    core: "although ...",
    meaning: "虽然……",
    vocabulary: [
      { word: "argue", ipa: "/ˈɑːrɡjuː/", meaning: "主张；认为" },
      { word: "cruel", ipa: "/ˈkruːəl/", meaning: "残酷的" },
      { word: "intervention", ipa: "/ˌɪntərˈvenʃn/", meaning: "干预" }
    ],
    keywords: "文章 the article · 认为 argues that · 虽然 although · 孩子可以改变 children can change · 极其残酷的犯罪 extremely cruel crimes · 需要更深入的干预 require stronger intervention",
    frame: "The article argues that although ..., ... require ...",
    note: "argue 后接 that 宾语从句；although 在宾语从句内引出让步状语从句。",
    analysis: "主句是 The article + argues。that 引出认为的内容；其中 although 先承认孩子能改变，再给出作者的主要判断。",
    syntaxDiagram: { label: "句子结构图", note: "that 宾语从句内嵌 although 让步从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The article", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "argues", kind: "verb" }] }
    ], branches: [{ kind: "embedded", label: "that · 宾语从句", relation: "说明文章观点", parts: [
      { type: "object", mark: "A", label: "although 让步从句", tokens: [{ text: "although children can change", kind: "link" }] },
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "extremely cruel crimes", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "require", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "stronger intervention", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "宾语从句", href: "/grammar/chapter-12.html#noun-clause" }, { label: "让步状语从句", href: "/grammar/chapter-12.html#adverbial" }],
    source: "Children can change. Rehabilitation is a worthy goal. But some crimes are particularly heinous ... Certain levels of depravity and violent inhumanity require extensive intervention."
  },
  {
    chinese: "民选官员必须支持受害者，否则选民就必须采取行动。",
    answer: "Elected officials must support victims, or voters must take action.",
    core: "take action",
    meaning: "采取行动",
    vocabulary: [
      { word: "elected", ipa: "/ɪˈlektɪd/", meaning: "民选的" },
      { word: "official", ipa: "/əˈfɪʃl/", meaning: "官员" },
      { word: "victim", ipa: "/ˈvɪktɪm/", meaning: "受害者" }
    ],
    keywords: "民选官员 elected officials · 必须支持 must support · 受害者 victims · 否则 or · 选民 voters · 必须采取行动 must take action",
    frame: "... must support ..., or ... must take action.",
    note: "or 连接两个并列分句，在这里表示“否则”；must 后用动词原形。",
    analysis: "两个分句都是 SVO。or 不是简单选择，而是给出前一件事不做时的后果。",
    syntaxDiagram: { label: "句子结构图", note: "or 连接两个结果并列分句", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Elected officials", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "must support", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "victims", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "or · 否则", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "voters", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "must take", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "action", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "并列与逻辑", href: "/grammar/chapter-13.html#logic" }, { label: "情态动词", href: "/grammar/chapter-02.html#statement" }],
    source: "If elected officials are not supporting victims, voters must act."
  }
];

const december7Exercises = [
  {
    chinese: "牛津大学出版社把“slopaganda”评为2026年度词汇。",
    answer: "Oxford University Press named “slopaganda” the 2026 word of the year.",
    core: "name ...",
    meaning: "把……评为；命名为……",
    vocabulary: [
      { word: "name", ipa: "/neɪm/", meaning: "评选；命名" },
      { word: "slopaganda", ipa: "/ˌslɑːpəˈɡændə/", meaning: "AI生成的低质宣传内容" },
      { word: "year", ipa: "/jɪr/", meaning: "年份；年度" }
    ],
    keywords: "牛津大学出版社 Oxford University Press · 评为 named · slopaganda · 2026年度词汇 the 2026 word of the year",
    frame: "... named ... the ... word of the year.",
    note: "name + 宾语 + 名词宾补表示把某人或某物评为、任命为某种身份。",
    analysis: "主干是 Oxford University Press + named + slopaganda；the 2026 word of the year 作宾语补足语。",
    syntaxDiagram: { label: "句子结构图", note: "SVOC · 名词作宾补", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Oxford University Press", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "named", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "“slopaganda”", kind: "noun" }] },
      { type: "object", mark: "C", label: "宾语补足语", tokens: [{ text: "the 2026 word of the year", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "宾语补足语", href: "/grammar/chapter-10.html#complement" }],
    source: "Oxford University Press announced Tuesday that it had named ‘slopaganda’ the 2026 word of the year."
  },
  {
    chinese: "这个词把“slop”和“propaganda”组合起来，指的是人工智能制作的低质宣传内容。",
    answer: "The word combines “slop” and “propaganda” and refers to low-quality content made by AI.",
    core: "refer to",
    meaning: "指的是；涉及",
    vocabulary: [
      { word: "combine", ipa: "/kəmˈbaɪn/", meaning: "组合；结合" },
      { word: "propaganda", ipa: "/ˌprɑːpəˈɡændə/", meaning: "宣传" },
      { word: "content", ipa: "/ˈkɑːntent/", meaning: "内容" }
    ],
    keywords: "这个词 the word · 组合 combines · slop和propaganda · 并且指的是 and refers to · 低质内容 low-quality content · 人工智能制作的 made by AI",
    frame: "The word combines ... and ... and refers to ... made by ...",
    note: "and 连接 combines 与 refers to 两个谓语；made by AI 是过去分词短语，修饰 content。",
    analysis: "同一主语 The word 支配两个并列谓语；made by AI 相当于 which is made by AI。",
    syntaxDiagram: { label: "句子结构图", note: "并列谓语 + 过去分词后置定语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The word", kind: "noun" }] },
      { type: "verb", mark: "V1", label: "谓语一", tokens: [{ text: "combines", kind: "verb" }] },
      { type: "object", mark: "O1", label: "宾语一", tokens: [{ text: "“slop” and “propaganda”", kind: "noun" }] },
      { type: "verb", mark: "V2", label: "谓语二", tokens: [{ text: "and refers to", kind: "verb" }] },
      { type: "object", mark: "O2", label: "宾语二", tokens: [{ text: "low-quality content made by AI", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "并列结构", href: "/grammar/chapter-13.html#parallel" }, { label: "非谓语动词", href: "/grammar/chapter-14.html#participle" }],
    source: "The portmanteau of ‘slop’ and ‘propaganda’ refers to ‘content ... made using generative artificial intelligence’."
  },
  {
    chinese: "特朗普喜欢用图像传播政治信息，却不太在乎内容是否忠实于现实。",
    answer: "Trump likes using images to spread political messages, but he cares little about whether they are true to reality.",
    core: "care little about",
    meaning: "不太在乎……",
    vocabulary: [
      { word: "spread", ipa: "/spred/", meaning: "传播" },
      { word: "political", ipa: "/pəˈlɪtɪkl/", meaning: "政治的" },
      { word: "reality", ipa: "/riˈæləti/", meaning: "现实" }
    ],
    keywords: "特朗普 Trump · 喜欢用图像 likes using images · 传播政治信息 to spread political messages · 但是 but · 不太在乎 cares little about · 是否忠实于现实 whether they are true to reality",
    frame: "... likes using ... to ..., but ... cares little about whether ...",
    note: "like 后可接动名词；whether 引出介词 about 的宾语从句，表示‘是否’。",
    analysis: "but 连接两个分句；to spread... 表目的，whether... 说明不在乎的具体内容。",
    syntaxDiagram: { label: "句子结构图", note: "but 并列 + whether 宾语从句", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Trump", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "likes using", kind: "verb" }] },
      { type: "object", mark: "O+A", label: "宾语 + 目的", tokens: [{ text: "images", kind: "noun" }, { text: "to spread political messages", kind: "marker" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "but · 转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "he", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "cares little about", kind: "verb" }] },
      { type: "object", mark: "O", label: "whether 从句", tokens: [{ text: "whether they are true to reality", kind: "link" }] }
    ] }] },
    grammarLinks: [{ label: "名词性从句", href: "/grammar/chapter-12.html#noun-clause" }, { label: "不定式作状语", href: "/grammar/chapter-14.html#jobs" }],
    source: "He’s obsessed with using imagery to sell political messages ... and fidelity to reality is irrelevant to him."
  },
  {
    chinese: "社交媒体平台奖励能够激起愤怒并获得更多互动的粗劣内容。",
    answer: "Social-media platforms reward crude content that creates anger and gains more engagement.",
    core: "reward ...",
    meaning: "奖励；助长……",
    vocabulary: [
      { word: "crude", ipa: "/kruːd/", meaning: "粗劣的；低级的" },
      { word: "anger", ipa: "/ˈæŋɡər/", meaning: "愤怒" },
      { word: "engagement", ipa: "/ɪnˈɡeɪdʒmənt/", meaning: "互动量；参与度" }
    ],
    keywords: "社交媒体平台 social-media platforms · 奖励 reward · 粗劣内容 crude content · 能激起愤怒的 that creates anger · 并获得更多互动 and gains more engagement",
    frame: "... reward ... that creates ... and gains ...",
    note: "that 引出定语从句修饰 content；creates 与 gains 是从句中的并列谓语。",
    analysis: "主句是 platforms + reward + content；that 从句说明这种内容会产生什么效果。",
    syntaxDiagram: { label: "句子结构图", note: "SVO + 定语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Social-media platforms", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "reward", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "crude content", kind: "noun" }] }
    ], branches: [{ kind: "embedded", label: "that · 定语从句", relation: "修饰 crude content", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "that", kind: "link" }] },
      { type: "verb", mark: "V1", label: "谓语一", tokens: [{ text: "creates", kind: "verb" }] },
      { type: "object", mark: "O1", label: "宾语一", tokens: [{ text: "anger", kind: "noun" }] },
      { type: "verb", mark: "V2+O2", label: "谓语二 + 宾语", tokens: [{ text: "and gains more engagement", kind: "verb" }] }
    ] }] },
    grammarLinks: [{ label: "定语从句", href: "/grammar/chapter-12.html#relative" }, { label: "并列结构", href: "/grammar/chapter-13.html#parallel" }],
    source: "The platforms themselves are programmed to serve up crude, base, often tribalist material to maximize engagement."
  },
  {
    chinese: "人们越来越难判断网络内容是真实的还是人工智能生成的。",
    answer: "People find it increasingly difficult to tell whether online content is real or made by AI.",
    core: "find it difficult to",
    meaning: "发现做……很困难",
    vocabulary: [
      { word: "increasingly", ipa: "/ɪnˈkriːsɪŋli/", meaning: "越来越" },
      { word: "tell", ipa: "/tel/", meaning: "辨别；判断" },
      { word: "online", ipa: "/ˌɑːnˈlaɪn/", meaning: "网络上的" }
    ],
    keywords: "人们 people · 发现 find · 越来越困难 increasingly difficult · 判断 to tell · 网络内容 online content · 是真实还是AI制作 whether ... is real or made by AI",
    frame: "People find it ... difficult to tell whether ...",
    note: "it 是形式宾语，真正宾语是 to tell...；whether...or... 表示‘是……还是……’。",
    analysis: "主干是 People + find + it + difficult；不定式说明困难的动作，whether 从句说明辨别内容。",
    syntaxDiagram: { label: "句子结构图", note: "形式宾语 it + whether 从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "People", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "find", kind: "verb" }] },
      { type: "object", mark: "O+C", label: "形式宾语 + 宾补", tokens: [{ text: "it", kind: "noun" }, { text: "increasingly difficult", kind: "marker" }] },
      { type: "object", mark: "O", label: "真正宾语", tokens: [{ text: "to tell whether online content is real or made by AI", kind: "link" }] }
    ] },
    grammarLinks: [{ label: "形式宾语", href: "/grammar/chapter-10.html#formal-object" }, { label: "名词性从句", href: "/grammar/chapter-12.html#noun-clause" }],
    source: "It is now necessary to question whether anything posted on social media is real or AI. And it’s becoming very hard to answer that question."
  },
  {
    chinese: "社会需要付出巨大的合作与努力，才能保护真相和理性。",
    answer: "Society needs tremendous co-operation and effort to protect truth and reason.",
    core: "need ... to ...",
    meaning: "需要……来做……",
    vocabulary: [
      { word: "tremendous", ipa: "/trəˈmendəs/", meaning: "巨大的；惊人的" },
      { word: "co-operation", ipa: "/koʊˌɑːpəˈreɪʃn/", meaning: "合作" },
      { word: "reason", ipa: "/ˈriːzn/", meaning: "理性；理智" }
    ],
    keywords: "社会 society · 需要 needs · 巨大的合作与努力 tremendous co-operation and effort · 来保护 to protect · 真相和理性 truth and reason",
    frame: "Society needs ... to protect ...",
    note: "to protect... 是目的状语，说明合作与努力要达到的目标。",
    analysis: "简单 SVO：Society + needs + co-operation and effort；不定式补充目的。",
    syntaxDiagram: { label: "句子结构图", note: "SVO + 目的状语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Society", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "needs", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "tremendous co-operation and effort", kind: "noun" }] },
      { type: "object", mark: "A", label: "目的", tokens: [{ text: "to protect truth and reason", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "不定式作状语", href: "/grammar/chapter-14.html#jobs" }],
    source: "It will take tremendous coordination and effort to move beyond it — hopefully to something better."
  }
];

const december5Exercises = [
  {
    chinese: "黄仁勋在公开听证会上回答了有关芯片如何流入中国的问题。",
    answer: "Jensen Huang answered questions about how Nvidia chips had reached China at a public hearing.",
    core: "answer questions about",
    meaning: "回答有关……的问题",
    vocabulary: [
      { word: "hearing", ipa: "/ˈhɪrɪŋ/", meaning: "听证会" },
      { word: "reach", ipa: "/riːtʃ/", meaning: "到达；流入" },
      { word: "public", ipa: "/ˈpʌblɪk/", meaning: "公开的" }
    ],
    keywords: "黄仁勋 Jensen Huang · 回答 answered · 有关……的问题 questions about · 芯片如何流入中国 how Nvidia chips had reached China · 在公开听证会上 at a public hearing",
    frame: "... answered questions about how ... had reached ... at ...",
    note: "about 后的 how 引出间接疑问从句，使用陈述语序；had reached 表示芯片流入发生在听证之前。",
    analysis: "主干是 Jensen Huang + answered + questions；about how... 说明问题内容，at... 说明场合。",
    syntaxDiagram: { label: "句子结构图", note: "SVO + how 间接疑问从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Jensen Huang", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "answered", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "questions", kind: "noun" }] }
    ], branches: [{ kind: "embedded", label: "how · 间接疑问从句", relation: "说明问题内容", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "Nvidia chips", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "had reached", kind: "verb" }] },
      { type: "object", mark: "O+A", label: "宾语 + 场合", tokens: [{ text: "China", kind: "noun" }, { text: "at a public hearing", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "名词性从句", href: "/grammar/chapter-12.html#noun-clause" }, { label: "过去完成时", href: "/grammar/chapter-15.html#perfect" }],
    source: "Most questions concerned how Nvidia’s chips had ended up in China."
  },
  {
    chinese: "一些参议员指责他撒谎，但他否认向中国泄露机密信息。",
    answer: "Some senators accused him of lying, but he denied sharing secret information with China.",
    core: "accuse ... of doing",
    meaning: "指责某人做……",
    vocabulary: [
      { word: "senator", ipa: "/ˈsenətər/", meaning: "参议员" },
      { word: "accuse", ipa: "/əˈkjuːz/", meaning: "指责；控告" },
      { word: "deny", ipa: "/dɪˈnaɪ/", meaning: "否认" }
    ],
    keywords: "一些参议员 some senators · 指责他撒谎 accused him of lying · 但是 but · 他否认 he denied · 泄露机密信息 sharing secret information · 向中国 with China",
    frame: "... accused ... of doing, but ... denied doing ...",
    note: "accuse sb of doing 表示指责某人做某事；deny 后接动名词，不能接 to do。",
    analysis: "but 连接两个分句：senators + accused + him；he + denied + sharing information。",
    syntaxDiagram: { label: "句子结构图", note: "but 连接两个 SVO 分句", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Some senators", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "accused", kind: "verb" }] },
      { type: "object", mark: "O+A", label: "宾语 + 补充", tokens: [{ text: "him", kind: "noun" }, { text: "of lying", kind: "marker" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "but · 转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "he", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "denied sharing", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "secret information with China", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "介词 + 动名词", href: "/grammar/chapter-14.html#jobs" }, { label: "并列与转折", href: "/grammar/chapter-13.html#logic" }],
    source: "Elizabeth Warren ... accused Mr Huang of lying over chip smuggling ... Mr Huang also denied divulging classified information to China."
  },
  {
    chinese: "在闭门问询中，黄仁勋承认一些芯片曾被转运到中国。",
    answer: "In the closed sessions, Huang admitted that some chips had been diverted to China.",
    core: "admit that",
    meaning: "承认……",
    vocabulary: [
      { word: "session", ipa: "/ˈseʃn/", meaning: "会议；问询" },
      { word: "admit", ipa: "/ədˈmɪt/", meaning: "承认" },
      { word: "divert", ipa: "/daɪˈvɜːrt/", meaning: "转运；转移" }
    ],
    keywords: "在闭门问询中 in the closed sessions · 黄仁勋 Huang · 承认 admitted · 一些芯片 some chips · 曾被转运 had been diverted · 到中国 to China",
    frame: "In ..., ... admitted that ... had been diverted to ...",
    note: "admit 后接 that 宾语从句；had been diverted 是过去完成时的被动语态。",
    analysis: "主句是 Huang + admitted；that 从句中 chips 是动作承受者，因此用被动语态。",
    syntaxDiagram: { label: "句子结构图", note: "主句 + that 宾语从句", parts: [
      { type: "subject", mark: "A", label: "场合", tokens: [{ text: "In the closed sessions", kind: "marker" }] },
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Huang", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "admitted", kind: "verb" }] }
    ], branches: [{ kind: "embedded", label: "that · 宾语从句", relation: "说明承认的内容", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "some chips", kind: "noun" }] },
      { type: "verb", mark: "V", label: "被动谓语", tokens: [{ text: "had been diverted", kind: "verb" }] },
      { type: "object", mark: "A", label: "方向", tokens: [{ text: "to China", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "宾语从句", href: "/grammar/chapter-12.html#noun-clause" }, { label: "被动语态", href: "/grammar/chapter-09.html#passive" }],
    source: "He conceded that some Nvidia chips had been diverted to China."
  },
  {
    chinese: "一名议员指责黄仁勋故意忽视国家安全风险。",
    answer: "A lawmaker accused Huang of wilful blindness to national-security risks.",
    core: "wilful blindness to",
    meaning: "对……故意视而不见",
    vocabulary: [
      { word: "lawmaker", ipa: "/ˈlɔːmeɪkər/", meaning: "议员；立法者" },
      { word: "wilful", ipa: "/ˈwɪlfl/", meaning: "故意的；成心的" },
      { word: "blindness", ipa: "/ˈblaɪndnəs/", meaning: "盲目；视而不见" }
    ],
    keywords: "一名议员 a lawmaker · 指责 accused · 黄仁勋 Huang · 故意忽视 wilful blindness · 国家安全风险 national-security risks",
    frame: "A lawmaker accused ... of wilful blindness to ...",
    note: "accuse sb of + 名词表示指责某人存在某种行为；blindness to 表示对……视而不见。",
    analysis: "主干是 A lawmaker + accused + Huang；of... 说明指责内容，to... 说明忽视对象。",
    syntaxDiagram: { label: "句子结构图", note: "SVO + 两层介词短语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "A lawmaker", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "accused", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "Huang", kind: "noun" }] },
      { type: "object", mark: "A", label: "指责内容", tokens: [{ text: "of wilful blindness to national-security risks", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "介词短语", href: "/grammar/chapter-06.html#phrase" }],
    source: "Brian Mast ... accused him of ‘wilful blindness’ on national security."
  },
  {
    chinese: "英伟达正在核验芯片位置，并任命了一位首席合规官。",
    answer: "Nvidia is checking chip locations and has appointed a chief compliance officer.",
    core: "appoint ...",
    meaning: "任命……",
    vocabulary: [
      { word: "location", ipa: "/loʊˈkeɪʃn/", meaning: "位置" },
      { word: "appoint", ipa: "/əˈpɔɪnt/", meaning: "任命" },
      { word: "compliance", ipa: "/kəmˈplaɪəns/", meaning: "合规；遵守" }
    ],
    keywords: "英伟达 Nvidia · 正在核验 is checking · 芯片位置 chip locations · 并且 and · 已任命 has appointed · 首席合规官 a chief compliance officer",
    frame: "... is checking ... and has appointed ...",
    note: "and 连接现在进行时与现在完成时：一个动作正在进行，另一个动作已经完成。",
    analysis: "同一主语 Nvidia 支配两个并列谓语 is checking 和 has appointed。",
    syntaxDiagram: { label: "句子结构图", note: "同一主语 + 并列谓语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Nvidia", kind: "noun" }] },
      { type: "verb", mark: "V1", label: "谓语一", tokens: [{ text: "is checking", kind: "verb" }] },
      { type: "object", mark: "O1", label: "宾语一", tokens: [{ text: "chip locations", kind: "noun" }] },
      { type: "verb", mark: "V2", label: "谓语二", tokens: [{ text: "and has appointed", kind: "verb" }] },
      { type: "object", mark: "O2", label: "宾语二", tokens: [{ text: "a chief compliance officer", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "并列结构", href: "/grammar/chapter-13.html#parallel" }, { label: "完成时", href: "/grammar/chapter-15.html#perfect" }],
    source: "The company also announced that it had hired its first chief compliance officer ... all neoclouds located outside America ... would have to verify the location of each of their chips."
  },
  {
    chinese: "特朗普仍然支持黄仁勋，但听证会没有消除国会的疑虑。",
    answer: "Trump still supports Huang, but the hearings have not removed Congress's doubts.",
    core: "remove doubts",
    meaning: "消除疑虑",
    vocabulary: [
      { word: "support", ipa: "/səˈpɔːrt/", meaning: "支持" },
      { word: "remove", ipa: "/rɪˈmuːv/", meaning: "消除；移除" },
      { word: "doubt", ipa: "/daʊt/", meaning: "疑虑；怀疑" }
    ],
    keywords: "特朗普 Trump · 仍然支持 still supports · 黄仁勋 Huang · 但是 but · 听证会 the hearings · 没有消除 have not removed · 国会的疑虑 Congress's doubts",
    frame: "... still supports ..., but ... have not removed ...",
    note: "but 连接支持与疑虑未消两个相反事实；现在完成时说明影响延续至今。",
    analysis: "分句 A 是 Trump + supports + Huang；分句 B 是 hearings + have not removed + doubts。",
    syntaxDiagram: { label: "句子结构图", note: "but 连接两个完整分句", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Trump", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "still supports", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "Huang", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "but · 转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "the hearings", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "have not removed", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "Congress's doubts", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "并列与转折", href: "/grammar/chapter-13.html#logic" }, { label: "完成时", href: "/grammar/chapter-15.html#perfect" }],
    source: "Mr Huang still has at least one fan in Washington ... Jensen Huang’s testimony will not get Congress off his back."
  }
];

const december4Exercises = [
  {
    chinese: "巴菲特和芒格把一家衰落的纺织公司变成了万亿美元企业。",
    answer: "Buffett and Munger turned a failing textile company into a trillion-dollar business.",
    core: "turn ... into ...",
    meaning: "把……变成……",
    vocabulary: [
      { word: "failing", ipa: "/ˈfeɪlɪŋ/", meaning: "衰落的；失败中的" },
      { word: "textile", ipa: "/ˈtekstaɪl/", meaning: "纺织的；纺织品" },
      { word: "business", ipa: "/ˈbɪznəs/", meaning: "企业；生意" }
    ],
    keywords: "巴菲特和芒格 Buffett and Munger · 把……变成 turned ... into · 衰落的纺织公司 a failing textile company · 万亿美元企业 a trillion-dollar business",
    frame: "... turned ... into ...",
    note: "turn A into B 表示把 A 变成 B；trillion-dollar 作复合形容词时 dollar 用单数。",
    analysis: "主干是 Buffett and Munger + turned + company；into... 说明变化结果。",
    syntaxDiagram: { label: "句子结构图", note: "SVO + 结果介词短语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Buffett and Munger", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "turned", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "a failing textile company", kind: "noun" }] },
      { type: "object", mark: "A", label: "结果", tokens: [{ text: "into a trillion-dollar business", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "介词短语", href: "/grammar/chapter-06.html#phrase" }],
    source: "Together, the pair took a threadbare New England textile company and turned it into a $1tn conglomerate."
  },
  {
    chinese: "共同领导通常会失败，但巴菲特几乎和芒格讨论每一个重大决定。",
    answer: "Shared leadership often fails, but Buffett discussed almost every major decision with Munger.",
    core: "discuss ... with ...",
    meaning: "和某人讨论……",
    vocabulary: [
      { word: "leadership", ipa: "/ˈliːdərʃɪp/", meaning: "领导；领导模式" },
      { word: "discuss", ipa: "/dɪˈskʌs/", meaning: "讨论" },
      { word: "decision", ipa: "/dɪˈsɪʒn/", meaning: "决定" }
    ],
    keywords: "共同领导 shared leadership · 通常失败 often fails · 但是 but · 巴菲特 Buffett · 讨论 discussed · 几乎每个重大决定 almost every major decision · 和芒格 with Munger",
    frame: "... often fails, but ... discussed ... with ...",
    note: "but 连接一般规律和反常事实；discuss 直接接讨论内容，不加 about。",
    analysis: "分句 A 为 leadership + fails；分句 B 为 Buffett + discussed + decision。",
    syntaxDiagram: { label: "句子结构图", note: "but 连接一般规律与特例", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Shared leadership", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "often fails", kind: "verb" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "but · 转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Buffett", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "discussed", kind: "verb" }] },
      { type: "object", mark: "O+A", label: "宾语 + 对象", tokens: [{ text: "almost every major decision", kind: "noun" }, { text: "with Munger", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "并列与转折", href: "/grammar/chapter-13.html#logic" }],
    source: "For decades he had discussed all but one of his major business decisions with Munger."
  },
  {
    chinese: "两位搭档始终坚持相同的道德原则和标准。",
    answer: "The two partners always followed the same ethical principles and standards.",
    core: "follow principles",
    meaning: "遵守原则",
    vocabulary: [
      { word: "partner", ipa: "/ˈpɑːrtnər/", meaning: "搭档；伙伴" },
      { word: "ethical", ipa: "/ˈeθɪkl/", meaning: "道德的；伦理的" },
      { word: "principle", ipa: "/ˈprɪnsəpl/", meaning: "原则" }
    ],
    keywords: "两位搭档 the two partners · 始终 always · 坚持 followed · 相同的 the same · 道德原则和标准 ethical principles and standards",
    frame: "The two partners always followed the same ...",
    note: "principles and standards 是由 and 连接的并列宾语；always 放在实义动词前。",
    analysis: "简单 SVO：partners + followed + principles and standards。",
    syntaxDiagram: { label: "句子结构图", note: "简单 SVO + 并列宾语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The two partners", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "always followed", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the same ethical principles and standards", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "并列结构", href: "/grammar/chapter-13.html#parallel" }],
    source: "Both partners agreed unwaveringly on their principles and standards."
  },
  {
    chinese: "巴菲特的智慧很深，而芒格的知识更加广博。",
    answer: "Buffett's knowledge was deep, while Munger's was much broader.",
    core: "while ...",
    meaning: "而；然而（表示对比）",
    vocabulary: [
      { word: "knowledge", ipa: "/ˈnɑːlɪdʒ/", meaning: "知识；学问" },
      { word: "deep", ipa: "/diːp/", meaning: "深的；深厚的" },
      { word: "broad", ipa: "/brɔːd/", meaning: "广博的；宽广的" }
    ],
    keywords: "巴菲特的知识 Buffett's knowledge · 很深 was deep · 而 while · 芒格的 Munger's · 更加广博 was much broader",
    frame: "... was deep, while ... was much broader.",
    note: "while 连接两个对比分句；Munger's 后省略 knowledge，避免重复。",
    analysis: "主句是 knowledge + was + deep；while 从句用 Munger's 代替 Munger's knowledge。",
    syntaxDiagram: { label: "句子结构图", note: "while 对比两个系表结构", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Buffett's knowledge", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "was", kind: "verb" }] },
      { type: "object", mark: "P", label: "表语", tokens: [{ text: "deep", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "while · 对比分句", relation: "两种能力形成互补", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Munger's", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "was", kind: "verb" }] },
      { type: "object", mark: "P", label: "表语", tokens: [{ text: "much broader", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "比较级", href: "/grammar/chapter-07.html#comparative" }, { label: "并列与对比", href: "/grammar/chapter-13.html#logic" }],
    source: "Buffett’s brilliance was deep, and Munger’s was broad."
  },
  {
    chinese: "芒格接受巴菲特拥有最终决定权，但仍会坦率地反驳他。",
    answer: "Munger accepted that Buffett had the final say, but he still challenged him honestly.",
    core: "have the final say",
    meaning: "拥有最终决定权",
    vocabulary: [
      { word: "accept", ipa: "/əkˈsept/", meaning: "接受；认可" },
      { word: "final say", ipa: "/ˌfaɪnl ˈseɪ/", meaning: "最终决定权" },
      { word: "challenge", ipa: "/ˈtʃælɪndʒ/", meaning: "质疑；反驳" }
    ],
    keywords: "芒格 Munger · 接受 accepted · 巴菲特有最终决定权 that Buffett had the final say · 但是 but · 仍坦率反驳他 still challenged him honestly",
    frame: "... accepted that ... had the final say, but ... challenged ...",
    note: "that 引出 accepted 的宾语从句；but 后用 he 回指 Munger。",
    analysis: "主句一是 Munger + accepted + that 从句；but 后是 he + challenged + him。",
    syntaxDiagram: { label: "句子结构图", note: "宾语从句 + but 并列分句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Munger", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "accepted", kind: "verb" }] }
    ], branches: [
      { kind: "embedded", label: "that · 宾语从句", relation: "说明接受的事实", parts: [
        { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "Buffett", kind: "noun" }] },
        { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "had", kind: "verb" }] },
        { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the final say", kind: "noun" }] }
      ] },
      { kind: "parallel", label: "but · 分句 B", relation: "权力清晰但仍可反驳", parts: [
        { type: "subject", mark: "S", label: "主语", tokens: [{ text: "he", kind: "noun" }] },
        { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "still challenged", kind: "verb" }] },
        { type: "object", mark: "O+A", label: "宾语 + 方式", tokens: [{ text: "him", kind: "noun" }, { text: "honestly", kind: "marker" }] }
      ] }
    ] },
    grammarLinks: [{ label: "宾语从句", href: "/grammar/chapter-12.html#noun-clause" }, { label: "并列与转折", href: "/grammar/chapter-13.html#logic" }],
    source: "Buffett was the more influential of the two ... Their rare objectivity prevented disagreements from wrecking their scheme."
  },
  {
    chinese: "芒格愿意远离聚光灯，这帮助他们的合作持续了几十年。",
    answer: "Munger was willing to stay out of the spotlight, which helped their partnership last for decades.",
    core: "be willing to",
    meaning: "愿意做……",
    vocabulary: [
      { word: "spotlight", ipa: "/ˈspɑːtlaɪt/", meaning: "公众关注；聚光灯" },
      { word: "partnership", ipa: "/ˈpɑːrtnərʃɪp/", meaning: "合作关系" },
      { word: "decade", ipa: "/ˈdekeɪd/", meaning: "十年" }
    ],
    keywords: "芒格 Munger · 愿意 was willing to · 远离聚光灯 stay out of the spotlight · 这 which · 帮助合作持续 helped their partnership last · 几十年 for decades",
    frame: "... was willing to ..., which helped ... last ...",
    note: "which 引出非限制性定语从句，指代前面整件事；help + 宾语 + 动词原形。",
    analysis: "主句是 Munger + was + willing；which 从句说明这一选择带来的结果。",
    syntaxDiagram: { label: "句子结构图", note: "主句 + which 补充说明", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Munger", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系表结构", tokens: [{ text: "was willing", kind: "verb" }] },
      { type: "object", mark: "C", label: "补足内容", tokens: [{ text: "to stay out of the spotlight", kind: "marker" }] }
    ], branches: [{ kind: "embedded", label: "which · 非限制性定语从句", relation: "说明前述选择的结果", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "which", kind: "link" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "helped", kind: "verb" }] },
      { type: "object", mark: "OC", label: "宾语 + 宾补", tokens: [{ text: "their partnership", kind: "noun" }, { text: "last for decades", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "定语从句", href: "/grammar/chapter-12.html#relative" }, { label: "宾语补足语", href: "/grammar/chapter-10.html#complement" }],
    source: "Finally, one partner had to be willing to let the other get most of the attention ... They were as amicable at the end as they had been at the beginning."
  }
];

const december3Exercises = [
  {
    chinese: "巴菲特年轻时通过送报纸和卖可乐赚钱。",
    answer: "Warren Buffett earned money by delivering newspapers and selling Coke when he was young.",
    core: "by doing",
    meaning: "通过做……",
    vocabulary: [
      { word: "earn", ipa: "/ɜːrn/", meaning: "赚得" },
      { word: "deliver", ipa: "/dɪˈlɪvər/", meaning: "递送" },
      { word: "newspaper", ipa: "/ˈnuːzpeɪpər/", meaning: "报纸" }
    ],
    keywords: "巴菲特 Warren Buffett · 赚钱 earned money · 通过 by · 送报 delivering newspapers · 卖可乐 selling Coke · 年轻时 when he was young",
    frame: "... earned money by doing ... when ...",
    note: "by + 动名词说明做事的方式；when 从句补充时间背景。",
    analysis: "主干是 Warren Buffett + earned + money；by... 表示赚钱方式，when... 表示时间。",
    syntaxDiagram: { label: "句子结构图", note: "SVO + 方式状语 + 时间从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Warren Buffett", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "earned", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "money", kind: "noun" }] },
      { type: "object", mark: "A", label: "方式", tokens: [{ text: "by delivering newspapers and selling Coke", kind: "marker" }] }
    ], branches: [{ kind: "embedded", label: "when · 时间从句", relation: "说明发生时间", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "he", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "was", kind: "verb" }] },
      { type: "object", mark: "P", label: "表语", tokens: [{ text: "young", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "介词 + 动名词", href: "/grammar/chapter-14.html#jobs" }, { label: "时间状语从句", href: "/grammar/chapter-12.html#adverbial" }],
    source: "In his teenage years, he earned his own income by delivering papers, selling bottles of Coke and installing pinball machines."
  },
  {
    chinese: "格雷厄姆教会巴菲特寻找被市场忽视的廉价股票。",
    answer: "Benjamin Graham taught Buffett to look for cheap shares that the market had overlooked.",
    core: "teach ... to ...",
    meaning: "教某人做……",
    vocabulary: [
      { word: "share", ipa: "/ʃer/", meaning: "股票；股份" },
      { word: "overlook", ipa: "/ˌoʊvərˈlʊk/", meaning: "忽视" },
      { word: "market", ipa: "/ˈmɑːrkɪt/", meaning: "市场" }
    ],
    keywords: "格雷厄姆 Benjamin Graham · 教会 taught · 巴菲特 Buffett · 寻找 to look for · 廉价股票 cheap shares · 市场忽视的 that the market had overlooked",
    frame: "... taught ... to look for ... that ...",
    note: "teach + 人 + to do 表示教某人做某事；that 从句修饰 shares。",
    analysis: "主句是 Benjamin Graham + taught + Buffett + to look for shares；that 引出定语从句。",
    syntaxDiagram: { label: "句子结构图", note: "SVOC + 定语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Benjamin Graham", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "taught", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "Buffett", kind: "noun" }] },
      { type: "object", mark: "C", label: "宾补", tokens: [{ text: "to look for cheap shares", kind: "marker" }] }
    ], branches: [{ kind: "embedded", label: "that · 定语从句", relation: "修饰 cheap shares", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "the market", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "had overlooked", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "that", kind: "link" }] }
    ] }] },
    grammarLinks: [{ label: "宾语补足语", href: "/grammar/chapter-10.html#complement" }, { label: "定语从句", href: "/grammar/chapter-12.html#relative" }],
    source: "Graham was a believer in a bargain, finding shares that were overlooked by the rest of the market."
  },
  {
    chinese: "巴菲特寻找优秀公司，并以低于内在价值的价格买入它们。",
    answer: "Buffett looked for strong companies and bought them below their intrinsic value.",
    core: "below ... value",
    meaning: "低于……价值",
    vocabulary: [
      { word: "intrinsic", ipa: "/ɪnˈtrɪnzɪk/", meaning: "内在的" },
      { word: "value", ipa: "/ˈvæljuː/", meaning: "价值" },
      { word: "company", ipa: "/ˈkʌmpəni/", meaning: "公司" }
    ],
    keywords: "巴菲特 Buffett · 寻找 looked for · 优秀公司 strong companies · 并且 and · 买入 bought them · 低于内在价值 below their intrinsic value",
    frame: "... looked for ... and bought them below ...",
    note: "and 连接同一主语的两个过去时谓语；below 表示价格低于某个价值。",
    analysis: "Buffett 同时支配 looked for 和 bought；them 指代 strong companies。",
    syntaxDiagram: { label: "句子结构图", note: "同一主语 + 并列谓语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Buffett", kind: "noun" }] },
      { type: "verb", mark: "V1", label: "谓语一", tokens: [{ text: "looked for", kind: "verb" }] },
      { type: "object", mark: "O1", label: "宾语一", tokens: [{ text: "strong companies", kind: "noun" }] },
      { type: "verb", mark: "V2", label: "谓语二", tokens: [{ text: "and bought", kind: "verb" }] },
      { type: "object", mark: "O2+A", label: "宾语 + 状语", tokens: [{ text: "them", kind: "noun" }, { text: "below their intrinsic value", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "并列结构", href: "/grammar/chapter-13.html#parallel" }, { label: "介词短语", href: "/grammar/chapter-06.html#phrase" }],
    source: "Mr Buffett looked for companies with a strong franchise ... If such stocks could be bought at less than what Mr Buffett defined as their ‘intrinsic value’ all the better."
  },
  {
    chinese: "他认为投资者应该长期持有好公司，而不是担心最佳卖出价格。",
    answer: "He believed investors should hold good companies for years instead of worrying about the best selling price.",
    core: "instead of",
    meaning: "而不是……",
    vocabulary: [
      { word: "investor", ipa: "/ɪnˈvestər/", meaning: "投资者" },
      { word: "hold", ipa: "/hoʊld/", meaning: "持有" },
      { word: "selling price", ipa: "/ˈselɪŋ praɪs/", meaning: "卖出价格" }
    ],
    keywords: "他认为 he believed · 投资者 investors · 应该持有 should hold · 好公司 good companies · 多年 for years · 而不是 instead of · 担心 worrying about · 最佳卖价 the best selling price",
    frame: "He believed ... should ... instead of doing ...",
    note: "believed 后接省略 that 的宾语从句；instead of 后接动名词。",
    analysis: "主句是 He believed；其宾语从句主干是 investors + should hold + companies。",
    syntaxDiagram: { label: "句子结构图", note: "believe + 宾语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "He", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "believed", kind: "verb" }] }
    ], branches: [{ kind: "embedded", label: "省略 that · 宾语从句", relation: "说明相信的内容", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "investors", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "should hold", kind: "verb" }] },
      { type: "object", mark: "O+A", label: "宾语 + 对比", tokens: [{ text: "good companies for years", kind: "noun" }, { text: "instead of worrying about the best selling price", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "宾语从句", href: "/grammar/chapter-12.html#noun-clause" }, { label: "介词 + 动名词", href: "/grammar/chapter-14.html#jobs" }],
    source: "There was no need to worry about the best selling price since Mr Buffett regarded the ideal holding period as ‘forever’."
  },
  {
    chinese: "巴菲特避开了互联网泡沫，因为他从不投资自己不懂的生意。",
    answer: "Buffett avoided the dotcom bubble because he never invested in a business he could not understand.",
    core: "avoid ...",
    meaning: "避开……",
    vocabulary: [
      { word: "avoid", ipa: "/əˈvɔɪd/", meaning: "避开；避免" },
      { word: "dotcom bubble", ipa: "/ˈdɑːtkɑːm ˌbʌbəl/", meaning: "互联网泡沫" },
      { word: "invest", ipa: "/ɪnˈvest/", meaning: "投资" }
    ],
    keywords: "巴菲特 Buffett · 避开 avoided · 互联网泡沫 the dotcom bubble · 因为 because · 从不投资 never invested in · 生意 a business · 自己不懂的 he could not understand",
    frame: "... avoided ... because ... never invested in ...",
    note: "because 引出原因状语从句；business 后省略了关系代词 that。",
    analysis: "主句是 Buffett + avoided + the bubble；because 从句解释原因，其中 business 后带定语从句。",
    syntaxDiagram: { label: "句子结构图", note: "主句 + 原因从句 + 定语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Buffett", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "avoided", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the dotcom bubble", kind: "noun" }] }
    ], branches: [{ kind: "embedded", label: "because · 原因从句", relation: "解释为何避开泡沫", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "he", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "never invested in", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "a business (that) he could not understand", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "原因状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "定语从句", href: "/grammar/chapter-12.html#relative" }],
    source: "Mr Buffett avoided the dotcom bubble of the late 1990s thanks to one of his golden rules: ‘Never invest in a business you cannot understand.’"
  },
  {
    chinese: "他捐出了大部分财富，并证明耐心能够带来长期回报。",
    answer: "He gave away most of his fortune and showed that patience could bring long-term returns.",
    core: "give away",
    meaning: "捐赠；送出",
    vocabulary: [
      { word: "fortune", ipa: "/ˈfɔːrtʃən/", meaning: "巨额财富" },
      { word: "patience", ipa: "/ˈpeɪʃəns/", meaning: "耐心" },
      { word: "return", ipa: "/rɪˈtɜːrn/", meaning: "回报；收益" }
    ],
    keywords: "他 he · 捐出 gave away · 大部分财富 most of his fortune · 并且 and · 证明 showed · 耐心 patience · 能够带来 could bring · 长期回报 long-term returns",
    frame: "He gave away ... and showed that ... could bring ...",
    note: "and 连接两个过去时谓语；that 引出 showed 的宾语从句。",
    analysis: "He 同时支配 gave away 和 showed；that 从句说明他用一生证明的道理。",
    syntaxDiagram: { label: "句子结构图", note: "并列谓语 + that 宾语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "He", kind: "noun" }] },
      { type: "verb", mark: "V1", label: "谓语一", tokens: [{ text: "gave away", kind: "verb" }] },
      { type: "object", mark: "O1", label: "宾语一", tokens: [{ text: "most of his fortune", kind: "noun" }] },
      { type: "verb", mark: "V2", label: "谓语二", tokens: [{ text: "and showed", kind: "verb" }] }
    ], branches: [{ kind: "embedded", label: "that · 宾语从句", relation: "说明证明的内容", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "patience", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "could bring", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "long-term returns", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "并列结构", href: "/grammar/chapter-13.html#parallel" }, { label: "宾语从句", href: "/grammar/chapter-12.html#noun-clause" }],
    source: "Most of his remaining fortune will be given away ... he showed that patience was not just a virtue, but could be highly profitable."
  }
];

const december2Exercises = [
  {
    chinese: "中国已经在多个产业取得领先，航空业可能会成为下一个。",
    answer: "China has taken the lead in several industries, and aviation may be next.",
    core: "take the lead",
    meaning: "取得领先",
    vocabulary: [
      { word: "lead", ipa: "/liːd/", meaning: "领先地位" },
      { word: "industry", ipa: "/ˈɪndəstri/", meaning: "产业；行业" },
      { word: "aviation", ipa: "/ˌeɪviˈeɪʃn/", meaning: "航空业" }
    ],
    keywords: "中国 China · 已经取得领先 has taken the lead · 多个产业 several industries · 航空业 aviation · 可能是下一个 may be next",
    frame: "China has taken the lead in ..., and ... may be next.",
    note: "现在完成时表示已经取得并延续至今的结果；and 连接进一步判断。",
    analysis: "分句 A 是 China + has taken + the lead；in several industries 说明范围。分句 B 是 aviation + may be + next。",
    syntaxDiagram: { label: "句子结构图", note: "and 连接两个并列分句", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "China", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "has taken", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the lead in several industries", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "and · 递进", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "aviation", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "may be", kind: "verb" }] },
      { type: "object", mark: "P", label: "表语", tokens: [{ text: "next", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "完成时", href: "/grammar/chapter-15.html#perfect" }, { label: "并列结构", href: "/grammar/chapter-13.html#parallel" }],
    source: "China has learned and then dominated technology after technology first developed or popularized in Europe ... Now, European planemakers are worried that Beijing is coming for aviation."
  },
  {
    chinese: "CE-25A最多可搭载19名乘客，但仍需要获得安全认证。",
    answer: "The CE-25A can carry up to 19 passengers, but it still needs safety approval.",
    core: "up to",
    meaning: "多达；最多",
    vocabulary: [
      { word: "passenger", ipa: "/ˈpæsɪndʒər/", meaning: "乘客" },
      { word: "approval", ipa: "/əˈpruːvəl/", meaning: "批准；认证" },
      { word: "carry", ipa: "/ˈkæri/", meaning: "搭载；运送" }
    ],
    keywords: "CE-25A the CE-25A · 最多搭载 can carry up to · 19名乘客 19 passengers · 但是 but · 仍需要 still needs · 安全认证 safety approval",
    frame: "The ... can carry up to ..., but it still needs ...",
    note: "can 后接动词原形；but 把飞机能力与尚未完成的要求连接起来。",
    analysis: "两组 SVO：The CE-25A + can carry + passengers；it + needs + safety approval。",
    syntaxDiagram: { label: "句子结构图", note: "but 连接能力与限制", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The CE-25A", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "can carry", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "up to 19 passengers", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "but · 转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "it", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "still needs", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "safety approval", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "情态动词", href: "/grammar/chapter-08.html#modal" }, { label: "并列与转折", href: "/grammar/chapter-13.html#logic" }],
    source: "But with the capacity to carry 19 passengers ... COMAC has applied for a type certificate from China’s aviation regulator."
  },
  {
    chinese: "如果中国把电池技术用于飞机，欧洲制造商可能会依赖中国零部件。",
    answer: "If China applies its battery technology to aircraft, European manufacturers may depend on Chinese components.",
    core: "apply ... to ...",
    meaning: "把……应用于……",
    vocabulary: [
      { word: "aircraft", ipa: "/ˈerkræft/", meaning: "飞机；航空器" },
      { word: "manufacturer", ipa: "/ˌmænjuˈfæktʃər/", meaning: "制造商" },
      { word: "component", ipa: "/kəmˈpoʊnənt/", meaning: "零部件" }
    ],
    keywords: "如果 if · 中国 China · 应用电池技术 applies its battery technology · 飞机 to aircraft · 欧洲制造商 European manufacturers · 可能依赖 may depend on · 中国零部件 Chinese components",
    frame: "If ... applies ... to ..., ... may depend on ...",
    note: "if 从句用一般现在时，主句用 may 表示可能结果。",
    analysis: "if 从句是 China + applies + technology；主句是 European manufacturers + may depend on + components。",
    syntaxDiagram: { label: "句子结构图", note: "if 条件状语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "European manufacturers", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "may depend on", kind: "verb" }] },
      { type: "object", mark: "O", label: "介词宾语", tokens: [{ text: "Chinese components", kind: "noun" }] }
    ], branches: [{ kind: "embedded", label: "if · 条件从句", relation: "说明发生依赖的条件", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "China", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "applies", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "its battery technology to aircraft", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "条件状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "介词搭配", href: "/grammar/chapter-06.html#phrase" }],
    source: "If Chinese suppliers can apply that battery expertise to aircraft technology, European manufacturers may soon find themselves relying on Chinese know-how and components."
  },
  {
    chinese: "中国既拥有庞大的国内市场，也能为航空业提供充足资金。",
    answer: "China has both a huge home market and enough capital to support its aviation industry.",
    core: "both ... and ...",
    meaning: "既……又……",
    vocabulary: [
      { word: "capital", ipa: "/ˈkæpɪtəl/", meaning: "资金；资本" },
      { word: "support", ipa: "/səˈpɔːrt/", meaning: "支持" },
      { word: "home market", ipa: "/ˌhoʊm ˈmɑːrkɪt/", meaning: "国内市场" }
    ],
    keywords: "中国 China · 既有 has both · 庞大国内市场 a huge home market · 又有 and · 充足资金 enough capital · 支持航空业 to support its aviation industry",
    frame: "China has both ... and enough ... to ...",
    note: "both ... and ... 连接两个并列宾语；不定式说明资金用途。",
    analysis: "主干是 China + has + 两个并列宾语；to support... 后置说明 capital 的用途。",
    syntaxDiagram: { label: "句子结构图", note: "SVO · 并列宾语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "China", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "has", kind: "verb" }] },
      { type: "object", mark: "O", label: "并列宾语", tokens: [{ text: "both a huge home market", kind: "noun" }, { text: "and enough capital", kind: "noun" }, { text: "to support its aviation industry", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "并列结构", href: "/grammar/chapter-13.html#parallel" }, { label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" }],
    source: "It will be the world’s largest market for new planes over the next 20 years ... Beijing will make sure there is unlimited capital available for the industry as it develops."
  },
  {
    chinese: "波音和空客长期受到生产延误与创新不足的困扰。",
    answer: "Boeing and Airbus have long been troubled by production delays and a lack of innovation.",
    core: "be troubled by",
    meaning: "受到……困扰",
    vocabulary: [
      { word: "production delay", ipa: "/prəˈdʌkʃn dɪˈleɪ/", meaning: "生产延误" },
      { word: "innovation", ipa: "/ˌɪnəˈveɪʃn/", meaning: "创新" },
      { word: "lack", ipa: "/læk/", meaning: "缺乏" }
    ],
    keywords: "波音和空客 Boeing and Airbus · 长期 have long · 受到困扰 been troubled by · 生产延误 production delays · 创新不足 a lack of innovation",
    frame: "... have long been troubled by ... and ...",
    note: "have been troubled 是现在完成时的被动语态，表示问题持续至今。",
    analysis: "并列主语 Boeing and Airbus 搭配 have；by 后接两个并列的困扰来源。",
    syntaxDiagram: { label: "句子结构图", note: "现在完成时被动语态", parts: [
      { type: "subject", mark: "S", label: "并列主语", tokens: [{ text: "Boeing and Airbus", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "have long been troubled by", kind: "verb" }] },
      { type: "object", mark: "O", label: "介词宾语", tokens: [{ text: "production delays", kind: "noun" }, { text: "and a lack of innovation", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "完成时", href: "/grammar/chapter-15.html#perfect" }, { label: "被动语态", href: "/grammar/chapter-16.html#state" }],
    source: "Both companies have been plagued by production delays. Likewise, there are few signs of new models, let alone innovations in electric or supersonic planes."
  },
  {
    chinese: "西方不能失去这一关键产业，因此必须尽快采取行动。",
    answer: "The West cannot lose this critical industry, so it must act as soon as possible.",
    core: "as soon as possible",
    meaning: "尽快",
    vocabulary: [
      { word: "critical", ipa: "/ˈkrɪtɪkəl/", meaning: "关键的；极其重要的" },
      { word: "lose", ipa: "/luːz/", meaning: "失去" },
      { word: "act", ipa: "/ækt/", meaning: "采取行动" }
    ],
    keywords: "西方 the West · 不能失去 cannot lose · 关键产业 critical industry · 因此 so · 必须行动 must act · 尽快 as soon as possible",
    frame: "The West cannot lose ..., so it must act ...",
    note: "so 连接原因和结果；must 后接动词原形。",
    analysis: "分句 A 说明不能承受的损失；so 引出分句 B 的必要行动。",
    syntaxDiagram: { label: "句子结构图", note: "so 连接因果并列句", mainLabel: "原因", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The West", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "cannot lose", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "this critical industry", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "结果", relation: "so · 因此", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "it", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "must act", kind: "verb" }] },
      { type: "object", mark: "A", label: "状语", tokens: [{ text: "as soon as possible", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "因果关系", href: "/grammar/chapter-13.html#logic" }, { label: "情态动词", href: "/grammar/chapter-08.html#modal" }],
    source: "The West can’t afford to cede control of such a critical industry ... Whatever the solution is, the West needs to start on it soon."
  }
];

const december1Exercises = [
  {
    chinese: "西班牙选民结束了桑切斯长达八年的执政。",
    answer: "Spanish voters ended Sánchez's eight years in power.",
    core: "end ... years in power",
    meaning: "结束……年的执政",
    vocabulary: [
      { word: "voter", ipa: "/ˈvoʊtər/", meaning: "选民" },
      { word: "end", ipa: "/end/", meaning: "结束" },
      { word: "in power", ipa: "/ɪn ˈpaʊər/", meaning: "执政；掌权" }
    ],
    keywords: "西班牙选民 Spanish voters · 结束了 ended · 桑切斯的 Sánchez's · 八年执政 eight years in power",
    frame: "... voters ended ... years in power.",
    note: "一般过去时概括已经结束的选举结果；所有格说明是谁执政。",
    analysis: "这是标准 SVO：Spanish voters（S）+ ended（V）+ Sánchez's eight years in power（O）。",
    syntaxDiagram: { label: "句子结构图", note: "简单句 · SVO", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Spanish voters", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "ended", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "Sánchez's eight years in power", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "五种基本句型", href: "/grammar/chapter-09.html#five" }, { label: "一般过去时", href: "/grammar/chapter-15.html#past" }],
    source: "On November 29th Spain voted to move firmly to the right, ending eight years of government by Mr Sánchez."
  },
  {
    chinese: "人民党与呼声党合计拥有足够席位，可以组成多数政府。",
    answer: "The PP and Vox have enough seats to form a majority government.",
    core: "enough ... to ...",
    meaning: "有足够的……做……",
    vocabulary: [
      { word: "seat", ipa: "/siːt/", meaning: "议席" },
      { word: "form", ipa: "/fɔːrm/", meaning: "组成；组建" },
      { word: "majority", ipa: "/məˈdʒɔːrəti/", meaning: "多数" }
    ],
    keywords: "人民党与呼声党 the PP and Vox · 拥有 have · 足够席位 enough seats · 组成 to form · 多数政府 a majority government",
    frame: "... have enough ... to form ...",
    note: "enough + 名词 + to do 表示数量足以完成某事。",
    analysis: "主干是 The PP and Vox + have + enough seats；to form... 说明这些席位能够实现的结果。",
    syntaxDiagram: { label: "句子结构图", note: "SVO · 不定式说明结果", parts: [
      { type: "subject", mark: "S", label: "并列主语", tokens: [{ text: "The PP and Vox", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "have", kind: "verb" }] },
      { type: "object", mark: "O+C", label: "宾语 + 补充", tokens: [{ text: "enough seats", kind: "noun" }, { text: "to form a majority government", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" }, { label: "主谓一致", href: "/grammar/chapter-08.html#agreement" }],
    source: "If, as seems certain, those parties enter a coalition, they will have a clear majority in parliament’s 350-seat lower house."
  },
  {
    chinese: "人民党需要依靠呼声党，这使西班牙进入未知领域。",
    answer: "The PP must depend on Vox, which takes Spain into unknown territory.",
    core: "depend on",
    meaning: "依靠；依赖",
    vocabulary: [
      { word: "depend", ipa: "/dɪˈpend/", meaning: "依靠；依赖" },
      { word: "territory", ipa: "/ˈterətɔːri/", meaning: "领域；局面" },
      { word: "unknown", ipa: "/ˌʌnˈnoʊn/", meaning: "未知的" }
    ],
    keywords: "人民党 the PP · 必须依靠 must depend on · 呼声党 Vox · 这 which · 使西班牙进入 takes Spain into · 未知领域 unknown territory",
    frame: "... must depend on ..., which takes ... into ...",
    note: "which 引出非限制性定语从句，补充说明前面整个事实的结果。",
    analysis: "主句是 The PP + must depend on + Vox；which 从句以整个主句事实为先行内容。",
    syntaxDiagram: { label: "句子结构图", note: "which 补充说明结果", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The PP", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "must depend on", kind: "verb" }] },
      { type: "object", mark: "O", label: "介词宾语", tokens: [{ text: "Vox", kind: "noun" }] }
    ], branches: [{ kind: "embedded", label: "which · 补充从句", relation: "说明前述事实的结果", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "which", kind: "link" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "takes", kind: "verb" }] },
      { type: "object", mark: "O+A", label: "宾语 + 方向", tokens: [{ text: "Spain", kind: "noun" }, { text: "into unknown territory", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "定语从句", href: "/grammar/chapter-12.html#relative" }, { label: "介词搭配", href: "/grammar/chapter-06.html#phrase" }],
    source: "Their dependence on Vox to reach a majority means the country is moving into the unknown."
  },
  {
    chinese: "两党都想收紧移民管控，但在具体方法上存在分歧。",
    answer: "Both parties want tighter immigration controls, but they disagree on the methods.",
    core: "disagree on",
    meaning: "在……问题上有分歧",
    vocabulary: [
      { word: "immigration", ipa: "/ˌɪmɪˈɡreɪʃn/", meaning: "移民" },
      { word: "tighter", ipa: "/ˈtaɪtər/", meaning: "更严格的" },
      { word: "method", ipa: "/ˈmeθəd/", meaning: "方法" }
    ],
    keywords: "两党 both parties · 想要 want · 更严格的移民管控 tighter immigration controls · 但是 but · 有分歧 disagree · 方法上 on the methods",
    frame: "Both parties want ..., but they disagree on ...",
    note: "but 连接共同目标与具体分歧；disagree on 后接争议事项。",
    analysis: "分句 A 是 Both parties + want + controls；分句 B 是 they + disagree on + the methods。",
    syntaxDiagram: { label: "句子结构图", note: "but 连接共识与分歧", mainLabel: "共识", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Both parties", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "want", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "tighter immigration controls", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "分歧", relation: "but · 转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "they", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "disagree on", kind: "verb" }] },
      { type: "object", mark: "O", label: "介词宾语", tokens: [{ text: "the methods", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "并列与转折", href: "/grammar/chapter-13.html#logic" }, { label: "介词搭配", href: "/grammar/chapter-06.html#phrase" }],
    source: "The PP and Vox agree on tightening controls on immigration ... though not by how much or with what methods."
  },
  {
    chinese: "新政府必须在减税、国防开支和住房建设之间取得平衡。",
    answer: "The new government must balance tax cuts, defence spending and housebuilding.",
    core: "balance ...",
    meaning: "平衡……",
    vocabulary: [
      { word: "tax cut", ipa: "/ˈtæks kʌt/", meaning: "减税" },
      { word: "defence spending", ipa: "/dɪˈfens ˌspendɪŋ/", meaning: "国防开支" },
      { word: "housebuilding", ipa: "/ˈhaʊsˌbɪldɪŋ/", meaning: "住房建设" }
    ],
    keywords: "新政府 the new government · 必须平衡 must balance · 减税 tax cuts · 国防开支 defence spending · 住房建设 housebuilding",
    frame: "The new government must balance ..., ... and ...",
    note: "must 后接动词原形；三个名词短语并列作宾语。",
    analysis: "这是 SVO：The new government + must balance + 三个并列宾语。",
    syntaxDiagram: { label: "句子结构图", note: "简单句 · 三项并列宾语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The new government", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "must balance", kind: "verb" }] },
      { type: "object", mark: "O", label: "并列宾语", tokens: [{ text: "tax cuts", kind: "noun" }, { text: "defence spending", kind: "noun" }, { text: "and housebuilding", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "情态动词", href: "/grammar/chapter-08.html#modal" }, { label: "并列结构", href: "/grammar/chapter-13.html#parallel" }],
    source: "It will be a balancing act ... The PP wants to cut taxes ... But it is committed to spending more on defence ... Mr Feijóo has pledged to build 1m homes in four years."
  },
  {
    chinese: "桑切斯可能继续领导社会党，但地方选举将决定他的政治前途。",
    answer: "Sánchez may continue to lead the Socialist Party, but local elections will decide his political future.",
    core: "continue to",
    meaning: "继续做……",
    vocabulary: [
      { word: "continue", ipa: "/kənˈtɪnjuː/", meaning: "继续" },
      { word: "local election", ipa: "/ˈloʊkəl ɪˈlekʃn/", meaning: "地方选举" },
      { word: "political future", ipa: "/pəˈlɪtɪkəl ˈfjuːtʃər/", meaning: "政治前途" }
    ],
    keywords: "桑切斯 Sánchez · 可能继续 may continue to · 领导社会党 lead the Socialist Party · 但是 but · 地方选举 local elections · 将决定 will decide · 政治前途 his political future",
    frame: "... may continue to ..., but ... will decide ...",
    note: "may 表示可能，will 表示未来结果；but 连接暂时状态与后续考验。",
    analysis: "两组 SVO：Sánchez + may continue to lead + the party；local elections + will decide + his future。",
    syntaxDiagram: { label: "句子结构图", note: "but 连接现在可能与未来考验", mainLabel: "当前", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Sánchez", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "may continue to lead", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the Socialist Party", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "未来", relation: "but · 转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "local elections", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "will decide", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "his political future", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "情态动词", href: "/grammar/chapter-08.html#modal" }, { label: "并列与转折", href: "/grammar/chapter-13.html#logic" }],
    source: "Mr Sánchez seems unlikely to follow the example of past Socialist leaders, who resigned as party leader after losing an election ... regional and local elections, scheduled for May."
  }
];

const november30Exercises = [
  {
    chinese: "Anthropic 成立不足六年，估值却已经超过一万亿美元。",
    answer: "Anthropic is less than six years old, yet it is already worth more than one trillion dollars.",
    core: "be worth more than",
    meaning: "价值超过……",
    vocabulary: [
      { word: "worth", ipa: "/wɜːrθ/", meaning: "价值……的" },
      { word: "trillion", ipa: "/ˈtrɪljən/", meaning: "万亿" },
      { word: "already", ipa: "/ɔːlˈredi/", meaning: "已经" }
    ],
    keywords: "成立不足六年 less than six years old · 却 yet · 已经 already · 价值超过 is worth more than · 一万亿美元 one trillion dollars",
    frame: "... is less than ... old, yet it is already worth more than ...",
    note: "yet 连接两个形成反差的分句；be worth 表示‘价值为’。",
    analysis: "找谓语：is / is，两套主系表骨架。yet 把‘公司很年轻’与‘估值极高’连接成转折。",
    syntaxDiagram: { label: "句子结构图", note: "yet 连接转折并列句", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Anthropic", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "is", kind: "verb" }] },
      { type: "object", mark: "P", label: "表语", tokens: [{ text: "less than six years old", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "yet · 转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "it", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "is", kind: "verb" }] },
      { type: "object", mark: "P", label: "表语", tokens: [{ text: "already worth more than one trillion dollars", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "并列与转折", href: "/grammar/chapter-13.html#logic" }, { label: "主系表", href: "/grammar/chapter-09.html#linking" }],
    source: "Anthropic is not even six years old, but the company has already pulled off the biggest listing ever and is worth over $1trn."
  },
  {
    chinese: "东印度公司是历史上与 Anthropic 最接近的参照物。",
    answer: "The East India Company may be the closest historical parallel to Anthropic.",
    core: "a parallel to",
    meaning: "与……相似的事物；参照物",
    vocabulary: [
      { word: "historical", ipa: "/hɪˈstɔːrɪkəl/", meaning: "历史上的" },
      { word: "parallel", ipa: "/ˈpærəlel/", meaning: "相似之处；参照物" },
      { word: "closest", ipa: "/ˈkloʊsɪst/", meaning: "最接近的" }
    ],
    keywords: "东印度公司 the East India Company · 可能是 may be · 历史上最接近的 the closest historical · 参照物 parallel · 与Anthropic to Anthropic",
    frame: "... may be the closest historical parallel to ...",
    note: "may be 表示较谨慎的判断；parallel to 是固定搭配。",
    analysis: "这是主系表结构：The East India Company（S）+ may be（V）+ the closest historical parallel（P）；to Anthropic 说明比较对象。",
    syntaxDiagram: { label: "句子结构图", note: "简单句 · SVP", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The East India Company", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "may be", kind: "verb" }] },
      { type: "object", mark: "P", label: "表语", tokens: [{ text: "the closest historical parallel", kind: "noun" }, { text: "to Anthropic", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "主系表", href: "/grammar/chapter-09.html#linking" }, { label: "介词短语", href: "/grammar/chapter-06.html#phrase" }],
    source: "Perhaps the closest historical parallel, then, is the East India Company (EIC)."
  },
  {
    chinese: "这家公司不仅征税，还控制着一支庞大的军队。",
    answer: "The company not only collected taxes but also controlled a huge army.",
    core: "not only ... but also ...",
    meaning: "不但……而且……",
    vocabulary: [
      { word: "collect", ipa: "/kəˈlekt/", meaning: "征收；收集" },
      { word: "tax", ipa: "/tæks/", meaning: "税；税款" },
      { word: "army", ipa: "/ˈɑːrmi/", meaning: "军队" }
    ],
    keywords: "这家公司 the company · 不仅 not only · 征税 collected taxes · 而且 but also · 控制 controlled · 庞大的军队 a huge army",
    frame: "The company not only ... but also ...",
    note: "not only 与 but also 连接两个地位相同的过去时谓语。",
    analysis: "主语是 The company；collected taxes 与 controlled a huge army 是两组并列的谓宾结构。",
    syntaxDiagram: { label: "句子结构图", note: "not only ... but also ... 并列谓语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The company", kind: "noun" }] },
      { type: "verb", mark: "V1", label: "谓语 A", tokens: [{ text: "not only collected", kind: "verb" }] },
      { type: "object", mark: "O1", label: "宾语 A", tokens: [{ text: "taxes", kind: "noun" }] },
      { type: "verb", mark: "V2", label: "谓语 B", tokens: [{ text: "but also controlled", kind: "verb" }] },
      { type: "object", mark: "O2", label: "宾语 B", tokens: [{ text: "a huge army", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "并列结构", href: "/grammar/chapter-13.html#parallel" }, { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }],
    source: "It collected taxes and controlled an army twice the size of the British one."
  },
  {
    chinese: "东印度公司滥用权力后，英国政府逐步收回了它的权力。",
    answer: "After the EIC abused its power, the British government gradually took its powers away.",
    core: "take ... away",
    meaning: "拿走；收回……",
    vocabulary: [
      { word: "abuse", ipa: "/əˈbjuːz/", meaning: "滥用" },
      { word: "gradually", ipa: "/ˈɡrædʒuəli/", meaning: "逐步地" },
      { word: "government", ipa: "/ˈɡʌvərnmənt/", meaning: "政府" }
    ],
    keywords: "在……之后 after · 滥用权力 abused its power · 英国政府 the British government · 逐步 gradually · 收回 took ... away · 它的权力 its powers",
    frame: "After ... abused ..., ... gradually took ... away.",
    note: "after 引出时间状语从句；take sth away 表示‘拿走、收回某物’。",
    analysis: "找谓语：abused / took，两套骨架。主句是 the British government + took + its powers away；after 从句交代先发生的原因背景。",
    syntaxDiagram: { label: "句子结构图", note: "after 时间状语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "the British government", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "gradually took", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "its powers away", kind: "noun" }] }
    ], branches: [{ kind: "embedded", label: "after · 时间从句", relation: "说明先发生的事情", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "the EIC", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "abused", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "its power", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "短语动词", href: "/grammar/chapter-06.html#phrase" }],
    source: "But the British government slowly took away its powers by reforming corporate governance in 1773, imposing state officials on the board in 1784 and taking over the EIC’s territories and army in 1858."
  },
  {
    chinese: "两家公司都拥有巨大权力，却无法完全控制自己的代理人。",
    answer: "Both companies have enormous power, but they cannot fully control their agents.",
    core: "both ...",
    meaning: "两者都……",
    vocabulary: [
      { word: "enormous", ipa: "/ɪˈnɔːrməs/", meaning: "巨大的" },
      { word: "control", ipa: "/kənˈtroʊl/", meaning: "控制" },
      { word: "agent", ipa: "/ˈeɪdʒənt/", meaning: "代理人；智能体" }
    ],
    keywords: "两家公司 both companies · 拥有 have · 巨大权力 enormous power · 但是 but · 无法完全控制 cannot fully control · 代理人 their agents",
    frame: "Both ... have ..., but they cannot fully control ...",
    note: "both 修饰复数主语；but 连接事实与限制。",
    analysis: "两个分句都是 SVO：Both companies + have + enormous power；they + cannot control + their agents。",
    syntaxDiagram: { label: "句子结构图", note: "but 连接两个并列分句", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Both companies", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "have", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "enormous power", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "but · 转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "they", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "cannot fully control", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "their agents", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "并列与转折", href: "/grammar/chapter-13.html#logic" }, { label: "情态动词", href: "/grammar/chapter-08.html#modal" }],
    source: "For both companies share a design flaw: enormous power with an enormous principal-agent problem."
  },
  {
    chinese: "如果人工智能造成严重事故，美国政府很可能会出手干预。",
    answer: "If AI causes a serious accident, the American government will probably step in.",
    core: "step in",
    meaning: "介入；出手干预",
    vocabulary: [
      { word: "accident", ipa: "/ˈæksɪdənt/", meaning: "事故" },
      { word: "probably", ipa: "/ˈprɑːbəbli/", meaning: "很可能" },
      { word: "step in", ipa: "/step ɪn/", meaning: "介入；干预" }
    ],
    keywords: "如果 if · 人工智能 AI · 造成 causes · 严重事故 a serious accident · 美国政府 the American government · 很可能 will probably · 出手干预 step in",
    frame: "If ... causes ..., ... will probably step in.",
    note: "真实条件句中，if 从句用一般现在时，主句用 will 表示可能结果。",
    analysis: "if 从句是 AI + causes + a serious accident；主句是 the American government + will step in。",
    syntaxDiagram: { label: "句子结构图", note: "if 条件状语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "the American government", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "will probably step in", kind: "verb" }] }
    ], branches: [{ kind: "embedded", label: "if · 条件从句", relation: "说明政府干预的条件", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "AI", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "causes", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "a serious accident", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "条件状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "情态动词", href: "/grammar/chapter-08.html#modal" }],
    source: "Is there any doubt that Uncle Sam will step in if one of Anthropic’s agents causes a power outage or a nuclear accident?"
  }
];

const november28Exercises = [
  {
    chinese: "人工智能能解决复杂问题，但机器人仍难以完成简单的体力任务。",
    answer: "AI can solve complex problems, but robots still struggle with simple physical tasks.",
    core: "struggle with",
    meaning: "难以应付……",
    vocabulary: [
      { word: "complex", ipa: "/kəmˈpleks/", meaning: "复杂的" },
      { word: "struggle", ipa: "/ˈstrʌɡl/", meaning: "艰难应对" },
      { word: "physical", ipa: "/ˈfɪzɪkəl/", meaning: "身体的；体力的" }
    ],
    keywords: "人工智能 AI · 能解决 can solve · 复杂问题 complex problems · 但是 but · 机器人 robots · 仍难以完成 still struggle with · 简单体力任务 simple physical tasks",
    frame: "AI can solve ..., but robots still struggle with ...",
    note: "but 连接能力上的鲜明对比；struggle with 后接困难的事情。",
    analysis: "分句 A 是 AI + can solve + complex problems；分句 B 是 robots + struggle with + simple physical tasks。",
    syntaxDiagram: { label: "句子结构图", note: "but 连接对比并列句", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "AI", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "can solve", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "complex problems", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "but · 对比", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "robots", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "still struggle with", kind: "verb" }] },
      { type: "object", mark: "O", label: "介词宾语", tokens: [{ text: "simple physical tasks", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "并列与转折", href: "/grammar/chapter-13.html#logic" }, { label: "情态动词", href: "/grammar/chapter-08.html#modal" }],
    source: "Large language models ... may have helped prove the Riemann hypothesis ... but their cousins in the physical world still struggle to fold a bedsheet."
  },
  {
    chinese: "机器人能力正在快速提高，而硬件价格正在大幅下降。",
    answer: "Robots are improving quickly, while hardware prices are falling sharply.",
    core: "while ...",
    meaning: "与此同时；而……",
    vocabulary: [
      { word: "improve", ipa: "/ɪmˈpruːv/", meaning: "提高；改善" },
      { word: "hardware", ipa: "/ˈhɑːrdwer/", meaning: "硬件" },
      { word: "sharply", ipa: "/ˈʃɑːrpli/", meaning: "急剧地" }
    ],
    keywords: "机器人 robots · 正在快速提高 are improving quickly · 而 while · 硬件价格 hardware prices · 正在大幅下降 are falling sharply",
    frame: "... are improving quickly, while ... are falling sharply.",
    note: "while 连接两个同时发生、方向相反的变化；两边都用现在进行时。",
    analysis: "两套骨架分别是 Robots + are improving 和 hardware prices + are falling；副词说明变化速度。",
    syntaxDiagram: { label: "句子结构图", note: "while 连接两个同步变化", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Robots", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "are improving quickly", kind: "verb" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "while · 同时对照", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "hardware prices", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "are falling sharply", kind: "verb" }] }
    ] }] },
    grammarLinks: [{ label: "并列与对照", href: "/grammar/chapter-13.html#logic" }, { label: "进行时", href: "/grammar/chapter-15.html#continuous" }],
    source: "General-purpose robots are getting better, fast ... And hardware prices are cratering."
  },
  {
    chinese: "人工智能提供大脑，机器人身体提供与之配套的体力。",
    answer: "AI provides the brains, and a robotic body provides the matching strength.",
    core: "provide ...",
    meaning: "提供……",
    vocabulary: [
      { word: "provide", ipa: "/prəˈvaɪd/", meaning: "提供" },
      { word: "robotic", ipa: "/roʊˈbɑːtɪk/", meaning: "机器人的" },
      { word: "strength", ipa: "/streŋθ/", meaning: "力量；体力" }
    ],
    keywords: "人工智能 AI · 提供 provides · 大脑 the brains · 机器人身体 a robotic body · 配套的体力 the matching strength",
    frame: "AI provides ..., and a robotic body provides ...",
    note: "and 连接两个结构相同的 SVO 分句；两个主语都是单数，所以用 provides。",
    analysis: "两个分句形成平行结构：AI / a robotic body 是主语，provides 是谓语，后面分别接宾语。",
    syntaxDiagram: { label: "句子结构图", note: "and 连接平行 SVO", mainLabel: "分句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "AI", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "provides", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the brains", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "分句 B", relation: "and · 并列", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "a robotic body", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "provides", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the matching strength", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "并列结构", href: "/grammar/chapter-13.html#parallel" }, { label: "主谓一致", href: "/grammar/chapter-08.html#agreement" }],
    source: "AI will bring the brains ... A robotic body will bring the accompanying brawn."
  },
  {
    chinese: "未来五到十五年，首批人形机器人可能会进入美国家庭。",
    answer: "The first humanoid robots could enter American homes within five to fifteen years.",
    core: "within ... years",
    meaning: "在……年之内",
    vocabulary: [
      { word: "humanoid", ipa: "/ˈhjuːmənɔɪd/", meaning: "人形机器人" },
      { word: "enter", ipa: "/ˈentər/", meaning: "进入" },
      { word: "within", ipa: "/wɪˈðɪn/", meaning: "在……之内" }
    ],
    keywords: "首批 the first · 人形机器人 humanoid robots · 可能 could · 进入 enter · 美国家庭 American homes · 未来五到十五年内 within five to fifteen years",
    frame: "The first ... could enter ... within ... years.",
    note: "could 表示可能性，后接动词原形；within 表示不超过某段时间。",
    analysis: "这是 SVO：The first humanoid robots（S）+ could enter（V）+ American homes（O）；时间状语放在句末。",
    syntaxDiagram: { label: "句子结构图", note: "简单句 · SVO", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The first humanoid robots", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "could enter", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "American homes", kind: "noun" }] },
      { type: "object", mark: "A", label: "时间状语", tokens: [{ text: "within five to fifteen years", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "情态动词", href: "/grammar/chapter-08.html#modal" }, { label: "状语的位置", href: "/grammar/chapter-07.html#adverb" }],
    source: "The first million humanoids could hit American laundry rooms and kitchens within the next 5 to 15 years, forecasters reckon."
  },
  {
    chinese: "机器人不仅会冲击办公室工作，也会冲击许多蓝领工作。",
    answer: "Robots will disrupt not only office work but also many blue-collar jobs.",
    core: "not only ... but also ...",
    meaning: "不但……而且……",
    vocabulary: [
      { word: "disrupt", ipa: "/dɪsˈrʌpt/", meaning: "扰乱；冲击" },
      { word: "office work", ipa: "/ˈɔːfɪs wɜːrk/", meaning: "办公室工作" },
      { word: "blue-collar", ipa: "/ˌbluː ˈkɑːlər/", meaning: "蓝领的" }
    ],
    keywords: "机器人 robots · 将冲击 will disrupt · 不仅 not only · 办公室工作 office work · 而且 but also · 蓝领工作 blue-collar jobs",
    frame: "Robots will disrupt not only ... but also ...",
    note: "not only ... but also ... 在这里连接两个并列宾语。",
    analysis: "主干是 Robots + will disrupt；office work 与 many blue-collar jobs 是由固定结构连接的并列宾语。",
    syntaxDiagram: { label: "句子结构图", note: "SVO · 并列宾语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Robots", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "will disrupt", kind: "verb" }] },
      { type: "object", mark: "O", label: "并列宾语", tokens: [{ text: "not only office work", kind: "noun" }, { text: "but also many blue-collar jobs", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "并列结构", href: "/grammar/chapter-13.html#parallel" }, { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }],
    source: "At a minimum, robots invert one of the laziest presumptions in today’s AI conversation: that only cognitive work will be disrupted."
  },
  {
    chinese: "机器人可能让许多商品更便宜，但也可能使社会更加不平等。",
    answer: "Robots may make many goods cheaper, but they may also make society more unequal.",
    core: "make ... + adjective",
    meaning: "使……变得……",
    vocabulary: [
      { word: "goods", ipa: "/ɡʊdz/", meaning: "商品" },
      { word: "cheaper", ipa: "/ˈtʃiːpər/", meaning: "更便宜的" },
      { word: "unequal", ipa: "/ʌnˈiːkwəl/", meaning: "不平等的" }
    ],
    keywords: "机器人 robots · 可能 may · 让许多商品 make many goods · 更便宜 cheaper · 但是 but · 也可能 may also · 使社会 make society · 更不平等 more unequal",
    frame: "Robots may make ... cheaper, but they may also make ... more unequal.",
    note: "make + 宾语 + 形容词表示‘使……变得……’；but 连接两种相反结果。",
    analysis: "两个分句都使用 make 的 SVOC 结构：many goods / society 是宾语，cheaper / more unequal 是宾补。",
    syntaxDiagram: { label: "句子结构图", note: "but 连接两组 SVOC", mainLabel: "结果 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Robots", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "may make", kind: "verb" }] },
      { type: "object", mark: "O+C", label: "宾语 + 宾补", tokens: [{ text: "many goods", kind: "noun" }, { text: "cheaper", kind: "marker" }] }
    ], branches: [{ kind: "parallel", label: "结果 B", relation: "but · 转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "they", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "may also make", kind: "verb" }] },
      { type: "object", mark: "O+C", label: "宾语 + 宾补", tokens: [{ text: "society", kind: "noun" }, { text: "more unequal", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "宾语补足语", href: "/grammar/chapter-09.html#object-complement" }, { label: "并列与转折", href: "/grammar/chapter-13.html#logic" }],
    source: "Many more goods and services would go the way of the T-shirt, as mass production makes them abundant ... An alternative is a highly unequal economy."
  }
];

const november27Exercises = [
  {
    chinese: "深圳峰会几乎没有取得成果，却释放了一个令人不安的信号。",
    answer: "The Shenzhen summit achieved little, but it sent a sinister message.",
    core: "send a message",
    meaning: "释放信号；传递信息",
    vocabulary: [
      { word: "summit", ipa: "/ˈsʌmɪt/", meaning: "峰会" },
      { word: "achieve", ipa: "/əˈtʃiːv/", meaning: "取得；实现" },
      { word: "sinister", ipa: "/ˈsɪnɪstər/", meaning: "不祥的；令人不安的" }
    ],
    keywords: "深圳峰会 the Shenzhen summit · 几乎没有取得成果 achieved little · 但是 but · 释放了信号 sent a message · 令人不安的 sinister",
    frame: "The ... achieved little, but it sent a ... message.",
    note: "but连接两个转折分句；achieved和sent都用一般过去时描述峰会结果。",
    analysis: "找谓语：achieved / sent，两套骨架。分句A是The Shenzhen summit（S）+ achieved（V）+ little（O）；分句B是it（S）+ sent（V）+ a sinister message（O）。but把‘成果很少’与‘信号强烈’连接成转折。",
    syntaxDiagram: { label: "句子结构图", note: "but连接两个转折并列分句", mainLabel: "主句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The Shenzhen summit", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "achieved", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "little", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "主句 B", relation: "but · 转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "but", kind: "link" }, { text: "it", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "sent", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "a sinister message", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "并列与转折", href: "/grammar/chapter-13.html#logic" }, { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }],
    source: "Nothing of significance was agreed. But the meeting itself sent a sinister message."
  },
  {
    chinese: "卡尼呼吁中等强国合作，摆脱对超级大国的危险依赖。",
    answer: "Carney called on middle powers to work together and free themselves from dangerous dependence on great powers.",
    core: "call on ... to ...",
    meaning: "呼吁……做……",
    vocabulary: [
      { word: "middle power", ipa: "/ˌmɪdl ˈpaʊər/", meaning: "中等强国" },
      { word: "dependence", ipa: "/dɪˈpendəns/", meaning: "依赖" },
      { word: "free", ipa: "/friː/", meaning: "使摆脱" }
    ],
    keywords: "卡尼 Carney · 呼吁 called on · 中等强国 middle powers · 合作 work together · 摆脱 free themselves from · 危险依赖 dangerous dependence",
    frame: "... called on ... to ... and ...",
    note: "call on sb to do表示‘呼吁某人做某事’；work和free是由and连接的并列动作。",
    analysis: "找完整谓语：called；to work和(to) free是并列不定式。主干是Carney（S）+ called on（V）+ middle powers（O）；两个不定式说明他呼吁它们做什么。",
    syntaxDiagram: { label: "句子结构图", note: "call on + 宾语 + 并列不定式", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Carney", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "called on", kind: "verb" }] },
      { type: "object", mark: "O+C", label: "宾语 + 补充动作", tokens: [{ text: "middle powers", kind: "noun" }, { text: "to work together", kind: "marker" }, { text: "and free themselves from ...", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" }, { label: "并列结构", href: "/grammar/chapter-13.html#parallel" }],
    source: "Mark Carney ... used his landmark speech in Davos ... to appeal for ‘middle powers’ to work together — in an effort to free themselves from dangerous dependence on predatory great powers."
  },
  {
    chinese: "加拿大正通过新的贸易与防务伙伴关系把这一计划变成现实。",
    answer: "Canada is turning this plan into reality through new trade and defence partnerships.",
    core: "turn ... into reality",
    meaning: "把……变成现实",
    vocabulary: [
      { word: "reality", ipa: "/riˈæləti/", meaning: "现实" },
      { word: "defence", ipa: "/dɪˈfens/", meaning: "防务；国防" },
      { word: "partnership", ipa: "/ˈpɑːrtnərʃɪp/", meaning: "伙伴关系" }
    ],
    keywords: "加拿大 Canada · 正在把 is turning · 这项计划 this plan · 变成现实 into reality · 通过 through · 贸易与防务伙伴关系 trade and defence partnerships",
    frame: "... is turning ... into reality through ...",
    note: "turn sth into reality表示‘把某事变成现实’；through说明实现计划的方式。",
    analysis: "这是SVO结构：Canada（S）+ is turning（V）+ this plan（O）。into reality补充变化结果，through...说明实现计划的途径。",
    syntaxDiagram: { label: "句子结构图", note: "SVO · 结果与方式", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Canada", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "is turning", kind: "verb" }] },
      { type: "object", mark: "O+A", label: "宾语 + 补充", tokens: [{ text: "this plan", kind: "noun" }, { text: "into reality", kind: "marker" }, { text: "through new trade and defence partnerships", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "五种基本句型", href: "/grammar/chapter-09.html#five" }, { label: "介词短语", href: "/grammar/chapter-06.html#phrase" }],
    source: "Since Davos, Carney has been busy trying to turn his middle powers plan into reality."
  },
  {
    chinese: "中等强国仍然高度依赖美国技术和中国供应链。",
    answer: "Middle powers still depend heavily on American technology and Chinese supply chains.",
    core: "depend heavily on",
    meaning: "高度依赖……",
    vocabulary: [
      { word: "heavily", ipa: "/ˈhevɪli/", meaning: "在很大程度上；严重地" },
      { word: "technology", ipa: "/tekˈnɑːlədʒi/", meaning: "技术" },
      { word: "supply chain", ipa: "/səˈplaɪ tʃeɪn/", meaning: "供应链" }
    ],
    keywords: "中等强国 middle powers · 仍然 still · 高度依赖 depend heavily on · 美国技术 American technology · 中国供应链 Chinese supply chains",
    frame: "... still depend heavily on ... and ...",
    note: "depend on是固定搭配；American technology和Chinese supply chains是并列宾语。",
    analysis: "主干是Middle powers（S）+ depend（V）。heavily修饰依赖程度；on后接两个由and连接的并列对象。",
    syntaxDiagram: { label: "句子结构图", note: "SV · 介词后接并列对象", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Middle powers", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "still depend heavily on", kind: "verb" }] },
      { type: "object", mark: "O", label: "介词宾语", tokens: [{ text: "American technology", kind: "noun" }, { text: "and Chinese supply chains", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "介词搭配", href: "/grammar/chapter-06.html#phrase" }, { label: "并列结构", href: "/grammar/chapter-13.html#parallel" }],
    source: "Middle powers such as the Europeans, Canadians, Australians and others are already highly dependent on US technology."
  },
  {
    chinese: "转向可再生能源可以减少对美国的依赖，却会造成对中国的依赖。",
    answer: "Moving towards renewable energy can reduce dependence on the US but create dependence on China.",
    core: "reduce dependence on",
    meaning: "减少对……的依赖",
    vocabulary: [
      { word: "renewable", ipa: "/rɪˈnuːəbl/", meaning: "可再生的" },
      { word: "reduce", ipa: "/rɪˈduːs/", meaning: "减少" },
      { word: "create", ipa: "/kriˈeɪt/", meaning: "造成；产生" }
    ],
    keywords: "转向 moving towards · 可再生能源 renewable energy · 可以减少 can reduce · 对美国的依赖 dependence on the US · 却 but · 造成对中国的依赖 create dependence on China",
    frame: "Moving towards ... can reduce ... but create ...",
    note: "动名词短语作主语；can同时支配reduce和create两个由but连接的动作。",
    analysis: "主语是Moving towards renewable energy。谓语是can reduce和(can) create，二者共用情态动词can；but突出摆脱一种依赖却产生另一种依赖。",
    syntaxDiagram: { label: "句子结构图", note: "动名词主语 · but连接并列谓语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Moving towards renewable energy", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语 A", tokens: [{ text: "can reduce", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "dependence on the US", kind: "noun" }] }
    ], branches: [{ kind: "parallel", label: "并列谓语 B", relation: "but · 转折", parts: [
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "but create", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "dependence on China", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "非谓语作主语", href: "/grammar/chapter-14.html#subject" }, { label: "并列与转折", href: "/grammar/chapter-13.html#logic" }],
    source: "The best way of alleviating that dependence is to move towards renewable energy. But any such shift then creates a dependence on China."
  },
  {
    chinese: "如果中等强国无法形成统一声音，它们就很难在谈判桌上占有一席之地。",
    answer: "If middle powers cannot form a united voice, they will struggle to gain a seat at the table.",
    core: "gain a seat at the table",
    meaning: "在谈判或决策中占有一席之地",
    vocabulary: [
      { word: "united", ipa: "/juˈnaɪtɪd/", meaning: "统一的；团结的" },
      { word: "struggle", ipa: "/ˈstrʌɡl/", meaning: "艰难地做；努力" },
      { word: "gain", ipa: "/ɡeɪn/", meaning: "获得" }
    ],
    keywords: "如果 if · 中等强国 middle powers · 无法形成 cannot form · 统一声音 a united voice · 很难 will struggle to · 占有一席之地 gain a seat at the table",
    frame: "If ... cannot form ..., they will struggle to gain ...",
    note: "if从句用一般现在时表达条件，主句用will表示可能结果；struggle to do表示‘艰难地做某事’。",
    analysis: "找谓语：cannot form / will struggle，两套骨架。if把middle powers cannot form a united voice标成条件状语从句；主句是they + will struggle，to gain...说明艰难完成的动作。",
    syntaxDiagram: { label: "句子结构图", note: "if条件状语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "they", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "will struggle", kind: "verb" }] },
      { type: "object", mark: "C", label: "不定式补充", tokens: [{ text: "to gain a seat at the table", kind: "marker" }] }
    ], branches: [{ kind: "embedded", label: "if · 条件从句", relation: "主句发生的条件", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "middle powers", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "cannot form", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "a united voice", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "条件状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" }],
    source: "This kind of fractured representation makes it extremely difficult to create a coherent ‘middle power’ voice in international politics."
  }
];

const november26Exercises = [
  {
    chinese: "随着世界步入2027年，市场观察人士比往常更加担忧。",
    answer: "As the world heads into 2027, market-watchers are more worried than usual.",
    core: "head into",
    meaning: "进入；步入",
    vocabulary: [
      { word: "market-watcher", ipa: "/ˈmɑːrkɪt ˌwɑːtʃər/", meaning: "市场观察人士" },
      { word: "worried", ipa: "/ˈwɜːrid/", meaning: "担忧的" },
      { word: "usual", ipa: "/ˈjuːʒuəl/", meaning: "通常的；往常的" }
    ],
    keywords: "随着 as · 世界 the world · 步入2027年 heads into 2027 · 市场观察人士 market-watchers · 比往常更担忧 more worried than usual",
    frame: "As ... heads into ..., ... are more ... than usual.",
    note: "as引出时间状语从句；more worried than构成比较级。",
    analysis: "找谓语：heads / are，两套骨架。主句是market-watchers（S）+ are（V）+ more worried（P）；as把the world heads into 2027标成时间状语从句。",
    syntaxDiagram: { label: "句子结构图", note: "as时间状语从句 + 比较级", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "market-watchers", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "are", kind: "verb" }] },
      { type: "object", mark: "P", label: "表语", tokens: [{ text: "more worried than usual", kind: "noun" }] }
    ], branches: [{ kind: "embedded", label: "as · 时间从句", relation: "说明主句时间背景", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "the world", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "heads into", kind: "verb" }] },
      { type: "object", mark: "O", label: "介词宾语", tokens: [{ text: "2027", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "程度与比较", href: "/grammar/chapter-07.html#degree" }],
    source: "As the world heads into 2027 market-watchers are more worried than usual."
  },
  {
    chinese: "能源冲击、贸易战和高利率可能不会引发下一场危机。",
    answer: "Energy shocks, trade wars and high interest rates may not cause the next crisis.",
    core: "cause a crisis",
    meaning: "引发危机",
    vocabulary: [
      { word: "energy shock", ipa: "/ˈenərdʒi ʃɑːk/", meaning: "能源冲击" },
      { word: "trade war", ipa: "/ˈtreɪd wɔːr/", meaning: "贸易战" },
      { word: "interest rate", ipa: "/ˈɪntrəst reɪt/", meaning: "利率" }
    ],
    keywords: "能源冲击 energy shocks · 贸易战 trade wars · 高利率 high interest rates · 可能不会 may not · 引发 cause · 下一场危机 the next crisis",
    frame: "..., ... and ... may not cause ...",
    note: "三个名词短语构成并列主语；情态动词may后接not cause。",
    analysis: "这是SVO结构。并列主语由energy shocks、trade wars和high interest rates组成；may not cause是谓语，the next crisis是宾语。",
    syntaxDiagram: { label: "句子结构图", note: "并列主语 · SVO", parts: [
      { type: "subject", mark: "S", label: "并列主语", tokens: [{ text: "Energy shocks, trade wars and high interest rates", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "may not cause", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the next crisis", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "并列结构", href: "/grammar/chapter-13.html#parallel" }, { label: "情态动词", href: "/grammar/chapter-08.html#modal" }],
    source: "Start by considering what probably won’t cause the next crisis."
  },
  {
    chinese: "政府债务和人工智能可能是当今最大的经济风险。",
    answer: "Government debt and artificial intelligence are probably today's biggest economic risks.",
    core: "economic risk",
    meaning: "经济风险",
    vocabulary: [
      { word: "government debt", ipa: "/ˈɡʌvərnmənt det/", meaning: "政府债务" },
      { word: "artificial intelligence", ipa: "/ˌɑːrtɪfɪʃəl ɪnˈtelɪdʒəns/", meaning: "人工智能" },
      { word: "economic", ipa: "/ˌiːkəˈnɑːmɪk/", meaning: "经济的" }
    ],
    keywords: "政府债务 government debt · 人工智能 artificial intelligence · 可能是 are probably · 当今最大的经济风险 today's biggest economic risks",
    frame: "... and ... are probably today's biggest ...",
    note: "两个名词由and连接作复数主语，因此系动词用are。",
    analysis: "这是主系表结构：Government debt and artificial intelligence（S）+ are（V）+ today's biggest economic risks（P）。probably修饰判断语气。",
    syntaxDiagram: { label: "句子结构图", note: "并列主语 · SVP", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Government debt and artificial intelligence", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "are", kind: "verb" }] },
      { type: "object", mark: "P", label: "表语", tokens: [{ text: "probably today's biggest economic risks", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "主系表", href: "/grammar/chapter-09.html#linking" }, { label: "主谓一致", href: "/grammar/chapter-08.html#agreement" }],
    source: "Today’s biggest economic risks are probably government debt and artificial intelligence."
  },
  {
    chinese: "人工智能交易程序可能引发一场突然的全球股市暴跌。",
    answer: "AI trading programs could trigger a sudden global stock-market crash.",
    core: "trigger a crash",
    meaning: "引发暴跌；触发崩盘",
    vocabulary: [
      { word: "trigger", ipa: "/ˈtrɪɡər/", meaning: "触发；引发" },
      { word: "sudden", ipa: "/ˈsʌdn/", meaning: "突然的" },
      { word: "crash", ipa: "/kræʃ/", meaning: "暴跌；崩盘" }
    ],
    keywords: "人工智能交易程序 AI trading programs · 可能 could · 引发 trigger · 突然的 sudden · 全球股市暴跌 global stock-market crash",
    frame: "... could trigger a sudden ... crash.",
    note: "could表示可能性，后接动词原形trigger；多个形容词共同修饰crash。",
    analysis: "这是标准SVO：AI trading programs（S）+ could trigger（V）+ a sudden global stock-market crash（O）。",
    syntaxDiagram: { label: "句子结构图", note: "简单句 · SVO", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "AI trading programs", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "could trigger", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "a sudden global stock-market crash", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "五种基本句型", href: "/grammar/chapter-09.html#five" }, { label: "情态动词", href: "/grammar/chapter-08.html#modal" }],
    source: "One scenario is 1987, when then-novel computerised trading techniques spurred a sharp, unexpected and global stock-market crash."
  },
  {
    chinese: "许多人原以为人工智能会取代数百万白领，但这并没有发生。",
    answer: "Many people expected AI to replace millions of white-collar workers, but this has not happened.",
    core: "expect ... to ...",
    meaning: "预期……会……",
    vocabulary: [
      { word: "replace", ipa: "/rɪˈpleɪs/", meaning: "取代" },
      { word: "white-collar", ipa: "/ˌwaɪt ˈkɑːlər/", meaning: "白领的" },
      { word: "happen", ipa: "/ˈhæpən/", meaning: "发生" }
    ],
    keywords: "许多人 many people · 原以为 expected · 人工智能 AI · 取代 replace · 数百万白领 millions of white-collar workers · 但这并未发生 but this has not happened",
    frame: "Many people expected ... to ..., but this has not happened.",
    note: "expect sb/sth to do表示‘预期……做……’；现在完成时has not happened表示截至现在仍未发生。",
    analysis: "找谓语：expected / has not happened。分句A中AI是expected的宾语，to replace...是宾补；but连接分句B，this概括前面预期的事情。",
    syntaxDiagram: { label: "句子结构图", note: "expect + 宾语 + 不定式宾补", mainLabel: "主句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Many people", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "expected", kind: "verb" }] },
      { type: "object", mark: "O+C", label: "宾语 + 宾补", tokens: [{ text: "AI", kind: "noun" }, { text: "to replace millions of white-collar workers", kind: "marker" }] }
    ], branches: [{ kind: "parallel", label: "主句 B", relation: "but · 现实转折", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "but", kind: "link" }, { text: "this", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "has not happened", kind: "verb" }] }
    ] }] },
    grammarLinks: [{ label: "宾语补足语", href: "/grammar/chapter-09.html#object-complement" }, { label: "完成时", href: "/grammar/chapter-15.html#perfect" }],
    source: "Many people expected AI to have disrupted the labour market by now, with bots putting millions of office-based employees out of work."
  },
  {
    chinese: "下一场经济危机很可能会呈现出独属于自己的形态。",
    answer: "The next economic crash will probably have a form of its own.",
    core: "of one's own",
    meaning: "属于某人或某物自己的",
    vocabulary: [
      { word: "economic crash", ipa: "/ˌiːkəˈnɑːmɪk kræʃ/", meaning: "经济危机；经济崩盘" },
      { word: "form", ipa: "/fɔːrm/", meaning: "形态；形式" },
      { word: "own", ipa: "/oʊn/", meaning: "自己的" }
    ],
    keywords: "下一场经济危机 the next economic crash · 很可能 will probably · 呈现 have · 独属于自己的形态 a form of its own",
    frame: "The next ... will probably have ... of its own.",
    note: "of its own表示‘属于它自己的、独有的’；will probably have表达预测。",
    analysis: "这是SVO结构：The next economic crash（S）+ will probably have（V）+ a form（O）；of its own后置修饰form。",
    syntaxDiagram: { label: "句子结构图", note: "简单句 · 后置修饰", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The next economic crash", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "will probably have", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "a form", kind: "noun" }, { text: "of its own", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "五种基本句型", href: "/grammar/chapter-09.html#five" }, { label: "定语的位置", href: "/grammar/chapter-05.html#position" }],
    source: "The chances are that the next crash ... will be its own creature entirely."
  }
];

const november18Exercises = [
  {
    chinese: "中期选举尘埃落定后，接班特朗普的竞争将开始。",
    answer: "As the dust settles after the midterms, the race to succeed Trump will begin.",
    core: "as the dust settles",
    meaning: "随着尘埃落定",
    vocabulary: [
      { word: "midterm", ipa: "/ˈmɪdtɜːrm/", meaning: "中期选举" },
      { word: "succeed", ipa: "/səkˈsiːd/", meaning: "接替；继任" },
      { word: "race", ipa: "/reɪs/", meaning: "竞争；角逐" }
    ],
    keywords: "随着尘埃落定 as the dust settles · 中期选举后 after the midterms · 接班竞争 the race to succeed · 将开始 will begin",
    frame: "As the dust settles ..., the race to ... will begin.",
    note: "as 引出时间/伴随状语从句；to succeed Trump 修饰 race。",
    analysis: "找谓语：settles / will begin。as 标出状语从句；主句骨架是 the race + will begin，to succeed Trump 是后置定语。",
    grammarLinks: [{ label: "状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "定语的位置", href: "/grammar/chapter-05.html#position" }],
    source: "As the dust settles from the midterms, the race to succeed Donald Trump will begin."
  },
  {
    chinese: "伊朗战争将继续影响能源、粮食和地区政治。",
    answer: "The war with Iran will continue to affect energy, food and regional politics.",
    core: "continue to",
    meaning: "继续做……",
    vocabulary: [
      { word: "affect", ipa: "/əˈfekt/", meaning: "影响" },
      { word: "regional", ipa: "/ˈriːdʒənəl/", meaning: "地区的" },
      { word: "politics", ipa: "/ˈpɑːlətɪks/", meaning: "政治" }
    ],
    keywords: "伊朗战争 the Iran war · 将继续 will continue to · 影响 affect · 能源 energy · 粮食 food · 地区政治 regional politics",
    frame: "The war with ... will continue to affect ...",
    note: "will continue to 表示未来仍将持续；三个宾语用逗号和 and 并列。",
    analysis: "骨架为 The Iran war + will continue + to affect...；to affect 后并列 energy, food and regional politics。",
    grammarLinks: [{ label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" }, { label: "并列结构", href: "/grammar/chapter-13.html#parallel" }],
    source: "Its effects will continue to ripple through regional politics, global energy flows and food security in 2027."
  },
  {
    chinese: "人工智能的真实风险包括债务、网络攻击和供应链问题。",
    answer: "The real risks of AI include debt, cyber-attacks and supply-chain problems.",
    core: "include ... and ...",
    meaning: "包括……和……",
    vocabulary: [
      { word: "debt", ipa: "/det/", meaning: "债务" },
      { word: "cyber-attack", ipa: "/ˈsaɪbər ətæk/", meaning: "网络攻击" },
      { word: "supply chain", ipa: "/səˈplaɪ tʃeɪn/", meaning: "供应链" }
    ],
    keywords: "真实风险 the real risks · 人工智能 of AI · 包括 include · 债务 debt · 网络攻击 cyber-attacks · 供应链问题 supply-chain problems",
    frame: "The real risks of ... include ..., ... and ...",
    note: "主语 risks 为复数，谓语用 include；三个名词短语保持并列。",
    analysis: "骨架为 The real risks of AI（S）+ include（V）+ 三个并列宾语（O）。",
    grammarLinks: [{ label: "五种基本句型", href: "/grammar/chapter-09.html#five" }, { label: "并列结构", href: "/grammar/chapter-13.html#parallel" }],
    source: "AI firms take on more debt ... stronger models will lead to cyber-attacks ... supply chains face geopolitical risk."
  },
  {
    chinese: "更高的利率正在挤压企业和家庭。",
    answer: "Higher interest rates are squeezing companies and households.",
    core: "squeeze ...",
    meaning: "挤压……；使……承压",
    vocabulary: [
      { word: "interest rate", ipa: "/ˈɪntrəst reɪt/", meaning: "利率" },
      { word: "squeeze", ipa: "/skwiːz/", meaning: "挤压" },
      { word: "household", ipa: "/ˈhaʊshoʊld/", meaning: "家庭" }
    ],
    keywords: "更高利率 higher interest rates · 正在挤压 are squeezing · 企业 companies · 家庭 households",
    frame: "Higher ... are squeezing ... and ...",
    note: "现在进行时表示压力正在发生；companies 和 households 是并列宾语。",
    analysis: "骨架为 Higher interest rates + are squeezing + companies and households，属于 SVO。",
    grammarLinks: [{ label: "五种基本句型", href: "/grammar/chapter-09.html#five" }, { label: "进行时", href: "/grammar/chapter-15.html#continuous" }],
    source: "Higher rates are also squeezing companies and households."
  },
  {
    chinese: "发射成本下降将为私人空间站铺平道路。",
    answer: "Lower launch costs will pave the way for private space stations.",
    core: "pave the way for",
    meaning: "为……铺平道路",
    vocabulary: [
      { word: "launch", ipa: "/lɔːntʃ/", meaning: "发射" },
      { word: "pave", ipa: "/peɪv/", meaning: "铺设；铺平" },
      { word: "station", ipa: "/ˈsteɪʃən/", meaning: "空间站；站点" }
    ],
    keywords: "更低发射成本 lower launch costs · 将铺平道路 will pave the way · 私人空间站 private space stations",
    frame: "Lower ... will pave the way for ...",
    note: "pave the way for 后接名词，表示为某事创造条件。",
    analysis: "骨架为 Lower launch costs + will pave + the way；for private space stations 说明为谁或什么铺路。",
    grammarLinks: [{ label: "介词搭配", href: "/grammar/chapter-06.html#phrase" }, { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }],
    source: "Lower launch costs will pave the way for private space stations."
  },
  {
    chinese: "现实似乎已经追上了科幻。",
    answer: "Reality seems to have caught up with science fiction.",
    core: "catch up with",
    meaning: "赶上……",
    vocabulary: [
      { word: "reality", ipa: "/riˈæləti/", meaning: "现实" },
      { word: "science fiction", ipa: "/ˌsaɪəns ˈfɪkʃən/", meaning: "科幻小说；科幻" },
      { word: "seem", ipa: "/siːm/", meaning: "似乎" }
    ],
    keywords: "现实 reality · 似乎 seems · 已经赶上 to have caught up with · 科幻 science fiction",
    frame: "Reality seems to have caught up with ...",
    note: "seem to have done 表示看起来某动作已经发生；catch up with 表示赶上。",
    analysis: "主干为 Reality + seems；to have caught up with science fiction 是完成式不定式，说明看起来已经发生的事。",
    grammarLinks: [{ label: "完成式不定式", href: "/grammar/chapter-14.html#perfect" }, { label: "介词搭配", href: "/grammar/chapter-06.html#phrase" }],
    source: "It seems reality has caught up with sci-fi."
  }
];

const november19Exercises = [
  {
    chinese: "尽管董事会拒绝让黄仁勋回归，许多科技领袖仍支持他。",
    answer: "Even though the board refused to bring Jensen Huang back, many tech leaders still support him.",
    core: "even though",
    meaning: "尽管；虽然",
    vocabulary: [
      { word: "refuse", ipa: "/rɪˈfjuːz/", meaning: "拒绝" },
      { word: "board", ipa: "/bɔːrd/", meaning: "董事会" },
      { word: "support", ipa: "/səˈpɔːrt/", meaning: "支持" }
    ],
    keywords: "尽管 even though · 董事会 the board · 拒绝 refused · 让黄仁勋回归 bring Jensen Huang back · 科技领袖 tech leaders · 支持 support",
    frame: "Even though ..., ... still ...",
    note: "even though 引出让步状语从句；still 强调主句结果与预期相反。",
    analysis: "找谓语：refused / support。even though 把第一套骨架标成让步状语；主句 many tech leaders still support him 表达反常结果。",
    grammarLinks: [{ label: "让步状语从句", href: "/grammar/chapter-12.html#adverbial" }, { label: "逻辑关系", href: "/grammar/chapter-13.html#logic" }],
    source: "Even so, many of Silicon Valley's most powerful figures are rallying to his support."
  },
  {
    chinese: "黄仁勋的影响力从英伟达延伸到整个经济体系。",
    answer: "Huang's influence extends from Nvidia to the wider economy.",
    core: "from ... to ...",
    meaning: "从……到……",
    vocabulary: [
      { word: "influence", ipa: "/ˈɪnfluəns/", meaning: "影响力" },
      { word: "extend", ipa: "/ɪkˈstend/", meaning: "延伸" },
      { word: "economy", ipa: "/ɪˈkɑːnəmi/", meaning: "经济体系" }
    ],
    keywords: "黄仁勋的影响力 Huang's influence · 延伸 extends · 从英伟达 from Nvidia · 到整个经济 the wider economy",
    frame: "... extends from ... to ...",
    note: "from...to...标明影响范围的起点和终点。",
    analysis: "骨架为 Huang's influence（S）+ extends（V）；from Nvidia to the wider economy 是范围状语。",
    grammarLinks: [{ label: "五种基本句型", href: "/grammar/chapter-09.html#five" }, { label: "介词短语", href: "/grammar/chapter-06.html#phrase" }],
    source: "It is a reflection of the enormous sway he exerts over Nvidia and the broader economy."
  },
  {
    chinese: "人工智能产业高度依赖英伟达的芯片。",
    answer: "The AI industry depends heavily on Nvidia's chips.",
    core: "depend on",
    meaning: "依赖……",
    vocabulary: [
      { word: "industry", ipa: "/ˈɪndəstri/", meaning: "产业" },
      { word: "depend", ipa: "/dɪˈpend/", meaning: "依赖" },
      { word: "heavily", ipa: "/ˈhevɪli/", meaning: "在很大程度上" }
    ],
    keywords: "人工智能产业 the AI industry · 高度 heavily · 依赖 depends on · 英伟达芯片 Nvidia's chips",
    frame: "... depends heavily on ...",
    note: "depend on 是不可拆开的动词短语；heavily 修饰依赖程度。",
    analysis: "骨架为 The AI industry + depends；heavily 是程度状语，on Nvidia's chips 是介词补充。",
    grammarLinks: [{ label: "介词搭配", href: "/grammar/chapter-06.html#phrase" }, { label: "状语的位置", href: "/grammar/chapter-07.html#adverb" }],
    source: "The AI industry, and in turn the broader US economy, is highly dependent on Nvidia's chips."
  },
  {
    chinese: "许多人认为黄仁勋大到不能倒。",
    answer: "Many people believe that Jensen Huang is too big to fail.",
    core: "too ... to ...",
    meaning: "太……而不能……",
    vocabulary: [
      { word: "believe", ipa: "/bɪˈliːv/", meaning: "认为；相信" },
      { word: "fail", ipa: "/feɪl/", meaning: "失败；倒下" },
      { word: "systemic", ipa: "/sɪˈstemɪk/", meaning: "系统性的" }
    ],
    keywords: "许多人 many people · 认为 believe · 黄仁勋 Jensen Huang · 大到不能倒 too big to fail",
    frame: "Many people believe that ... is too ... to ...",
    note: "that 引出宾语从句；too big to fail 是固定表达，意为重要到无法允许其倒下。",
    analysis: "主句是 Many people + believe + that从句。从句为 Jensen Huang + is + too big；to fail 补充 big 的结果。",
    grammarLinks: [{ label: "名词性从句", href: "/grammar/chapter-12.html#noun" }, { label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" }],
    source: "Huang is too big to fail."
  },
  {
    chinese: "一家公司不应让单一领导者负责其全部成功。",
    answer: "A company should not make one leader responsible for all its success.",
    core: "be responsible for",
    meaning: "对……负责；是……的原因",
    vocabulary: [
      { word: "responsible", ipa: "/rɪˈspɑːnsəbəl/", meaning: "负责的" },
      { word: "leader", ipa: "/ˈliːdər/", meaning: "领导者" },
      { word: "success", ipa: "/səkˈses/", meaning: "成功" }
    ],
    keywords: "一家公司 a company · 不应 should not · 让 make · 一个领导者 one leader · 负责 responsible for · 全部成功 all its success",
    frame: "A company should not make ... responsible for ...",
    note: "make + 宾语 + 形容词构成宾语补足语；responsible 后接 for。",
    analysis: "骨架为 A company + should not make + one leader + responsible。for all its success 补充负责的对象。",
    grammarLinks: [{ label: "宾语补足语", href: "/grammar/chapter-09.html#object-complement" }, { label: "介词搭配", href: "/grammar/chapter-06.html#phrase" }],
    source: "This should be an opportunity to reflect on the dangers of concentrating so much in one CEO."
  },
  {
    chinese: "把公司的命运系于一个人会带来极端风险。",
    answer: "Tying a company's fate to one person creates an extreme risk.",
    core: "tie ... to ...",
    meaning: "把……与……绑在一起",
    vocabulary: [
      { word: "fate", ipa: "/feɪt/", meaning: "命运" },
      { word: "extreme", ipa: "/ɪkˈstriːm/", meaning: "极端的" },
      { word: "risk", ipa: "/rɪsk/", meaning: "风险" }
    ],
    keywords: "把公司命运系于 tying a company's fate to · 一个人 one person · 会带来 creates · 极端风险 an extreme risk",
    frame: "Tying ... to ... creates ...",
    note: "动名词短语 Tying... 作主语，因此谓语用第三人称单数 creates。",
    analysis: "整个 Tying a company's fate to one person 是主语；creates 是谓语；an extreme risk 是宾语。",
    grammarLinks: [{ label: "动名词作主语", href: "/grammar/chapter-14.html#subject" }, { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }],
    source: "Building an entire business around a single leader creates extreme risk."
  }
];

const november20Exercises = [
  {
    chinese: "《剑桥词典》把人类的工作与人工智能的成果区分开来。",
    answer: "Cambridge Dictionary distinguishes human work from the output of AI.",
    core: "distinguish ... from ...",
    meaning: "把……与……区分开",
    vocabulary: [
      { word: "distinguish", ipa: "/dɪˈstɪŋɡwɪʃ/", meaning: "区分；辨别" },
      { word: "output", ipa: "/ˈaʊtpʊt/", meaning: "成果；产出" },
      { word: "dictionary", ipa: "/ˈdɪkʃəneri/", meaning: "词典" }
    ],
    keywords: "剑桥词典 Cambridge Dictionary · 区分 distinguishes · 人类工作 human work · 人工智能成果 the output of AI",
    frame: "... distinguishes ... from ...",
    note: "distinguish A from B 表示把A与B区分开；主语为第三人称单数，谓语加-s。",
    analysis: "找谓语：distinguishes。定骨架：Cambridge Dictionary（S）+ distinguishes（V）+ human work（O）；from...补充比较对象。",
    grammarLinks: [{ label: "五种基本句型", href: "/grammar/chapter-09.html#five" }, { label: "介词短语", href: "/grammar/chapter-06.html#phrase" }],
    source: "The word of the year is being deployed to distinguish our work from that of advanced computer systems."
  },
  {
    chinese: "人工智能的发展引发了计算机能否拥有意识的问题。",
    answer: "Advances in AI have raised the question of whether computers can achieve consciousness.",
    core: "whether ... can ...",
    meaning: "是否能够……",
    vocabulary: [
      { word: "advance", ipa: "/ədˈvæns/", meaning: "进展" },
      { word: "achieve", ipa: "/əˈtʃiːv/", meaning: "实现；获得" },
      { word: "consciousness", ipa: "/ˈkɑːnʃəsnəs/", meaning: "意识" }
    ],
    keywords: "人工智能进展 advances in AI · 引发 have raised · 问题 the question · 计算机是否能 whether computers can · 拥有意识 achieve consciousness",
    frame: "... have raised the question of whether ... can ...",
    note: "whether 引出同位内容，具体说明 question 是什么；现在完成时表示影响延续到现在。",
    analysis: "主句骨架是 Advances + have raised + the question。of whether... 是介词后的名词性从句，内部骨架为 computers + can achieve + consciousness。",
    grammarLinks: [{ label: "名词性从句", href: "/grammar/chapter-12.html#noun" }, { label: "完成时", href: "/grammar/chapter-15.html#perfect" }],
    source: "AI advances have spurred questions about whether computers can achieve consciousness."
  },
  {
    chinese: "人们重新思考自己在多大程度上依赖人工智能。",
    answer: "People are reconsidering the extent to which they rely on AI.",
    core: "rely on",
    meaning: "依赖……",
    vocabulary: [
      { word: "reconsider", ipa: "/ˌriːkənˈsɪdər/", meaning: "重新考虑" },
      { word: "extent", ipa: "/ɪkˈstent/", meaning: "程度" },
      { word: "rely", ipa: "/rɪˈlaɪ/", meaning: "依赖" }
    ],
    keywords: "人们 people · 正在重新思考 are reconsidering · 程度 the extent · 在多大程度上 to which · 依赖人工智能 rely on AI",
    frame: "People are reconsidering the extent to which ...",
    note: "to which 引出定语从句，修饰 extent；rely on 中的介词 on 不可省略。",
    analysis: "主句是 People + are reconsidering + the extent。to which they rely on AI 修饰 extent，其中 which 是介词 to 的宾语。",
    grammarLinks: [{ label: "定语从句", href: "/grammar/chapter-12.html#relative" }, { label: "介词搭配", href: "/grammar/chapter-06.html#phrase" }],
    source: "Fears about what humans may lose ... has made us reconsider the extent to which we rely on AI."
  },
  {
    chinese: "“人造”强调作品来自人类，而不是人工智能。",
    answer: "‘Human-made’ shows that a work comes from people, as opposed to AI.",
    core: "as opposed to",
    meaning: "而不是；与……相对",
    vocabulary: [
      { word: "human-made", ipa: "/ˌhjuːmən ˈmeɪd/", meaning: "人造的；由人类完成的" },
      { word: "opposed", ipa: "/əˈpoʊzd/", meaning: "相对的；反对的" },
      { word: "work", ipa: "/wɜːrk/", meaning: "作品；工作成果" }
    ],
    keywords: "人造 human-made · 表明 shows · 作品 a work · 来自人类 comes from people · 而非 as opposed to · 人工智能 AI",
    frame: "... shows that ..., as opposed to ...",
    note: "that 引出宾语从句；as opposed to 用于明确比较两种来源。",
    analysis: "主句骨架为 Human-made + shows + that从句。从句骨架是 a work + comes；from people 与 as opposed to AI 形成对照。",
    grammarLinks: [{ label: "名词性从句", href: "/grammar/chapter-12.html#noun" }, { label: "逻辑关系", href: "/grammar/chapter-13.html#logic" }],
    source: "'Human-made' highlights how the word distinguishes works of people, as distinct from AI."
  },
  {
    chinese: "也许语言能阻止机器人取代我们。",
    answer: "Perhaps language can prevent robots from taking us away.",
    core: "prevent ... from ...",
    meaning: "阻止……做……",
    vocabulary: [
      { word: "perhaps", ipa: "/pərˈhæps/", meaning: "也许" },
      { word: "prevent", ipa: "/prɪˈvent/", meaning: "阻止" },
      { word: "robot", ipa: "/ˈroʊbɑːt/", meaning: "机器人" }
    ],
    keywords: "也许 perhaps · 语言 language · 能阻止 can prevent · 机器人 robots · 取代我们 from taking us away",
    frame: "Perhaps ... can prevent ... from ...",
    note: "prevent + 宾语 + from doing 是固定结构，from 后必须使用动名词。",
    analysis: "骨架是 language + can prevent + robots。from taking us away 是介词短语，说明阻止机器人做什么。",
    grammarLinks: [{ label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" }, { label: "介词搭配", href: "/grammar/chapter-06.html#phrase" }],
    source: "Perhaps language is the best defence we have; maybe the robots cannot take us away if we say 'human' often enough."
  },
  {
    chinese: "人的欲望和糟糕判断，也许正是人之所以为人。",
    answer: "Human desire and poor judgment may be what makes us human.",
    core: "what makes ...",
    meaning: "使……成为……的东西",
    vocabulary: [
      { word: "desire", ipa: "/dɪˈzaɪər/", meaning: "欲望" },
      { word: "judgment", ipa: "/ˈdʒʌdʒmənt/", meaning: "判断力" },
      { word: "human", ipa: "/ˈhjuːmən/", meaning: "人类的；人" }
    ],
    keywords: "人的欲望 human desire · 糟糕判断 poor judgment · 也许 may · 正是 be what · 使我们成为人 makes us human",
    frame: "... may be what makes us ...",
    note: "what makes us human 是表语从句；make + us + human 是‘宾语+宾补’结构。",
    analysis: "主句是 Human desire and poor judgment + may be + 表语。what 从句内部为 what + makes + us + human。",
    grammarLinks: [{ label: "名词性从句", href: "/grammar/chapter-12.html#noun" }, { label: "宾语补足语", href: "/grammar/chapter-09.html#object-complement" }],
    source: "Maybe those weaknesses are precisely what make us human."
  }
];

const november25Exercises = [
  {
    chinese: "在各方施压11天后，黄仁勋重返英伟达。",
    answer: "Jensen Huang returned to Nvidia after eleven days of pressure.",
    core: "return to",
    meaning: "重返……",
    vocabulary: [
      { word: "return", ipa: "/rɪˈtɜːrn/", meaning: "返回；重返" },
      { word: "pressure", ipa: "/ˈpreʃər/", meaning: "压力；施压" },
      { word: "eleven", ipa: "/ɪˈlevən/", meaning: "十一" }
    ],
    keywords: "黄仁勋 Jensen Huang · 重返 returned to · 英伟达 Nvidia · 11天后 after eleven days · 压力 pressure",
    frame: "... returned to ... after ... days of pressure.",
    note: "一般过去时returned概括已经发生的回归；after引出时间。",
    analysis: "找谓语：returned。骨架是Jensen Huang（S）+ returned（V）；to Nvidia说明返回地点，after...说明时间与背景。",
    syntaxDiagram: { label: "句子结构图", note: "简单句 · 地点与时间状语", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Jensen Huang", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "returned", kind: "verb" }] },
      { type: "object", mark: "A", label: "地点与时间", tokens: [{ text: "to Nvidia", kind: "noun" }, { text: "after eleven days of pressure", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "主干与状语", href: "/grammar/chapter-03.html#idea" }],
    source: "Jensen Huang, Nvidia’s cofounder and CEO, was reinstated today by the company’s board after more than a week of whinging from shareholders, Silicon Valley leaders, and Trump."
  },
  {
    chinese: "他的复职改变了整个股票市场的走势。",
    answer: "His reinstatement changed the trajectory of the entire stock market.",
    core: "change the trajectory of",
    meaning: "改变……的走势",
    vocabulary: [
      { word: "reinstatement", ipa: "/ˌriːɪnˈsteɪtmənt/", meaning: "复职；恢复原职" },
      { word: "trajectory", ipa: "/trəˈdʒektəri/", meaning: "轨迹；发展走势" },
      { word: "entire", ipa: "/ɪnˈtaɪər/", meaning: "整个的" }
    ],
    keywords: "他的复职 his reinstatement · 改变了 changed · 走势 trajectory · 整个股票市场 the entire stock market",
    frame: "His reinstatement changed the trajectory of ...",
    note: "change the trajectory of表示改变某事的发展方向或走势。",
    analysis: "这是标准SVO：His reinstatement（S）+ changed（V）+ the trajectory（O）；of...后置修饰trajectory。",
    syntaxDiagram: { label: "句子结构图", note: "简单句 · SVO", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "His reinstatement", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "changed", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the trajectory", kind: "noun" }, { text: "of the entire stock market", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "五种基本句型", href: "/grammar/chapter-09.html#five" }],
    source: "Because we live in an Nvidiastate, one man’s reinstatement was enough to change the trajectory of the entire stock market."
  },
  {
    chinese: "支持者认为人工智能热潮依赖黄仁勋。",
    answer: "Supporters believe that the AI boom depends on Jensen Huang.",
    core: "depend on",
    meaning: "依赖……",
    vocabulary: [
      { word: "supporter", ipa: "/səˈpɔːrtər/", meaning: "支持者" },
      { word: "boom", ipa: "/buːm/", meaning: "繁荣；热潮" },
      { word: "depend", ipa: "/dɪˈpend/", meaning: "依赖；取决于" }
    ],
    keywords: "支持者 supporters · 认为 believe · 人工智能热潮 the AI boom · 依赖 depends on · 黄仁勋 Jensen Huang",
    frame: "Supporters believe that ... depends on ...",
    note: "that引出believe的宾语从句；depend on是固定搭配。",
    analysis: "主句是Supporters + believe；that从句内部是the AI boom + depends on + Jensen Huang。",
    syntaxDiagram: { label: "句子结构图", note: "that引出宾语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Supporters", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "believe", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "that ...", kind: "link" }] }
    ], branches: [{ kind: "embedded", label: "that · 宾语从句", relation: "作 believe 的宾语", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "the AI boom", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "depends on", kind: "verb" }] },
      { type: "object", mark: "O", label: "介词宾语", tokens: [{ text: "Jensen Huang", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "名词性从句", href: "/grammar/chapter-12.html#noun" }],
    source: "The rationale for this rally is that Huang is the central figure of the AI boom."
  },
  {
    chinese: "领导者们想让负债累累的人工智能热潮继续下去。",
    answer: "The leaders want the debt-laden AI boom to continue.",
    core: "want ... to continue",
    meaning: "希望……继续",
    vocabulary: [
      { word: "debt-laden", ipa: "/ˈdet ˌleɪdn/", meaning: "债务负担沉重的" },
      { word: "leader", ipa: "/ˈliːdər/", meaning: "领导者；掌权者" },
      { word: "continue", ipa: "/kənˈtɪnjuː/", meaning: "继续" }
    ],
    keywords: "领导者们 the leaders · 想 want · 负债累累的 debt-laden · AI热潮 the AI boom · 继续 to continue",
    frame: "The leaders want ... to continue.",
    note: "want + 宾语 + to do表示希望某人或某物做某事。",
    analysis: "主干是The leaders + want；the debt-laden AI boom是宾语，to continue是宾语补足语。",
    syntaxDiagram: { label: "句子结构图", note: "want + 宾语 + 不定式宾补", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The leaders", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "want", kind: "verb" }] },
      { type: "object", mark: "O+C", label: "宾语 + 宾补", tokens: [{ text: "the debt-laden AI boom", kind: "noun" }, { text: "to continue", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "宾语补足语", href: "/grammar/chapter-09.html#object-complement" }],
    source: "They—and especially Trump—want the circularly funded, debt-laden AI boom propping up the global economy to continue."
  },
  {
    chinese: "多数美国人担心这场婚外情已经损害国家安全。",
    answer: "Most Americans fear that the affair has harmed national security.",
    core: "fear that",
    meaning: "担心……",
    vocabulary: [
      { word: "affair", ipa: "/əˈfer/", meaning: "婚外情；事件" },
      { word: "harm", ipa: "/hɑːrm/", meaning: "损害" },
      { word: "national security", ipa: "/ˌnæʃənəl sɪˈkjʊrəti/", meaning: "国家安全" }
    ],
    keywords: "多数美国人 most Americans · 担心 fear · 婚外情 the affair · 已损害 has harmed · 国家安全 national security",
    frame: "Most Americans fear that ... has harmed ...",
    note: "that引出宾语从句；现在完成时has harmed表示影响延续至今。",
    analysis: "主句是Most Americans + fear；that从句是the affair + has harmed + national security。",
    syntaxDiagram: { label: "句子结构图", note: "that宾语从句", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Most Americans", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "fear", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "that ...", kind: "link" }] }
    ], branches: [{ kind: "embedded", label: "that · 宾语从句", relation: "担心的内容", parts: [
      { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "the affair", kind: "noun" }] },
      { type: "verb", mark: "V", label: "现在完成时", tokens: [{ text: "has harmed", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "national security", kind: "noun" }] }
    ] }] },
    grammarLinks: [{ label: "名词性从句", href: "/grammar/chapter-12.html#noun" }, { label: "完成时", href: "/grammar/chapter-15.html#perfect" }],
    source: "A YouGov poll ... revealed that 54 percent of Americans thought that Jensen Huang’s affair ... has definitely or probably compromised U.S. national security."
  },
  {
    chinese: "任何问责都可能让整个体系崩溃。",
    answer: "Any accountability could cause the whole system to collapse.",
    core: "cause ... to collapse",
    meaning: "导致……崩溃",
    vocabulary: [
      { word: "accountability", ipa: "/əˌkaʊntəˈbɪləti/", meaning: "问责；责任制度" },
      { word: "system", ipa: "/ˈsɪstəm/", meaning: "体系；系统" },
      { word: "collapse", ipa: "/kəˈlæps/", meaning: "崩溃；倒塌" }
    ],
    keywords: "任何问责 any accountability · 可能 could · 导致 cause · 整个体系 the whole system · 崩溃 to collapse",
    frame: "Any accountability could cause ... to collapse.",
    note: "cause + 宾语 + to do表示导致某人或某物发生变化。",
    analysis: "Any accountability是主语，could cause是谓语，the whole system是宾语，to collapse是宾补。",
    syntaxDiagram: { label: "句子结构图", note: "cause + 宾语 + 不定式宾补", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Any accountability", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "could cause", kind: "verb" }] },
      { type: "object", mark: "O+C", label: "宾语 + 宾补", tokens: [{ text: "the whole system", kind: "noun" }, { text: "to collapse", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "宾语补足语", href: "/grammar/chapter-09.html#object-complement" }],
    source: "Any bit of accountability or oversight could cause the whole thing to come crashing down."
  }
];

const november24Exercises = [
  {
    chinese: "美国多个重要数字系统在几天内接连发生故障。",
    answer: "Several important digital systems in America failed within a few days.",
    core: "within a few days",
    meaning: "在几天之内",
    vocabulary: [
      { word: "digital", ipa: "/ˈdɪdʒɪtəl/", meaning: "数字化的" },
      { word: "system", ipa: "/ˈsɪstəm/", meaning: "系统" },
      { word: "fail", ipa: "/feɪl/", meaning: "出故障；失灵" }
    ],
    keywords: "多个 several · 重要数字系统 important digital systems · 在美国 in America · 发生故障 failed · 几天内 within a few days",
    frame: "Several ... systems in ... failed within ...",
    note: "within表示不超过某个时间范围；failed用一般过去时概括已发生的故障。",
    analysis: "主干是Several important digital systems（S）+ failed（V）；in America修饰systems，within...说明时间。",
    syntaxDiagram: { label: "句子结构图", note: "简单句 · SV", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Several important digital systems", kind: "noun" }, { text: "in America", kind: "marker" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "failed", kind: "verb" }] },
      { type: "object", mark: "A", label: "时间", tokens: [{ text: "within a few days", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "五种基本句型", href: "/grammar/chapter-09.html#five" }],
    source: "That has been the conclusion of many Americans, too, as they watch the digital world seemingly crumble around them in recent days."
  },
  {
    chinese: "几乎没有证据表明黑客或失控的人工智能应对此负责。",
    answer: "There is little evidence that hackers or wayward AI are to blame.",
    core: "be to blame",
    meaning: "应负责任",
    vocabulary: [
      { word: "evidence", ipa: "/ˈevɪdəns/", meaning: "证据" },
      { word: "wayward", ipa: "/ˈweɪwərd/", meaning: "失控的；任性的" },
      { word: "blame", ipa: "/bleɪm/", meaning: "责任；责怪" }
    ],
    keywords: "几乎没有证据 little evidence · 表明 that · 黑客 hackers · 失控的AI wayward AI · 应负责 are to blame",
    frame: "There is little evidence that ... are to blame.",
    note: "There is表示存在；that从句具体说明evidence的内容。",
    analysis: "主句是There is little evidence；that同位语从句说明证据涉及什么，从句主干是hackers or wayward AI + are + to blame。",
    syntaxDiagram: { label: "句子结构图", note: "that说明evidence的具体内容", parts: [
      { type: "subject", mark: "S", label: "存在结构", tokens: [{ text: "There", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "is", kind: "verb" }] },
      { type: "object", mark: "P", label: "存在内容", tokens: [{ text: "little evidence", kind: "noun" }, { text: "that ...", kind: "link" }] }
    ], branches: [{ kind: "embedded", label: "that · 内容从句", relation: "解释 evidence", parts: [
      { type: "subject", mark: "S", label: "并列主语", tokens: [{ text: "hackers or wayward AI", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "are", kind: "verb" }] },
      { type: "object", mark: "P", label: "表语", tokens: [{ text: "to blame", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "名词性从句", href: "/grammar/chapter-12.html#noun" }],
    source: "There is little evidence that malicious hackers or wayward AI are to blame."
  },
  {
    chinese: "每起事故都与提高系统安全性的努力有关。",
    answer: "Each incident involved an effort to make a system more secure.",
    core: "make ... more secure",
    meaning: "使……更加安全",
    vocabulary: [
      { word: "incident", ipa: "/ˈɪnsɪdənt/", meaning: "事故；事件" },
      { word: "involve", ipa: "/ɪnˈvɑːlv/", meaning: "涉及；包含" },
      { word: "secure", ipa: "/sɪˈkjʊr/", meaning: "安全的" }
    ],
    keywords: "每起事故 each incident · 涉及 involved · 努力 an effort · 使系统更安全 make a system more secure",
    frame: "Each incident involved an effort to make ... more ...",
    note: "to make...是不定式，后置说明effort的目标；make后接宾语和形容词宾补。",
    analysis: "主干是Each incident + involved + an effort；to make...说明努力的内容，a system是make的宾语，more secure是宾补。",
    syntaxDiagram: { label: "句子结构图", note: "不定式修饰 effort", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Each incident", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "involved", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "an effort", kind: "noun" }] }
    ], branches: [{ kind: "embedded", label: "INF · 不定式", relation: "说明 effort 的目标", parts: [
      { type: "verb", mark: "V", label: "动作", tokens: [{ text: "to make", kind: "verb" }] },
      { type: "object", mark: "O+C", label: "宾语 + 宾补", tokens: [{ text: "a system", kind: "noun" }, { text: "more secure", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" }],
    source: "Each of these cases involves an effort to make a system more secure."
  },
  {
    chinese: "人工智能能够以前所未有的速度发现漏洞。",
    answer: "AI can identify vulnerabilities at unprecedented speed.",
    core: "at unprecedented speed",
    meaning: "以前所未有的速度",
    vocabulary: [
      { word: "identify", ipa: "/aɪˈdentɪfaɪ/", meaning: "识别；发现" },
      { word: "vulnerability", ipa: "/ˌvʌlnərəˈbɪləti/", meaning: "漏洞；弱点" },
      { word: "unprecedented", ipa: "/ʌnˈpresɪdentɪd/", meaning: "前所未有的" }
    ],
    keywords: "人工智能 AI · 能够 can · 发现 identify · 漏洞 vulnerabilities · 以前所未有的速度 at unprecedented speed",
    frame: "AI can identify ... at ... speed.",
    note: "情态动词can后接动词原形；at...speed表示以某种速度。",
    analysis: "AI是主语，can identify是谓语，vulnerabilities是宾语，at unprecedented speed是方式状语。",
    syntaxDiagram: { label: "句子结构图", note: "简单句 · SVO", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "AI", kind: "noun" }] },
      { type: "verb", mark: "V", label: "情态谓语", tokens: [{ text: "can identify", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "vulnerabilities", kind: "noun" }] },
      { type: "object", mark: "A", label: "方式", tokens: [{ text: "at unprecedented speed", kind: "marker" }] }
    ] },
    grammarLinks: [{ label: "情态动词", href: "/grammar/chapter-08.html#modal" }],
    source: "AI is making it possible to identify vulnerabilities across enormous numbers of systems at unprecedented speed."
  },
  {
    chinese: "大量快速的修补工作可能压垮技术团队。",
    answer: "A large volume of rapid patching can overwhelm technical teams.",
    core: "overwhelm a team",
    meaning: "压垮一个团队",
    vocabulary: [
      { word: "volume", ipa: "/ˈvɑːljuːm/", meaning: "数量；规模" },
      { word: "patching", ipa: "/ˈpætʃɪŋ/", meaning: "打补丁；修补" },
      { word: "overwhelm", ipa: "/ˌoʊvərˈwelm/", meaning: "压垮；使应接不暇" }
    ],
    keywords: "大量 a large volume of · 快速修补 rapid patching · 可能 can · 压垮 overwhelm · 技术团队 technical teams",
    frame: "A large volume of ... can overwhelm ...",
    note: "volume是中心词，因此主语整体按单数理解；can后接overwhelm原形。",
    analysis: "A large volume of rapid patching是主语，can overwhelm是谓语，technical teams是宾语。",
    syntaxDiagram: { label: "句子结构图", note: "简单句 · SVO", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "A large volume of rapid patching", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "can overwhelm", kind: "verb" }] },
      { type: "object", mark: "O", label: "宾语", tokens: [{ text: "technical teams", kind: "noun" }] }
    ] },
    grammarLinks: [{ label: "主谓一致", href: "/grammar/chapter-08.html#agreement" }],
    source: "The sheer ‘volume and velocity’ of that effort can cause issues, he notes, overwhelming the teams that deal with vulnerabilities and patches."
  },
  {
    chinese: "短期内故障可能增多，但长期来看代码会更安全。",
    answer: "Outages may increase in the short term, but code will become safer in the long term.",
    core: "in the short term",
    meaning: "短期内",
    vocabulary: [
      { word: "outage", ipa: "/ˈaʊtɪdʒ/", meaning: "系统中断；停机" },
      { word: "increase", ipa: "/ɪnˈkriːs/", meaning: "增加" },
      { word: "long term", ipa: "/ˌlɔːŋ ˈtɜːrm/", meaning: "长期" }
    ],
    keywords: "故障 outages · 可能增多 may increase · 短期内 in the short term · 但 but · 代码 code · 会更安全 will become safer · 长期来看 in the long term",
    frame: "... may ... in the short term, but ... will ... in the long term.",
    note: "but连接短期风险与长期收益两个对比鲜明的分句。",
    analysis: "分句A是Outages + may increase；分句B是code + will become + safer。两个时间短语形成对照。",
    syntaxDiagram: { label: "句子结构图", note: "but连接短期与长期", mainLabel: "主句 A", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Outages", kind: "noun" }] },
      { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "may increase", kind: "verb" }] },
      { type: "object", mark: "A", label: "时间", tokens: [{ text: "in the short term", kind: "marker" }] }
    ], branches: [{ kind: "parallel", label: "主句 B", relation: "but · 转折对照", parts: [
      { type: "subject", mark: "S", label: "主语", tokens: [{ text: "but", kind: "link" }, { text: "code", kind: "noun" }] },
      { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "will become", kind: "verb" }] },
      { type: "object", mark: "P+A", label: "表语 + 时间", tokens: [{ text: "safer", kind: "noun" }, { text: "in the long term", kind: "marker" }] }
    ] }] },
    grammarLinks: [{ label: "并列与转折", href: "/grammar/chapter-13.html#logic" }],
    source: "Many vulnerabilities will have been ‘swept out’ in the coming months and years, he says, resulting in code that is ‘safer and more secure’."
  }
];

const november23Exercises = [
  {
    chinese: "一份批评性报告导致AMD股价暴跌约7%。",
    answer: "A critical report sent AMD shares tumbling by about 7%.",
    core: "send ... doing",
    meaning: "使……进入某种动作或状态",
    vocabulary: [
      { word: "critical", ipa: "/ˈkrɪtɪkəl/", meaning: "批评性的；严厉的" },
      { word: "share", ipa: "/ʃer/", meaning: "股票；股份" },
      { word: "tumble", ipa: "/ˈtʌmbəl/", meaning: "暴跌；骤降" }
    ],
    keywords: "一份批评性报告 a critical report · 导致 sent · AMD股价 AMD shares · 暴跌 tumbling · 约7% by about 7%",
    frame: "A critical report sent ... tumbling by ...",
    note: "send + 宾语 + doing 表示使某人或某物突然进入某种动作或状态。",
    analysis: "找谓语：sent。定骨架：A critical report（S）+ sent（V）+ AMD shares（O）+ tumbling（C）。by about 7%说明下跌幅度。",
    syntaxDiagram: {
      label: "句子结构图",
      note: "简单句 · 宾语后接现在分词补足语",
      parts: [
        { type: "subject", mark: "S", label: "主语", tokens: [{ text: "A critical report", kind: "noun" }] },
        { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "sent", kind: "verb" }] },
        { type: "object", mark: "O+C", label: "宾语 + 宾补", tokens: [{ text: "AMD shares", kind: "noun" }, { text: "tumbling", kind: "verb" }, { text: "by about 7%", kind: "noun" }] }
      ]
    },
    grammarLinks: [{ label: "宾语补足语", href: "/grammar/chapter-09.html#object-complement" }, { label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" }],
    source: "A troubling new report has unsettled investors in Advanced Micro Devices, sending shares tumbling around 7% during Thursday’s trading session."
  },
  {
    chinese: "报告质疑AMD的财务承诺能否由其现金支撑。",
    answer: "The report questioned whether AMD's financial commitments could be supported by its cash.",
    core: "question whether",
    meaning: "质疑是否……",
    vocabulary: [
      { word: "question", ipa: "/ˈkwestʃən/", meaning: "质疑；对……表示怀疑" },
      { word: "commitment", ipa: "/kəˈmɪtmənt/", meaning: "资金承诺；义务" },
      { word: "support", ipa: "/səˈpɔːrt/", meaning: "支撑；支持" }
    ],
    keywords: "报告 the report · 质疑 questioned · 是否 whether · 财务承诺 financial commitments · 由现金支撑 be supported by its cash",
    frame: "The report questioned whether ... could be supported by ...",
    note: "whether引出宾语从句；could be supported是情态动词的被动结构。",
    analysis: "找谓语：questioned / could be supported，两套骨架。whether把第二套骨架变成questioned的宾语从句；by its cash说明被什么支撑。",
    syntaxDiagram: {
      label: "句子结构图",
      note: "whether引出宾语从句",
      parts: [
        { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The report", kind: "noun" }] },
        { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "questioned", kind: "verb" }] },
        { type: "object", mark: "O", label: "宾语", tokens: [{ text: "whether ...", kind: "link" }] }
      ],
      branches: [
        {
          kind: "embedded",
          label: "whether · 宾语从句",
          relation: "作 questioned 的宾语",
          parts: [
            { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "AMD's financial commitments", kind: "noun" }] },
            { type: "verb", mark: "V", label: "被动谓语", tokens: [{ text: "could be supported", kind: "verb" }] },
            { type: "object", mark: "A", label: "方式", tokens: [{ text: "by its cash", kind: "noun" }] }
          ]
        }
      ]
    },
    grammarLinks: [{ label: "名词性从句", href: "/grammar/chapter-12.html#noun" }, { label: "被动语态", href: "/grammar/chapter-15.html#passive" }],
    source: "These obligations stand against $15.8 billion in cash and short-term investments."
  },
  {
    chinese: "这些指控值得审查，但尚未证明存在不当行为。",
    answer: "The allegations deserve scrutiny, but they have not proved any wrongdoing.",
    core: "deserve scrutiny",
    meaning: "值得审查",
    vocabulary: [
      { word: "allegation", ipa: "/ˌæləˈɡeɪʃən/", meaning: "未经证实的指控" },
      { word: "scrutiny", ipa: "/ˈskruːtəni/", meaning: "仔细审查" },
      { word: "wrongdoing", ipa: "/ˈrɔːŋduːɪŋ/", meaning: "不当或违法行为" }
    ],
    keywords: "这些指控 the allegations · 值得 deserve · 审查 scrutiny · 但 but · 尚未证明 have not proved · 不当行为 wrongdoing",
    frame: "The allegations deserve ..., but they have not proved ...",
    note: "but连接两个转折并列分句；现在完成时强调截至目前仍未得到证明。",
    analysis: "两套骨架由but连接。主句A是The allegations + deserve + scrutiny；主句B是they + have not proved + any wrongdoing。",
    syntaxDiagram: {
      label: "句子结构图",
      note: "but连接两个转折并列分句",
      mainLabel: "主句 A",
      parts: [
        { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The allegations", kind: "noun" }] },
        { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "deserve", kind: "verb" }] },
        { type: "object", mark: "O", label: "宾语", tokens: [{ text: "scrutiny", kind: "noun" }] }
      ],
      branches: [
        {
          kind: "parallel",
          label: "主句 B",
          relation: "but · 转折并列",
          parts: [
            { type: "subject", mark: "S", label: "主语", tokens: [{ text: "but", kind: "link" }, { text: "they", kind: "noun" }] },
            { type: "verb", mark: "V", label: "现在完成时", tokens: [{ text: "have not proved", kind: "verb" }] },
            { type: "object", mark: "O", label: "宾语", tokens: [{ text: "any wrongdoing", kind: "noun" }] }
          ]
        }
      ]
    },
    grammarLinks: [{ label: "并列与转折", href: "/grammar/chapter-13.html#logic" }, { label: "完成时", href: "/grammar/chapter-15.html#perfect" }],
    source: "The allegations therefore warrant scrutiny without being treated as established wrongdoing."
  },
  {
    chinese: "分析师仍然看好AMD的长期前景。",
    answer: "Analysts remain bullish on AMD's long-term prospects.",
    core: "remain bullish on",
    meaning: "仍然看好……",
    vocabulary: [
      { word: "analyst", ipa: "/ˈænəlɪst/", meaning: "分析师" },
      { word: "bullish", ipa: "/ˈbʊlɪʃ/", meaning: "看涨的；乐观的" },
      { word: "prospect", ipa: "/ˈprɑːspekt/", meaning: "前景；可能性" }
    ],
    keywords: "分析师 analysts · 仍然 remain · 看好 bullish on · AMD的长期前景 AMD's long-term prospects",
    frame: "Analysts remain bullish on ...",
    note: "remain是系动词，bullish是表语；on AMD's...补充看好的对象。",
    analysis: "这是一套主系表骨架：Analysts（S）+ remain（V）+ bullish（P）；on AMD's long-term prospects是表语的介词补充。",
    syntaxDiagram: {
      label: "句子结构图",
      note: "简单句 · 主系表结构",
      parts: [
        { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Analysts", kind: "noun" }] },
        { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "remain", kind: "verb" }] },
        { type: "object", mark: "P", label: "表语", tokens: [{ text: "bullish", kind: "noun" }, { text: "on AMD's long-term prospects", kind: "noun" }] }
      ]
    },
    grammarLinks: [{ label: "五种基本句型", href: "/grammar/chapter-09.html#five" }, { label: "系动词", href: "/grammar/chapter-09.html#linking" }],
    source: "Despite these concerns, Wall Street remains bullish on AMD’s longer-term prospects."
  },
  {
    chinese: "OpenAI希望让基础设施多元化，并降低对英伟达的依赖。",
    answer: "OpenAI wants to diversify its infrastructure and reduce its dependence on Nvidia.",
    core: "reduce dependence on",
    meaning: "降低对……的依赖",
    vocabulary: [
      { word: "diversify", ipa: "/daɪˈvɜːrsɪfaɪ/", meaning: "使多元化" },
      { word: "infrastructure", ipa: "/ˈɪnfrəstrʌktʃər/", meaning: "基础设施" },
      { word: "dependence", ipa: "/dɪˈpendəns/", meaning: "依赖" }
    ],
    keywords: "OpenAI · 希望 wants to · 多元化 diversify · 基础设施 infrastructure · 降低依赖 reduce dependence on · 英伟达 Nvidia",
    frame: "OpenAI wants to ... and reduce its dependence on ...",
    note: "to diversify和(to) reduce是由and连接的并列不定式，共同作wants的补语。",
    analysis: "主句骨架是OpenAI + wants；后面用to diversify... and reduce...说明想做什么。第二个to被省略，但两个动词仍保持并列。",
    syntaxDiagram: {
      label: "句子结构图",
      note: "and连接两个并列不定式",
      parts: [
        { type: "subject", mark: "S", label: "主语", tokens: [{ text: "OpenAI", kind: "noun" }] },
        { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "wants", kind: "verb" }] },
        { type: "object", mark: "C", label: "不定式补语", tokens: [{ text: "to diversify its infrastructure", kind: "marker" }, { text: "and", kind: "link" }, { text: "reduce its dependence on Nvidia", kind: "verb" }] }
      ]
    },
    grammarLinks: [{ label: "并列结构", href: "/grammar/chapter-13.html#parallel" }, { label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" }],
    source: "Companies like OpenAI and Anthropic ... have ongoing efforts to diversify their infrastructure."
  },
  {
    chinese: "TensorWave将提供457兆瓦算力，但这只占整个协议的7.6%。",
    answer: "TensorWave will provide 457 megawatts of capacity, but that is only 7.6% of the total deal.",
    core: "provide ... of capacity",
    meaning: "提供……容量",
    vocabulary: [
      { word: "megawatt", ipa: "/ˈmeɡəwɑːt/", meaning: "兆瓦" },
      { word: "capacity", ipa: "/kəˈpæsəti/", meaning: "容量；算力规模" },
      { word: "total", ipa: "/ˈtoʊtəl/", meaning: "全部的；总计的" }
    ],
    keywords: "TensorWave · 将提供 will provide · 457兆瓦算力 457 megawatts of capacity · 但 but · 只占 only 7.6% · 整个协议 the total deal",
    frame: "... will provide ..., but that is only ... of ...",
    note: "but连接两个分句；that指代前面提到的457兆瓦容量。",
    analysis: "主句A是TensorWave + will provide + 457 megawatts of capacity。主句B是that + is + only 7.6% of the total deal，其中that回指前面的算力规模。",
    syntaxDiagram: {
      label: "句子结构图",
      note: "but连接规模与占比两个分句",
      mainLabel: "主句 A",
      parts: [
        { type: "subject", mark: "S", label: "主语", tokens: [{ text: "TensorWave", kind: "noun" }] },
        { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "will provide", kind: "verb" }] },
        { type: "object", mark: "O", label: "宾语", tokens: [{ text: "457 megawatts of capacity", kind: "noun" }] }
      ],
      branches: [
        {
          kind: "parallel",
          label: "主句 B",
          relation: "but · 转折补充",
          parts: [
            { type: "subject", mark: "S", label: "代词主语", tokens: [{ text: "but", kind: "link" }, { text: "that", kind: "noun" }] },
            { type: "verb", mark: "V", label: "系动词", tokens: [{ text: "is", kind: "verb" }] },
            { type: "object", mark: "P", label: "表语", tokens: [{ text: "only 7.6% of the total deal", kind: "noun" }] }
          ]
        }
      ]
    },
    grammarLinks: [{ label: "并列与转折", href: "/grammar/chapter-13.html#logic" }, { label: "代词回指", href: "/grammar/chapter-04.html#pronoun" }],
    source: "TensorWave will provide OpenAI with 457 megawatts of capacity ... That’s just 7.6% of the total capacity involved in the AMD deal."
  }
];

const november21Exercises = [
  {
    chinese: "美国和伊朗都没有结束这场战争的手段。",
    answer: "Neither America nor Iran has the means to end the war.",
    core: "neither ... nor ...",
    meaning: "既不……也不……",
    vocabulary: [
      { word: "neither", ipa: "/ˈniːðər/", meaning: "两者都不" },
      { word: "means", ipa: "/miːnz/", meaning: "手段；方法" },
      { word: "end", ipa: "/end/", meaning: "结束" }
    ],
    keywords: "美国 America · 伊朗 Iran · 都没有 neither...nor... · 手段 the means · 结束战争 end the war",
    frame: "Neither ... nor ... has the means to ...",
    note: "neither...nor...连接两个主语；谓语通常与靠近它的主语保持一致。",
    analysis: "找谓语：has，只有一套骨架。定骨架：Neither America nor Iran（S）+ has（V）+ the means（O）。向外扩展：to end the war 是不定式，说明这些手段用来做什么。",
    syntaxDiagram: {
      label: "句子结构图",
      note: "本句没有从句，包含一个不定式结构",
      parts: [
        {
          type: "subject",
          mark: "S",
          label: "并列主语",
          tokens: [
            { text: "Neither", kind: "link" },
            { text: "America", kind: "noun" },
            { text: "nor", kind: "link" },
            { text: "Iran", kind: "noun" }
          ]
        },
        { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "has", kind: "verb" }] },
        {
          type: "object",
          mark: "O",
          label: "宾语",
          tokens: [{ text: "the means", kind: "noun" }]
        }
      ],
      branches: [
        {
          kind: "embedded",
          label: "INF · 不定式结构",
          relation: "后置修饰 means",
          parts: [
            { type: "marker", mark: "M", label: "不定式标记", tokens: [{ text: "to", kind: "marker" }] },
            { type: "verb", mark: "V", label: "动作", tokens: [{ text: "end", kind: "verb" }] },
            { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the war", kind: "noun" }] }
          ]
        }
      ]
    },
    grammarLinks: [{ label: "并列结构", href: "/grammar/chapter-13.html#parallel" }, { label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" }],
    source: "Neither America nor Iran has the means to end the war."
  },
  {
    chinese: "双方都声称愿意打持久战，但谁也不想这样做。",
    answer: "Both sides claim to be willing to fight a long war, but neither wants to do so.",
    core: "be willing to",
    meaning: "愿意做……",
    vocabulary: [
      { word: "claim", ipa: "/kleɪm/", meaning: "声称" },
      { word: "willing", ipa: "/ˈwɪlɪŋ/", meaning: "愿意的" },
      { word: "neither", ipa: "/ˈniːðər/", meaning: "两者都不" }
    ],
    keywords: "双方 both sides · 声称 claim · 愿意 be willing to · 持久战 a long war · 但 but · 谁也不 neither",
    frame: "Both sides claim to ..., but neither wants to ...",
    note: "claim to be willing to 连用两个不定式；do so 代替前文的 fight a long war，避免重复。",
    analysis: "找谓语：claim / wants，两套骨架。but 连接转折；to be willing 和 to fight 都是不定式，do so 则替代前面已经出现的动作。",
    syntaxDiagram: {
      label: "句子结构图",
      note: "but 连接两个并列分句",
      mainLabel: "主句 A",
      parts: [
        { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Both sides", kind: "noun" }] },
        { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "claim", kind: "verb" }] },
        {
          type: "object",
          mark: "C",
          label: "不定式补语",
          tokens: [
            { text: "to", kind: "marker" }, { text: "be", kind: "verb" },
            { text: "willing", kind: "noun" }, { text: "to", kind: "marker" },
            { text: "fight", kind: "verb" }, { text: "a long war", kind: "noun" }
          ]
        }
      ],
      branches: [
        {
          kind: "parallel",
          label: "主句 B",
          relation: "but · 转折并列",
          parts: [
            { type: "subject", mark: "S", label: "主语", tokens: [{ text: "but", kind: "link" }, { text: "neither", kind: "noun" }] },
            { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "wants", kind: "verb" }] },
            { type: "object", mark: "C", label: "不定式补语", tokens: [{ text: "to", kind: "marker" }, { text: "do so", kind: "noun" }] }
          ]
        }
      ]
    },
    grammarLinks: [{ label: "并列与转折", href: "/grammar/chapter-13.html#logic" }, { label: "替代与省略", href: "/grammar/chapter-13.html#omit" }],
    source: "Both claim to be prepared for a long war, but neither wants one."
  },
  {
    chinese: "特朗普希望经济压力能迫使伊朗屈服。",
    answer: "Trump hopes that economic pressure will force Iran to give in.",
    core: "force ... to ...",
    meaning: "迫使……做……",
    vocabulary: [
      { word: "economic", ipa: "/ˌiːkəˈnɑːmɪk/", meaning: "经济的" },
      { word: "pressure", ipa: "/ˈpreʃər/", meaning: "压力" },
      { word: "give in", ipa: "/ɡɪv ˈɪn/", meaning: "屈服；让步" }
    ],
    keywords: "特朗普 Trump · 希望 hopes · 经济压力 economic pressure · 迫使 force · 伊朗 Iran · 屈服 give in",
    frame: "... hopes that ... will force ... to ...",
    note: "hope 后接 that 宾语从句；force + 人/国家 + to do 表示迫使其采取行动。",
    analysis: "找谓语：hopes / will force，两套骨架。that 把第二套骨架标为 hopes 的宾语；to give in 作 Iran 的动作补足语。",
    syntaxDiagram: {
      label: "句子结构图",
      note: "that 引出 hopes 的宾语从句",
      parts: [
        { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Trump", kind: "noun" }] },
        { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "hopes", kind: "verb" }] },
        { type: "object", mark: "O", label: "宾语", tokens: [{ text: "that ...", kind: "link" }] }
      ],
      branches: [
        {
          kind: "embedded",
          label: "that · 宾语从句",
          relation: "作 hopes 的宾语",
          parts: [
            { type: "subject", mark: "S", label: "从句主语", tokens: [{ text: "economic pressure", kind: "noun" }] },
            { type: "verb", mark: "V", label: "从句谓语", tokens: [{ text: "will force", kind: "verb" }] },
            { type: "object", mark: "O+C", label: "宾语 + 宾补", tokens: [{ text: "Iran", kind: "noun" }, { text: "to", kind: "marker" }, { text: "give in", kind: "verb" }] }
          ]
        }
      ]
    },
    grammarLinks: [{ label: "名词性从句", href: "/grammar/chapter-12.html#noun" }, { label: "宾语补足语", href: "/grammar/chapter-09.html#object-complement" }],
    source: "For now, Mr Trump appears to hope economic pressure will force Iran to surrender."
  },
  {
    chinese: "伊朗的战争策略已经经历了三个阶段。",
    answer: "Iran's war strategy has gone through three phases.",
    core: "go through",
    meaning: "经历；经过",
    vocabulary: [
      { word: "strategy", ipa: "/ˈstrætədʒi/", meaning: "策略" },
      { word: "phase", ipa: "/feɪz/", meaning: "阶段" },
      { word: "through", ipa: "/θruː/", meaning: "穿过；经历" }
    ],
    keywords: "伊朗的 Iran's · 战争策略 war strategy · 已经经历 has gone through · 三个阶段 three phases",
    frame: "... has gone through three phases.",
    note: "用现在完成时概括从战争开始到现在的发展；go through 表示经历一系列阶段。",
    analysis: "找谓语：has gone through。定骨架：Iran's war strategy（S）+ has gone through（V）+ three phases（O），属于 SVO。",
    syntaxDiagram: {
      label: "句子结构图",
      note: "简单句 · 主谓宾结构",
      parts: [
        { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Iran's war strategy", kind: "noun" }] },
        { type: "verb", mark: "V", label: "现在完成时谓语", tokens: [{ text: "has gone through", kind: "verb" }] },
        { type: "object", mark: "O", label: "宾语", tokens: [{ text: "three phases", kind: "noun" }] }
      ]
    },
    grammarLinks: [{ label: "完成时", href: "/grammar/chapter-15.html#perfect" }, { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }],
    source: "Its war strategy has gone through three phases."
  },
  {
    chinese: "双方都没有破局办法，只能维持现状。",
    answer: "Neither side has a way to break the deadlock, leaving both with the status quo.",
    core: "leave ... with ...",
    meaning: "使……只剩下……",
    vocabulary: [
      { word: "deadlock", ipa: "/ˈdedlɑːk/", meaning: "僵局" },
      { word: "status quo", ipa: "/ˌsteɪtəs ˈkwoʊ/", meaning: "现状" },
      { word: "leave", ipa: "/liːv/", meaning: "使处于；留下" }
    ],
    keywords: "双方都没有 neither side has · 办法 a way · 打破僵局 break the deadlock · 使双方只剩 leaving both with · 现状 the status quo",
    frame: "Neither side has ..., leaving both with ...",
    note: "leaving... 是结果状语，说明前面‘没有办法’最终造成的状态。",
    analysis: "主句骨架是 Neither side + has + a way；to break... 修饰 way；逗号后的 leaving both with... 是现在分词结果状语。",
    syntaxDiagram: {
      label: "句子结构图",
      note: "主句后接两个非谓语结构",
      parts: [
        { type: "subject", mark: "S", label: "主语", tokens: [{ text: "Neither side", kind: "noun" }] },
        { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "has", kind: "verb" }] },
        { type: "object", mark: "O", label: "宾语", tokens: [{ text: "a way", kind: "noun" }] }
      ],
      branches: [
        {
          kind: "embedded",
          label: "INF · 不定式结构",
          relation: "后置修饰 a way",
          parts: [
            { type: "marker", mark: "M", label: "标记", tokens: [{ text: "to", kind: "marker" }] },
            { type: "verb", mark: "V", label: "动作", tokens: [{ text: "break", kind: "verb" }] },
            { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the deadlock", kind: "noun" }] }
          ]
        },
        {
          kind: "result",
          label: "-ing · 结果状语",
          relation: "说明主句造成的结果",
          parts: [
            { type: "verb", mark: "V-ing", label: "动作", tokens: [{ text: "leaving", kind: "verb" }] },
            { type: "object", mark: "O", label: "宾语", tokens: [{ text: "both", kind: "noun" }] },
            { type: "object", mark: "C", label: "补充状态", tokens: [{ text: "with the status quo", kind: "noun" }] }
          ]
        }
      ]
    },
    grammarLinks: [{ label: "非谓语作状语", href: "/grammar/chapter-14.html#adverbial" }, { label: "定语的位置", href: "/grammar/chapter-05.html#position" }],
    source: "For Iran, as for Mr Trump, that leaves the status quo."
  },
  {
    chinese: "两国无法结束战争，却都能让战争继续下去。",
    answer: "The two countries cannot end the war, but both can keep it going.",
    core: "keep ... going",
    meaning: "让……继续下去",
    vocabulary: [
      { word: "country", ipa: "/ˈkʌntri/", meaning: "国家" },
      { word: "continue", ipa: "/kənˈtɪnjuː/", meaning: "继续" },
      { word: "conflict", ipa: "/ˈkɑːnflɪkt/", meaning: "冲突" }
    ],
    keywords: "两国 the two countries · 无法 cannot · 结束战争 end the war · 但 but · 都能 both can · 让它继续 keep it going",
    frame: "... cannot ..., but both can keep ... going.",
    note: "keep + 宾语 + doing 表示让某事持续；but 对比‘不能结束’和‘能够延续’。",
    analysis: "找谓语：cannot end / can keep，两组并列谓语。but 标出转折；keep 后的 it 是宾语，going 是宾语补足语。",
    syntaxDiagram: {
      label: "句子结构图",
      note: "but 连接两个转折并列分句",
      mainLabel: "主句 A",
      parts: [
        { type: "subject", mark: "S", label: "主语", tokens: [{ text: "The two countries", kind: "noun" }] },
        { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "cannot end", kind: "verb" }] },
        { type: "object", mark: "O", label: "宾语", tokens: [{ text: "the war", kind: "noun" }] }
      ],
      branches: [
        {
          kind: "parallel",
          label: "主句 B",
          relation: "but · 转折并列",
          parts: [
            { type: "subject", mark: "S", label: "主语", tokens: [{ text: "but", kind: "link" }, { text: "both", kind: "noun" }] },
            { type: "verb", mark: "V", label: "谓语", tokens: [{ text: "can keep", kind: "verb" }] },
            { type: "object", mark: "O+C", label: "宾语 + 宾补", tokens: [{ text: "it", kind: "noun" }, { text: "going", kind: "verb" }] }
          ]
        }
      ]
    },
    grammarLinks: [{ label: "并列与转折", href: "/grammar/chapter-13.html#logic" }, { label: "宾语补足语", href: "/grammar/chapter-09.html#object-complement" }],
    source: "Neither can end the war, but both can keep it going."
  }
];

const november17Exercises = [
  {
    chinese: "星舰先水平下降，最后转为垂直姿态。",
    answer: "Starship flew horizontally until it turned into a vertical position.",
    core: "until ...",
    meaning: "直到……为止",
    vocabulary: [
      { word: "horizontally", ipa: "/ˌhɔːrɪˈzɑːntəli/", meaning: "水平地" },
      { word: "vertical", ipa: "/ˈvɜːrtɪkəl/", meaning: "垂直的" },
      { word: "position", ipa: "/pəˈzɪʃən/", meaning: "姿态；位置" }
    ],
    keywords: "星舰 Starship · 水平飞行 flew horizontally · 直到 until · 转为 turned into · 垂直姿态 a vertical position",
    frame: "Starship flew ... until it turned into ...",
    note: "until 引出时间状语从句；两个动作都发生在过去，因此使用一般过去时。",
    analysis: "找谓语：flew / turned，两套骨架。定骨架：Starship + flew horizontally 是 SV；it + turned into a vertical position 是 SV 加介词补充。看“制服”：until 把第二套骨架标成时间状语从句，说明水平飞行持续到何时。",
    grammarLinks: [
      { label: "时间状语从句", href: "/grammar/chapter-12.html#adverbial" },
      { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }
    ],
    source: "Incongruously, the rocket flew horizontal until the last moment when three Raptor rocket engines ignited and it swooped into a vertical position."
  },
  {
    chinese: "发射塔用两条机械臂稳稳接住了星舰上面级。",
    answer: "The launch tower caught the Starship upper stage securely with two mechanical arms.",
    core: "catch ... with ...",
    meaning: "用……接住……",
    vocabulary: [
      { word: "launch", ipa: "/lɔːntʃ/", meaning: "发射" },
      { word: "securely", ipa: "/sɪˈkjʊrli/", meaning: "牢固地；稳稳地" },
      { word: "mechanical", ipa: "/məˈkænɪkəl/", meaning: "机械的" }
    ],
    keywords: "发射塔 the launch tower · 接住 caught · 星舰上面级 the Starship upper stage · 稳稳地 securely · 用两条机械臂 with two mechanical arms",
    frame: "The launch tower caught ... securely with ...",
    note: "caught 是 catch 的过去式；with two mechanical arms 表示完成动作所使用的工具。",
    analysis: "找谓语：caught，只有一套骨架。定骨架：The launch tower（S）+ caught（V）+ the Starship upper stage（O），属于 SVO。向外扩展：securely 修饰动作方式，with two mechanical arms 说明使用的工具。",
    grammarLinks: [
      { label: "五种基本句型", href: "/grammar/chapter-09.html#five" },
      { label: "介词短语", href: "/grammar/chapter-06.html#phrase" }
    ],
    source: "The Starship upper stage was snagged by the launch tower, as snug as you like."
  },
  {
    chinese: "航天飞机几乎可以完全重复使用，却远未实现低成本、快速发射。",
    answer: "The Space Shuttle was nearly fully reusable, but it fell far short of low-cost, rapid launch.",
    core: "fall short of",
    meaning: "未达到；远低于……",
    vocabulary: [
      { word: "reusable", ipa: "/ˌriːˈjuːzəbəl/", meaning: "可重复使用的" },
      { word: "rapid", ipa: "/ˈræpɪd/", meaning: "快速的" },
      { word: "launch", ipa: "/lɔːntʃ/", meaning: "发射" }
    ],
    keywords: "航天飞机 the Space Shuttle · 几乎 nearly · 完全可重复使用 fully reusable · 但是 but · 远未达到 fell far short of · 低成本快速发射 low-cost, rapid launch",
    frame: "The Space Shuttle was ..., but it fell far short of ...",
    note: "fall short of 表示‘没有达到目标或标准’；far 加强程度，表示‘远未达到’。",
    analysis: "找谓语：was / fell，两套骨架。定骨架：The Space Shuttle + was + nearly fully reusable 是 SVP；it + fell far short of... 是 SV 加介词补充。看“制服”：but 连接理想与现实的转折。",
    grammarLinks: [
      { label: "主系表", href: "/grammar/chapter-09.html#linking" },
      { label: "并列与转折", href: "/grammar/chapter-13.html#logic" }
    ],
    source: "The Space Shuttle was nearly a fully reusable space launch system, but it fell far short of low-cost, rapid launch."
  },
  {
    chinese: "SpaceX目前每三周制造一艘星舰上面级，但工厂的设计产能是每三天一艘。",
    answer: "SpaceX currently makes one Starship upper stage every three weeks, but its factory was designed to produce one every three days.",
    core: "be designed to",
    meaning: "被设计用来……",
    vocabulary: [
      { word: "currently", ipa: "/ˈkɜːrəntli/", meaning: "目前" },
      { word: "factory", ipa: "/ˈfæktəri/", meaning: "工厂" },
      { word: "produce", ipa: "/prəˈduːs/", meaning: "生产" }
    ],
    keywords: "目前 currently · 制造 makes · 一艘上面级 one Starship upper stage · 每三周 every three weeks · 工厂 its factory · 被设计为 was designed to · 每三天生产一艘 produce one every three days",
    frame: "SpaceX currently makes ..., but its factory was designed to produce ...",
    note: "every three weeks 和 every three days 表示频率；was designed to 是被动结构。",
    analysis: "找谓语：makes / was designed，两套骨架。定骨架：SpaceX + makes + one upper stage 是 SVO；its factory + was designed 是被动主干。看“制服”：but 对比当前产量与设计产能，to produce... 说明工厂被设计来做什么。",
    grammarLinks: [
      { label: "被动与叙述视角", href: "/grammar/chapter-16.html#state" },
      { label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" }
    ],
    source: "The company can currently manufacture a Starship upper stage in its South Texas Starfactory every three weeks. The factory was sized to produce a ship every three days."
  },
  {
    chinese: "随着发射和着陆越来越频繁，今天的奇迹终将成为日常。",
    answer: "As launches and landings become more frequent, today's wonder will eventually become routine.",
    core: "become routine",
    meaning: "变成日常；成为常态",
    vocabulary: [
      { word: "landing", ipa: "/ˈlændɪŋ/", meaning: "着陆" },
      { word: "frequent", ipa: "/ˈfriːkwənt/", meaning: "频繁的" },
      { word: "routine", ipa: "/ruːˈtiːn/", meaning: "日常的；常规的" }
    ],
    keywords: "随着 as · 发射和着陆 launches and landings · 越来越频繁 become more frequent · 今天的奇迹 today's wonder · 最终 eventually · 成为日常 become routine",
    frame: "As ... become more frequent, ... will eventually become routine.",
    note: "as 引出伴随变化；主句用 will 表示作者对未来的判断。",
    analysis: "找谓语：become / will become，两套骨架。定骨架：launches and landings + become + more frequent 是 SVP；today's wonder + will become + routine 也是 SVP。看“制服”：as 把前句标成伴随状语，表示两种变化同步发生。",
    grammarLinks: [
      { label: "状语从句", href: "/grammar/chapter-12.html#adverbial" },
      { label: "主系表", href: "/grammar/chapter-09.html#linking" }
    ],
    source: "The landings will come with increasing frequency; and so will the launches. And eventually ... what we experienced with amazement this weekend will become routine."
  },
  {
    chinese: "人类的适应能力既可能让我们对变化麻木，也能帮助我们实现看似不可能的事情。",
    answer: "Human adaptability can both numb us to change and help us achieve what seems impossible.",
    core: "both ... and ...",
    meaning: "既……又……",
    vocabulary: [
      { word: "adaptability", ipa: "/əˌdæptəˈbɪləti/", meaning: "适应能力" },
      { word: "numb", ipa: "/nʌm/", meaning: "使麻木" },
      { word: "achieve", ipa: "/əˈtʃiːv/", meaning: "实现；完成" }
    ],
    keywords: "人类的适应能力 human adaptability · 既……又…… both...and... · 使我们对变化麻木 numb us to change · 帮助我们实现 help us achieve · 看似不可能的事情 what seems impossible",
    frame: "Human adaptability can both ... and ...",
    note: "both...and... 连接 numb 和 help 两个并列动词；can 同时支配两个动作。",
    analysis: "找谓语：can numb / (can) help，两组并列谓语，共用主语 Human adaptability。定骨架：前半是 numb + us，后半是 help + us + achieve。看“制服”：both...and... 标出两个平行动作；what seems impossible 是 achieve 的宾语。",
    grammarLinks: [
      { label: "并列与省略", href: "/grammar/chapter-13.html#omit" },
      { label: "名词性从句", href: "/grammar/chapter-12.html#noun" }
    ],
    source: "The resilience of our species, our impressive adaptability in the face of constant change, is one of our superpowers. It is also the quality that numbs us ... It can dull our sense of wonder about what is possible."
  }
];

const november16Exercises = [
  {
    chinese: "人工智能模型越来越强大，但人工智能热潮开始显得不稳定。",
    answer: "AI models are becoming more powerful, but the AI boom is starting to look unstable.",
    core: "start to look",
    meaning: "开始显得……",
    vocabulary: [
      { word: "powerful", ipa: "/ˈpaʊərfəl/", meaning: "强大的" },
      { word: "boom", ipa: "/buːm/", meaning: "繁荣；热潮" },
      { word: "unstable", ipa: "/ʌnˈsteɪbəl/", meaning: "不稳定的" }
    ],
    keywords: "人工智能模型 AI models · 越来越强大 are becoming more powerful · 但是 but · 人工智能热潮 the AI boom · 开始显得 is starting to look · 不稳定 unstable",
    frame: "AI models are becoming ..., but the AI boom is starting to look ...",
    note: "两个正在发生的变化都用现在进行时；look 后接形容词 unstable。",
    analysis: "找谓语：are becoming / is starting，两套骨架。定骨架：AI models + are becoming + more powerful 是 SVP；the AI boom + is starting + to look unstable。看“制服”：but 把两套骨架连成转折，对比技术变强与市场变得不稳。",
    grammarLinks: [
      { label: "主系表", href: "/grammar/chapter-09.html#linking" },
      { label: "并列与转折", href: "/grammar/chapter-13.html#logic" }
    ],
    source: "Artificial-intelligence models keep growing more powerful, faster than almost anyone predicted. Yet in some ways the AI boom is looking wobbly."
  },
  {
    chinese: "受人工智能影响最大的十只股票，如今占标普500指数近40%。",
    answer: "The ten stocks most exposed to AI now make up nearly 40% of the S&P 500.",
    core: "make up",
    meaning: "构成；占……比例",
    vocabulary: [
      { word: "exposed", ipa: "/ɪkˈspoʊzd/", meaning: "受……影响的" },
      { word: "nearly", ipa: "/ˈnɪrli/", meaning: "几乎；接近" },
      { word: "index", ipa: "/ˈɪndeks/", meaning: "指数" }
    ],
    keywords: "十只股票 the ten stocks · 受人工智能影响最大的 most exposed to AI · 如今 now · 占 make up · 接近40% nearly 40% · 标普500指数 the S&P 500",
    frame: "The ten stocks most exposed to ... now make up nearly ... of ...",
    note: "make up 在这里表示‘构成、占据’；most exposed to AI 后置修饰 stocks。",
    analysis: "找谓语：make up，只有一套骨架。定骨架：The ten stocks（S）+ make up（V）+ nearly 40%（O），属于 SVO。看修饰：most exposed to AI 后置限定 stocks；of the S&P 500 说明这个比例属于哪个整体。",
    grammarLinks: [
      { label: "五种基本句型", href: "/grammar/chapter-09.html#five" },
      { label: "定语的位置", href: "/grammar/chapter-05.html#position" }
    ],
    source: "The top ten heavily AI-exposed stocks are now nearly 40% of America's S&P 500 index."
  },
  {
    chinese: "如果Anthropic和OpenAI的销售额太低，灾难可能随之而来。",
    answer: "If Anthropic and OpenAI have too few sales, disaster may follow.",
    core: "if ... may ...",
    meaning: "如果……，可能会……",
    vocabulary: [
      { word: "sales", ipa: "/seɪlz/", meaning: "销售额；销量" },
      { word: "disaster", ipa: "/dɪˈzæstər/", meaning: "灾难" },
      { word: "follow", ipa: "/ˈfɑːloʊ/", meaning: "随后发生" }
    ],
    keywords: "如果 if · Anthropic和OpenAI Anthropic and OpenAI · 销售额太低 have too few sales · 灾难 disaster · 可能 may · 随之而来 follow",
    frame: "If ... have too few sales, ... may follow.",
    note: "if 从句用一般现在时表示真实条件；主句用 may 表示可能结果。",
    analysis: "找谓语：have / may follow，两套骨架。定骨架：disaster + may follow 是主句 SV。看“制服”：if 把 Anthropic and OpenAI have too few sales 标成条件状语从句，说明灾难出现的条件。",
    grammarLinks: [
      { label: "条件状语从句", href: "/grammar/chapter-12.html#adverbial" },
      { label: "情态动词与陈述句", href: "/grammar/chapter-02.html#statement" }
    ],
    source: "If they have too few sales or cannot charge high enough prices, disaster looms."
  },
  {
    chinese: "人工智能股市崩盘可能发生，但深度金融危机的可能性要小得多。",
    answer: "An AI stock-market crash may happen, but a deep financial crisis is much less likely.",
    core: "be less likely",
    meaning: "可能性较小",
    vocabulary: [
      { word: "stock-market", ipa: "/ˈstɑːk ˌmɑːrkɪt/", meaning: "股票市场的" },
      { word: "financial", ipa: "/faɪˈnænʃəl/", meaning: "金融的" },
      { word: "likely", ipa: "/ˈlaɪkli/", meaning: "可能的" }
    ],
    keywords: "人工智能股市崩盘 an AI stock-market crash · 可能发生 may happen · 但是 but · 深度金融危机 a deep financial crisis · 可能性小得多 is much less likely",
    frame: "An ... crash may happen, but a ... crisis is much less likely.",
    note: "may happen 表示‘可能发生’；much 修饰比较级 less likely，加强‘小得多’。",
    analysis: "找谓语：may happen / is，两套骨架。定骨架：An AI stock-market crash + may happen 是 SV；a deep financial crisis + is + much less likely 是 SVP。看“制服”：but 连接两种风险，并突出严重金融危机的概率更低。",
    grammarLinks: [
      { label: "主系表", href: "/grammar/chapter-09.html#linking" },
      { label: "程度与比较", href: "/grammar/chapter-07.html#degree" }
    ],
    source: "A dotcom-style equity-market crash could happen; a deep financial crisis is much less likely."
  },
  {
    chinese: "大部分人工智能投资仍然由股权融资，而不是债务融资。",
    answer: "Most AI investment is still financed by equity rather than debt.",
    core: "be financed by",
    meaning: "由……提供资金",
    vocabulary: [
      { word: "investment", ipa: "/ɪnˈvestmənt/", meaning: "投资" },
      { word: "equity", ipa: "/ˈekwəti/", meaning: "股权；股票资本" },
      { word: "debt", ipa: "/det/", meaning: "债务" }
    ],
    keywords: "大部分人工智能投资 most AI investment · 仍然 still · 由……融资 is financed by · 股权 equity · 而不是 rather than · 债务 debt",
    frame: "Most ... investment is still financed by ... rather than ...",
    note: "is financed by 是被动语态；rather than 连接 equity 和 debt 两个平行名词。",
    analysis: "找谓语：is financed，只有一套骨架。定骨架：Most AI investment（S）+ is financed（V），采用被动视角。向外扩展：by equity 交代资金来源，rather than debt 对比‘股权而非债务’。",
    grammarLinks: [
      { label: "被动与叙述视角", href: "/grammar/chapter-16.html#state" },
      { label: "并列与对比", href: "/grammar/chapter-13.html#logic" }
    ],
    source: "Yet the accumulated AI capital stock is still mostly equity-financed."
  },
  {
    chinese: "政治反弹可能会减缓人工智能的发展，但金融崩盘很可能不会。",
    answer: "A political backlash could slow AI down, but a financial crash probably will not.",
    core: "slow ... down",
    meaning: "使……放慢；减缓……",
    vocabulary: [
      { word: "political", ipa: "/pəˈlɪtɪkəl/", meaning: "政治的" },
      { word: "backlash", ipa: "/ˈbæklæʃ/", meaning: "强烈反对；反弹" },
      { word: "probably", ipa: "/ˈprɑːbəbli/", meaning: "很可能；大概" }
    ],
    keywords: "政治反弹 a political backlash · 可能 could · 减缓人工智能 slow AI down · 但是 but · 金融崩盘 a financial crash · 很可能不会 probably will not",
    frame: "A political backlash could slow ... down, but a financial crash probably will not.",
    note: "slow A down 表示‘使A放慢’；will not 后省略重复的 slow AI down。",
    analysis: "找谓语：could slow / will not (slow)，两套骨架。定骨架：A political backlash + could slow + AI down 是 SVO。看省略：but 后的 a financial crash probably will not 省去重复内容 slow AI down，避免句子啰嗦。",
    grammarLinks: [
      { label: "并列与省略", href: "/grammar/chapter-13.html#omit" },
      { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }
    ],
    source: "A furious political backlash could still interrupt the breakneck advance of AI. A financial crash probably won't."
  }
];

const november14Exercises = [
  {
    chinese: "苹果为接班准备了多年，而英伟达只用了四天就更换了领导者。",
    answer: "Apple prepared for its succession for years, while Nvidia changed leaders in only four days.",
    core: "while ...",
    meaning: "而；然而（表示对比）",
    vocabulary: [
      { word: "prepare", ipa: "/prɪˈper/", meaning: "准备" },
      { word: "succession", ipa: "/səkˈseʃən/", meaning: "接班；继任" },
      { word: "leader", ipa: "/ˈliːdər/", meaning: "领导者" }
    ],
    keywords: "苹果 Apple · 为接班准备 prepared for its succession · 多年 for years · 而 while · 英伟达 Nvidia · 更换领导者 changed leaders · 只用四天 in only four days",
    frame: "Apple prepared for ..., while Nvidia changed ...",
    note: "while 连接两个完整句子，在这里表示对比，而不是表示‘当……时’。",
    analysis: "找谓语：prepared / changed，两套骨架。定骨架：Apple + prepared... 与 Nvidia + changed... 都是 SVO。看“制服”：while 把两套骨架连成对比关系，突出有序交接与仓促换帅的反差。",
    grammarLinks: [
      { label: "并列与对比", href: "/grammar/chapter-13.html#logic" },
      { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }
    ],
    source: "At Apple, Tim Cook stepped down in September, handing the reins to John Ternus in what the iPhone maker called a ‘long-planned succession’. Nvidia's handover took four days."
  },
  {
    chinese: "克雷斯必须安抚投资者、稳住供应商，并修复与华盛顿的关系。",
    answer: "Kress must calm investors, support suppliers and repair Nvidia's relationship with Washington.",
    core: "must ... and ...",
    meaning: "必须……并且……",
    vocabulary: [
      { word: "calm", ipa: "/kɑːm/", meaning: "使平静；安抚" },
      { word: "supplier", ipa: "/səˈplaɪər/", meaning: "供应商" },
      { word: "repair", ipa: "/rɪˈper/", meaning: "修复" }
    ],
    keywords: "克雷斯 Kress · 必须 must · 安抚投资者 calm investors · 稳住供应商 support suppliers · 修复关系 repair the relationship · 与华盛顿 with Washington",
    frame: "Kress must ..., ... and ...",
    note: "情态动词 must 后的 calm、support 和 repair 都用动词原形，三个动作构成并列。",
    analysis: "找谓语：must calm / (must) support / (must) repair，共用主语和情态动词。定骨架：Kress（S）+ 三组 V-O，是三个并列的 SVO。看省略：后两个动词前省去重复的 must，由逗号和 and 标出平行关系。",
    grammarLinks: [
      { label: "并列与省略", href: "/grammar/chapter-13.html#omit" },
      { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }
    ],
    source: "As well as steadying investors' nerves, she will have to reassure suppliers, repair relations with Washington and hold together the vast network of financing schemes and partnerships that have powered Nvidia's breakneck growth."
  },
  {
    chinese: "英伟达实力强大，但克雷斯必须证明高速增长能够继续。",
    answer: "Nvidia is a powerful company, but Kress must prove that its rapid growth can continue.",
    core: "prove that",
    meaning: "证明……",
    vocabulary: [
      { word: "powerful", ipa: "/ˈpaʊərfəl/", meaning: "强大的" },
      { word: "prove", ipa: "/pruːv/", meaning: "证明" },
      { word: "rapid", ipa: "/ˈræpɪd/", meaning: "迅速的" }
    ],
    keywords: "英伟达 Nvidia · 实力强大 is a powerful company · 但是 but · 克雷斯 Kress · 必须证明 must prove that · 高速增长 rapid growth · 能够继续 can continue",
    frame: "Nvidia is ..., but Kress must prove that ... can continue.",
    note: "prove that 后接完整的宾语从句；that 在这里引出‘要证明的内容’。",
    analysis: "找谓语：is / must prove / can continue，共三套骨架。定骨架：Nvidia + is + a powerful company 是 SVP；Kress + must prove + that 从句是 SVO。看“制服”：but 连接两个主句作转折，that 把 its rapid growth can continue 标成宾语从句。",
    grammarLinks: [
      { label: "主系表", href: "/grammar/chapter-09.html#linking" },
      { label: "宾语从句", href: "/grammar/chapter-12.html#noun" }
    ],
    source: "Ms Kress has inherited what is perhaps the greatest corporate money machine in history. But investors will also be seeking assurances that Nvidia can deliver on its promise of 70% revenue growth next year."
  },
  {
    chinese: "许多交易依赖黄仁勋的个人承诺，因此克雷斯必须重建合作伙伴的信任。",
    answer: "Many deals rested on Huang's personal promise, so Kress must rebuild her partners' trust.",
    core: "rest on",
    meaning: "依赖；以……为基础",
    vocabulary: [
      { word: "deal", ipa: "/diːl/", meaning: "交易；协议" },
      { word: "promise", ipa: "/ˈprɑːmɪs/", meaning: "承诺" },
      { word: "rebuild", ipa: "/ˌriːˈbɪld/", meaning: "重建" }
    ],
    keywords: "许多交易 many deals · 依赖 rested on · 个人承诺 personal promise · 因此 so · 必须重建 must rebuild · 合作伙伴的信任 her partners' trust",
    frame: "Many ... rested on ..., so ... must rebuild ...",
    note: "rest on 表示‘依赖、取决于’；so 连接前因与后果。",
    analysis: "找谓语：rested / must rebuild，两套骨架。定骨架：Many deals + rested on... 是 SV 加介词补充；Kress + must rebuild + trust 是 SVO。看“制服”：so 把两套骨架连成因果关系，前句是原因，后句是结果。",
    grammarLinks: [
      { label: "因果与逻辑", href: "/grammar/chapter-13.html#logic" },
      { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }
    ],
    source: "Nvidia has deployed these resources in a series of bold investments and partnerships, many of which rested on Mr Huang's word."
  },
  {
    chinese: "英伟达今后需要与政策制定者合作，而不是与他们对抗。",
    answer: "Nvidia now needs to work with policymakers rather than against them.",
    core: "rather than",
    meaning: "而不是……",
    vocabulary: [
      { word: "policymaker", ipa: "/ˈpɑːləsiˌmeɪkər/", meaning: "政策制定者" },
      { word: "rather than", ipa: "/ˈræðər ðæn/", meaning: "而不是" },
      { word: "against", ipa: "/əˈɡenst/", meaning: "反对；与……对抗" }
    ],
    keywords: "英伟达 Nvidia · 今后 now · 需要 needs to · 合作 work with policymakers · 而不是 rather than · 与他们对抗 against them",
    frame: "Nvidia now needs to work with ... rather than against ...",
    note: "with policymakers 与 against them 是平行的介词结构，rather than 标出取舍。",
    analysis: "找完整谓语：needs；to work 没有独立谓语权，是非谓语补充。定骨架：Nvidia + needs + to work...。看平行：with policymakers 与 against them 都修饰 work，rather than 把二者连成‘选择前者而非后者’的对比。",
    grammarLinks: [
      { label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" },
      { label: "并列与对比", href: "/grammar/chapter-13.html#logic" }
    ],
    source: "Nvidia will need to chart a course that works with policymakers rather than against them."
  },
  {
    chinese: "董事会正在寻找正式继任者，因为克雷斯缺乏技术背景。",
    answer: "The board is looking for a permanent successor because Kress lacks a technical background.",
    core: "look for",
    meaning: "寻找……",
    vocabulary: [
      { word: "board", ipa: "/bɔːrd/", meaning: "董事会" },
      { word: "successor", ipa: "/səkˈsesər/", meaning: "继任者" },
      { word: "technical", ipa: "/ˈteknɪkəl/", meaning: "技术方面的" }
    ],
    keywords: "董事会 the board · 正在寻找 is looking for · 正式继任者 a permanent successor · 因为 because · 克雷斯 Kress · 缺乏 lacks · 技术背景 a technical background",
    frame: "The board is looking for ... because ... lacks ...",
    note: "look for 表示‘寻找’；because 引出董事会寻找其他人选的原因。",
    analysis: "找谓语：is looking / lacks，两套骨架。定骨架：The board + is looking for... 与 Kress + lacks + a technical background。看“制服”：because 把第二套骨架标成原因状语从句，说明寻找正式继任者的原因。",
    grammarLinks: [
      { label: "状语从句", href: "/grammar/chapter-12.html#adverbial" },
      { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }
    ],
    source: "Given her lack of technical background, few expect her to be appointed permanently. Nvidia's board, which has formed a search committee, is likely to be looking for someone with deep expertise in engineering."
  }
];

const november13Exercises = [
  {
    chinese: "五名前员工说，黄仁勋曾与一名直接向他汇报的高管保持关系。",
    answer: "Five former employees said that Huang had a relationship with an executive who reported directly to him.",
    core: "report directly to",
    meaning: "直接向……汇报",
    vocabulary: [
      { word: "former", ipa: "/ˈfɔːrmər/", meaning: "以前的；前任的" },
      { word: "executive", ipa: "/ɪɡˈzekjətɪv/", meaning: "高管" },
      { word: "relationship", ipa: "/rɪˈleɪʃənʃɪp/", meaning: "关系" }
    ],
    keywords: "五名前员工 five former employees · 说 said that · 保持关系 had a relationship with · 一名高管 an executive · 直接向他汇报 reported directly to him",
    frame: "Five former employees said that ... who reported directly to him.",
    note: "who 引导定语从句，修饰 executive；report to someone 表示‘向某人汇报’。",
    analysis: "找谓语：said / had / reported，共三套骨架。定骨架：Five former employees + said + that 从句，属于 SVO，整套 that 从句进入宾语岗位。看“制服”：who 把 reported directly to him 标成定语从句，后置修饰 an executive。",
    grammarLinks: [
      { label: "宾语从句", href: "/grammar/chapter-12.html#noun" },
      { label: "定语从句", href: "/grammar/chapter-05.html#clause" }
    ],
    source: "He also had an extramarital relationship with an executive who reports to him, according to five people who worked at the company."
  },
  {
    chinese: "与客户发展恋情会造成明显的利益冲突。",
    answer: "A relationship with a customer creates an obvious conflict of interest.",
    core: "create a conflict of interest",
    meaning: "造成利益冲突",
    vocabulary: [
      { word: "customer", ipa: "/ˈkʌstəmər/", meaning: "客户" },
      { word: "obvious", ipa: "/ˈɑːbviəs/", meaning: "明显的" },
      { word: "conflict", ipa: "/ˈkɑːnflɪkt/", meaning: "冲突" }
    ],
    keywords: "与客户的关系 a relationship with a customer · 造成 creates · 明显的 obvious · 利益冲突 conflict of interest",
    frame: "A relationship with ... creates ...",
    note: "主语 A relationship 是单数，因此 create 要变为 creates；conflict of interest 是固定搭配。",
    analysis: "找谓语：creates，只有一套骨架。定骨架：A relationship with a customer（S）+ creates（V）+ an obvious conflict of interest（O），属于 SVO。看修饰：with a customer 放在 relationship 后面，补充说明是哪一种关系。",
    grammarLinks: [
      { label: "五种基本句型", href: "/grammar/chapter-09.html#five" },
      { label: "定语的位置", href: "/grammar/chapter-05.html#position" }
    ],
    source: "Romance with a customer creates an obvious conflict of interest."
  },
  {
    chinese: "正因为英伟达如此重要，严重的不当行为才必须受到惩罚。",
    answer: "Precisely because Nvidia is so important, serious misconduct must be punished.",
    core: "precisely because",
    meaning: "正是因为……",
    vocabulary: [
      { word: "precisely", ipa: "/prɪˈsaɪsli/", meaning: "恰恰；正是" },
      { word: "misconduct", ipa: "/ˌmɪsˈkɑːndʌkt/", meaning: "不当行为" },
      { word: "punish", ipa: "/ˈpʌnɪʃ/", meaning: "惩罚" }
    ],
    keywords: "正因为 precisely because · 英伟达 Nvidia · 如此重要 so important · 严重的不当行为 serious misconduct · 必须受到惩罚 must be punished",
    frame: "Precisely because ... is so important, ... must be punished.",
    note: "must be + 过去分词构成含情态动词的被动语态，表示‘必须被……’。",
    analysis: "找谓语：is / must be punished，共两套骨架。定骨架：serious misconduct + must be punished，属于被动视角的 SV。看“制服”：because 把 Nvidia is so important 标成原因状语从句；precisely 把原因焦点加强为“正是因为”。",
    grammarLinks: [
      { label: "状语从句", href: "/grammar/chapter-12.html#adverbial" },
      { label: "被动与叙述视角", href: "/grammar/chapter-16.html#state" }
    ],
    source: "Yet it is precisely because Nvidia is so important that Mr Huang must go."
  },
  {
    chinese: "如果黄仁勋不愿辞职，英伟达董事会就应该解雇他。",
    answer: "If Huang is unwilling to resign, Nvidia's board should sack him.",
    core: "if ... should ...",
    meaning: "如果……就应该……",
    vocabulary: [
      { word: "unwilling", ipa: "/ʌnˈwɪlɪŋ/", meaning: "不愿意的" },
      { word: "resign", ipa: "/rɪˈzaɪn/", meaning: "辞职" },
      { word: "sack", ipa: "/sæk/", meaning: "解雇" }
    ],
    keywords: "如果 if · 不愿辞职 is unwilling to resign · 英伟达董事会 Nvidia's board · 应该 should · 解雇他 sack him",
    frame: "If ... is unwilling to ..., ... should ...",
    note: "真实条件句中，if 从句使用一般现在时；should 后接动词原形 sack。",
    analysis: "找完整谓语：is / should sack；to resign 没有独立谓语权，是非谓语。定骨架：Nvidia's board（S）+ should sack（V）+ him（O），属于 SVO。看“制服”：if 把前一套骨架标成条件状语从句，to resign 补足 unwilling 的内容。",
    grammarLinks: [
      { label: "条件状语从句", href: "/grammar/chapter-12.html#adverbial" },
      { label: "非谓语的产生", href: "/grammar/chapter-14.html#birth" }
    ],
    source: "If he is unwilling to resign, Nvidia's board should sack him."
  },
  {
    chinese: "美国商务部未能阻止最先进的芯片流向中国。",
    answer: "The US Commerce Department failed to stem the flow of the best chips to China.",
    core: "fail to stem the flow of",
    meaning: "未能遏制……的流动",
    vocabulary: [
      { word: "Commerce Department", ipa: "/ˈkɑːmɜːrs dɪˈpɑːrtmənt/", meaning: "商务部" },
      { word: "stem", ipa: "/stem/", meaning: "遏制；阻止" },
      { word: "flow", ipa: "/floʊ/", meaning: "流动" }
    ],
    keywords: "美国商务部 the US Commerce Department · 未能 failed to · 阻止 stem · 最先进的芯片 the best chips · 流向中国 the flow ... to China",
    frame: "The ... failed to stem the flow of ... to ...",
    note: "fail to do 表示‘未能做某事’；stem the flow of 表示‘遏制……的流动’。",
    analysis: "找完整谓语：failed；to stem 是被收回谓语权的非谓语。定骨架：The US Commerce Department + failed，属于 SV。向外扩展：to stem... 说明“未能做什么”；the flow 是 stem 的宾语，of the best chips 和 to China 再补充流动的内容与方向。",
    grammarLinks: [
      { label: "非谓语的岗位", href: "/grammar/chapter-14.html#jobs" },
      { label: "主干向外扩展", href: "/grammar/chapter-03.html#idea" }
    ],
    source: "The Commerce Department ... has failed abjectly to stem the flow of the best chips to China."
  },
  {
    chinese: "这种权力不受惩罚的文化损害了企业，也削弱了国家安全。",
    answer: "This culture of impunity has damaged the company and undermined national security.",
    core: "damage ... and undermine ...",
    meaning: "损害……并削弱……",
    vocabulary: [
      { word: "impunity", ipa: "/ɪmˈpjuːnəti/", meaning: "不受惩罚" },
      { word: "damage", ipa: "/ˈdæmɪdʒ/", meaning: "损害" },
      { word: "undermine", ipa: "/ˌʌndərˈmaɪn/", meaning: "逐渐削弱" }
    ],
    keywords: "这种文化 this culture · 不受惩罚 of impunity · 损害了 has damaged · 企业 the company · 削弱了 undermined · 国家安全 national security",
    frame: "This culture of ... has damaged ... and undermined ...",
    note: "has damaged 与 undermined 共用助动词 has，构成现在完成时的并列谓语。",
    analysis: "找谓语：has damaged / (has) undermined，共用一个主语和助动词。定骨架：This culture of impunity（S）+ 两组 V-O，属于两个并列的 SVO。看省略：第二个谓语前省去重复的 has，但平行关系由 and 清楚标出。",
    grammarLinks: [
      { label: "并列与省略", href: "/grammar/chapter-13.html#omit" },
      { label: "五种基本句型", href: "/grammar/chapter-09.html#five" }
    ],
    source: "This culture of impunity must end. It has damaged one of America's great corporate successes and undermined its national security."
  }
];

const translationProcesses = {
  "20261226": [
    { grammar: "despite 后接名词短语；is expected to grow 是被动结构。", words: "despite（尽管）、GDP（国内生产总值）、grow（增长）。", order: "先写全球GDP的预期，再用despite补充不利背景。" },
    { grammar: "现在完成时 has supported 表示过去发生并持续影响现在。", words: "investment（投资）、boom（热潮）、support（支撑）。", order: "先写人工智能投资热潮，再写它支撑的结果。" },
    { grammar: "best-performing 是复合形容词，逗号后是同位语。", words: "perform（表现）、Slovenia（斯洛文尼亚）、population（人口）。", order: "先确定表现最佳的经济体，再补充国家规模。" },
    { grammar: "has benefited from 是现在完成时，from引出受益来源。", words: "benefit（受益）、infrastructure（基础设施）、bonanza（巨大收益）。", order: "先写韩国，再说明它从什么热潮中受益。" },
    { grammar: "with + 名词 + 分词/形容词是伴随结构。", words: "perform（表现）、tumble（下降）、core inflation（核心通胀）。", order: "先写冰岛表现最差，再补充GDP和通胀的状态。" },
    { grammar: "for all 表示尽管；take the cake 是‘最突出’的习语。", words: "fuss（热议）、take the cake（夺冠）、growth（增长）。", order: "先承认AI热议，再突出波兰的经济增长成绩。" }
  ],
  "20261225": [
    { grammar: "have been built 是现在完成时被动语态；that引导同位语从句。", words: "empire（商业集团）、trusted（可信的）、charge（收取价格）。", order: "先写商业帝国，再补充它建立在什么理念之上。" },
    { grammar: "that 引导 notion 的同位语从句；must come at 表示以某种代价获得。", words: "notion（观念）、quality（品质）、premium（溢价）。", order: "先写中国企业正在挑战什么，再说明被挑战的观念。" },
    { grammar: "are building 表示正在建立，冒号后解释 simple idea。", words: "carmaker（汽车制造商）、reputation（声誉）、affordable（可承受的）。", order: "先写汽车制造商建立声誉，再列出价格和配置的理念。" },
    { grammar: "that 引导定语从句修饰 prices，undercut 表示以更低价胜出。", words: "well-equipped（配置齐全的）、undercut（低价胜出）、established（成熟的）。", order: "先写车型特点，再写它们如何与老牌品牌竞争。" },
    { grammar: "resonate with 后接产生共鸣的对象。", words: "combination（结合）、resonate（引起共鸣）、sector（行业）。", order: "先写价格与品质的组合，再写它打动了谁。" },
    { grammar: "have the potential to do 表示有潜力做某事。", words: "potential（潜力）、competitor（竞争者）、premium（高端的）。", order: "先写中国品牌的潜力，再说明潜力覆盖的消费领域。" }
  ],
  "20261224": [
    { grammar: "现在完成时表示历史上刚刚实现的成就。", words: "orbit（轨道）、return（返回）、whole（完整的）。", order: "先写有史以来第一次，再写火箭完成了什么。" },
    { grammar: "and 连接同一主语的两个过去时谓语。", words: "upper stage（上面级）、relight（重新点燃）、launch tower（发射塔）。", order: "先写上面级的两个连续动作，再补充落点。" },
    { grammar: "had completed 表示过去某一时点以前已经完成，but引出转折。", words: "feat（壮举）、separately（分别地）、mission（任务）。", order: "先写过去分别完成，再强调从未在一次任务中合并完成。" },
    { grammar: "was caught 是一般过去时被动语态，after短语表示时间。", words: "booster（助推器）、catch（捕获）、liftoff（升空）。", order: "先写助推器被捕获，再补充发生的时间。" },
    { grammar: "动名词短语作主语；not the same as 表示不等同。", words: "catch（捕获）、reuse（重复使用）、same（相同的）。", order: "先把两个动作名词化，再表达它们的区别。" },
    { grammar: "how well 引导主语从句；as ... as 表示同等重要。", words: "heat shield（隔热罩）、survive（经受住）、critical（关键的）。", order: "先写隔热罩的表现，再比较它与捕获的重要性。" }
  ],
  "20261223": [
    { grammar: "现在进行时表示权力正在流失，from引出来源。", words: "drain（流失）、president（总统）、term（任期）。", order: "先写权力变化，再限定发生在第二任期。" },
    { grammar: "that 引导宾语从句，opposing Trump 是动名词作主语。", words: "oppose（反对）、mean（意味着）、suicide（自杀）。", order: "先写共和党人过去的看法，再说明反对特朗普的含义。" },
    { grammar: "现在完成时强调中期选举对当前局势的影响。", words: "midterm（中期选举）、defeat（惨败）、spell（魔咒）。", order: "先写选举结果，再写它打破了什么。" },
    { grammar: "will investigate 表示将要调查，of短语修饰 dealings。", words: "Congress（国会）、investigate（调查）、dealing（交易）。", order: "先写国会的行动，再写调查对象。" },
    { grammar: "过去时主句后用分词短语补充法案内容。", words: "Senate（参议院）、unanimously（一致地）、export（出口）。", order: "先写参议院通过法案，再说明法案收紧什么。" },
    { grammar: "as 引导时间或原因状语从句，may turn on 表示可能互相攻击。", words: "mount（加剧）、administration（政府）、one another（彼此）。", order: "先写白宫压力增加，再写政府成员可能的反应。" }
  ],
  "20261222": [
    { grammar: "seem to do 表示似乎做某事，with短语补充方式。", words: "seem（似乎）、ability（能力）、surprise（使惊讶）。", order: "先写人工智能的频繁惊喜，再补充发生频率。" },
    { grammar: "can 后接动词原形，from引出还原所用材料。", words: "reconstruct（还原）、document（文件）、shredded（被撕碎的）。", order: "先写AI能还原什么，再写文件来自哪里。" },
    { grammar: "require sb to do 表示需要某人做某事。", words: "require（需要）、arrange（排列）、fragment（碎片）。", order: "先写过程的要求，再写人类要完成的动作。" },
    { grammar: "where 引导 identify 的宾语从句，belongs 表示应放置的位置。", words: "identify（识别）、scrap（碎片）、belong（应放在）。", order: "先写AI识别，再补充每片纸的归属。" },
    { grammar: "that 引导 mean 的宾语从句，does not mean 表示否定。", words: "demonstration（演示）、shredder（碎纸机）、obsolete（过时的）。", order: "先写演示不代表什么，再写所有碎纸机的情况。" },
    { grammar: "even when 引导让步时间从句，may表示可能。", words: "infer（推断）、sensitive（敏感的）、visible（可见的）。", order: "先写AI可能推断信息，再补充摄像头看不见的条件。" }
  ],
  "20261221": [
    { grammar: "if 从句用一般现在时，主句用 will；need to 表示需要。", words: "scarcity（匮乏）、human（人类）、punch a clock（打卡上班）。", order: "先写AI终结匮乏的条件，再写人类工作方式的变化。" },
    { grammar: "may 表示可能，deliver A to B 表示把A带给B。", words: "deliver（带来）、abundance（充足）、fabulous（惊人的）。", order: "先写AI和机器人，再写它们给所有人带来的结果。" },
    { grammar: "even if 引导让步条件从句，may表示可能结果。", words: "rich（富有的）、continue（继续）、work（工作）。", order: "先写富有这一条件，再写人们可能继续工作的结果。" },
    { grammar: "not only A but also B 连接两个并列宾语。", words: "provide（提供）、purpose（目标）、accomplishment（成就）。", order: "先写工作带来的收入，再并列写精神收益。" },
    { grammar: "compete for 后接竞争目标，scarce 修饰并列名词。", words: "compete（竞争）、scarce（稀缺的）、resource（资源）。", order: "先写有些人会竞争，再写竞争的对象。" },
    { grammar: "how 引导表语从句，without work 是后置修饰。", words: "meaning（意义）、without（没有）、real（真正的）。", order: "先写真正的问题，再说明问题发生在什么世界里。" }
  ],
  "20261219": [
    { grammar: "一般现在时描述每年重复发生的事实。", words: "choose（选择）、country（国家）、December（十二月）。", order: "先写《经济学人》做什么，再补充发生的时间。" },
    { grammar: "that 引导定语从句修饰 country；has improved 用现在完成时。", words: "reward（奖励）、improve（进步）、during（在……期间）。", order: "先写奖励对象，再补充这个国家为什么被选中。" },
    { grammar: "through + 名词表示实现动作的方式。", words: "remove（赶走）、ruling（统治的）、protest（抗议）。", order: "先写尼泊尔民众做了什么，再写他们通过什么方式实现。" },
    { grammar: "and 连接同一主语的两个并列过去时谓语。", words: "resist（抵制）、insult（侮辱）、diversification（多元化）。", order: "先写加拿大抵制什么，再并列写它推动的贸易变化。" },
    { grammar: "go to 表示奖项授予某人或某国；because 引出原因。", words: "prize（奖项）、remove（罢免）、because（因为）。", order: "先写奖项归属，再用because说明匈牙利获奖的理由。" },
    { grammar: "to fight 和 restore 并列，说明 acted quickly 的目的。", words: "government（政府）、corruption（腐败）、restore（恢复）。", order: "先写政府迅速行动，再列出它要完成的两个目标。" }
  ],
  "20261218": [
    { grammar: "restrict sales of 后接被限制销售的物品，to China 说明对象。", words: "restrict（限制）、powerful（强大的）、chip（芯片）。", order: "先写谁限制，再写限制的芯片和销售对象。" },
    { grammar: "rent A from B 表示从B租用A。", words: "rent（租用）、computing power（算力）、data centre（数据中心）。", order: "先写中国企业租用什么，再写算力来自哪里。" },
    { grammar: "The biggest problem is 是主系表结构，of 短语修饰 supply。", words: "bottleneck（瓶颈）、advanced（先进的）、supply（供应）。", order: "先确定最大的困难，再补充具体是哪种供应不足。" },
    { grammar: "make + 宾语 + 动词原形构成使役结构。", words: "weaker（较弱的）、work together（一起工作）、efficiently（高效地）。", order: "先写公司尝试做什么，再写被要求协同工作的芯片。" },
    { grammar: "depend on 后接依赖对象，for training 说明用途。", words: "depend（依赖）、model（模型）、training（训练）。", order: "先写中国企业依赖什么，再补充依赖这些模型的目的。" },
    { grammar: "push + 宾语 + to do 表示推动某人或某物做某事。", words: "eventually（最终）、push（推动）、local（本土的）。", order: "先写压力产生的结果，再写中国要建设什么。" }
  ],
  "20261217": [
    { grammar: "want to do 后接动词原形，by 2030 表示截止时间。", words: "carmaker（汽车制造商）、largest（最大的）、by（不晚于）。", order: "先写比亚迪的目标，再补充实现目标的时间。" },
    { grammar: "are below 是比较结构，Toyota's 省略了 sales。", words: "sales（销量）、below（低于）、still（仍然）。", order: "先确定比较双方，再写比亚迪销量低于丰田。" },
    { grammar: "is expanding 是现在进行时，地点短语说明工厂在哪里。", words: "expand（扩大）、factory（工厂）、overseas（海外的）。", order: "先写比亚迪正在扩张，再列出工厂所在国家。" },
    { grammar: "may be closed 是情态动词加被动语态，to 引出对象。", words: "market（市场）、closed（关闭的）、Chinese（中国的）。", order: "先写美国市场可能关闭，再说明被排除的是中国汽车。" },
    { grammar: "could 表示可能，become 后接名词补语。", words: "overseas（海外的）、source（来源）、growth（增长）。", order: "先写海外销售，再说明它可能成为公司增长的来源。" },
    { grammar: "even if 引导让步条件从句，主句用现在完成时强调已经产生的影响。", words: "beat（击败）、industry（行业）、already（已经）。", order: "先写即使未击败丰田的条件，再写比亚迪已经造成的结果。" }
  ],
  "20261216": [
    { grammar: "look more like 后接名词，比较活动的实际性质。", words: "event（活动）、performance（表演）、centre（以……为中心）。", order: "先写这场活动看起来像什么，再说明中心人物。" },
    { grammar: "may receive 表示可能得到，less 修饰不可数名词 attention。", words: "global（全球的）、issue（议题）、attention（关注）。", order: "先写真正重要的全球议题，再说明它们可能被忽视。" },
    { grammar: "want to do 后接动词原形，with China 修饰 trade truce。", words: "extend（延长）、trade（贸易）、truce（休战）。", order: "先写特朗普希望做什么，再补充协议涉及的国家。" },
    { grammar: "is trying to do 是现在进行时，to China 说明销售对象。", words: "Congress（国会）、restrict（限制）、sales（销售）。", order: "先写美国国会正在推动的行动，再写限制的具体内容。" },
    { grammar: "be + 副词 + 形容词构成系表结构。", words: "summit（峰会）、mostly（主要地）、ceremonial（礼仪性的）。", order: "先确定主语是峰会，再用系表结构评价它的性质。" },
    { grammar: "will take over 表示将来的接任，next year 作时间状语。", words: "Britain（英国）、take over（接任）、leadership（领导权）。", order: "先写英国接任什么，再补充接任时间。" }
  ],
  "20261215": [
    { grammar: "has dominated 是现在完成时，表示过去开始并持续到现在。", words: "generation（世代）、dominate（主导）、politics（政治）。", order: "先写哪个世代，再写它长期主导的领域。" },
    { grammar: "may 表示可能，be likely to 表示更有可能做某事。", words: "millennial（千禧一代的人）、likely（可能的）、power（权力）。", order: "先写千禧一代，再说明它接掌权力的可能性。" },
    { grammar: "真实条件句用 if 加一般现在时，主句用 may 表示可能结果。", words: "win（获胜）、skip（跳过）、transfer（交接）。", order: "先写2028年获胜的条件，再写X世代可能被跳过的结果。" },
    { grammar: "while 连接两个对比分句。", words: "effectively（有效地）、television（电视）、internet（互联网）。", order: "先写婴儿潮一代的传播技术，再用while对比千禧一代。" },
    { grammar: "It is + 形容词 + to do 中it是形式主语，what will happen 是宾语从句。", words: "early（早的）、know（知道）、happen（发生）。", order: "先评价现在的时机，再写尚不能确定的事情。" },
    { grammar: "find a way to do 表示找到做某事的方法。", words: "politician（政治人物）、attract（吸引）、attention（注意力）。", order: "先写X世代政治人物，再说明他们必须找到什么方法。" }
  ],
  "20261214": [
    { grammar: "use A to do B 表示利用A做B。", words: "division（分裂）、society（社会）、strengthen（巩固）。", order: "先写内塔尼亚胡利用什么，再写他达到什么目的。" },
    { grammar: "because 引出原因从句。", words: "opposition（反对派）、citizen（公民）、number（数量）。", order: "先写反对派的结果，再用because补充选民投票原因。" },
    { grammar: "thought 后接that宾语从句；would 表示从过去视角看的将来。", words: "oppose（反对）、process（进程）、threaten（威胁）。", order: "先写反对和平进程，再写他认为可能产生的后果。" },
    { grammar: "turn A into B 表示把A变成B。", words: "religious（宗教的）、ethnic（民族的）、weapon（武器）。", order: "先确定身份分歧是A，再写它被改造成政治武器B。" },
    { grammar: "but 连接转折；take the credit 表示把功劳归于自己。", words: "economy（经济）、credit（功劳）、technology（科技）。", order: "先写经济增长，再用but表达不应独自领功。" },
    { grammar: "It is + 形容词 + to do 中it是形式主语。", words: "premature（过早的）、political（政治的）、obituary（追悼文）。", order: "先评价时机是否成熟，再放入具体动作。" }
  ],
  "20261212": [
    { grammar: "one of the most + 形容词复数表示最……的之一。", words: "valuable（有价值的）、IPO（首次公开发行）、exchange（交易所）。", order: "先写上市这个时间点，再写公司的价值变化。" },
    { grammar: "both A and B 连接两个并列谓语。", words: "promise（潜力）、warn（警告）、risk（风险）。", order: "先写他看到的希望，再并列写他提醒的风险。" },
    { grammar: "be designed to do 表示被设计用来做某事。", words: "originally（最初）、design（设计）、safely（安全地）。", order: "先写公司最初的设计目标，再写动作。" },
    { grammar: "is being used 是现在进行时的被动语态。", words: "model（模型）、enterprise（企业）、adopt（采用）。", order: "先写Claude是被使用的对象，再表达使用正在发生。" },
    { grammar: "but 连接转折；may not be shared 是情态动词与被动语态。", words: "benefit（收益）、share（分享）、equally（平等地）。", order: "先写AI的影响，再表达收益分配可能不均。" },
    { grammar: "because 引出原因从句；can 后接动词原形。", words: "influence（影响）、development（发展）、technology（技术）。", order: "先写《时代》的选择，再用because说明他的影响力。" }
  ],
  "20261211": [
    { grammar: "to protect 是目的状语，说明加息目的。", words: "raise（提高）、rate（利率）、buying power（购买力）。", order: "先写美联储做什么，再用to do表达目的。" },
    { grammar: "Persistent inflation 作主语，undermines 作谓语。", words: "persistent（持续的）、inflation（通胀）、monetary（货币的）。", order: "先确定持续通胀是主语，再写它对体系的影响。" },
    { grammar: "seem inclined to do 表示似乎倾向于；deny 后接that从句。", words: "inclined（倾向的）、deny（否认）、exist（存在）。", order: "先写特朗普的态度，再补充他否认的内容。" },
    { grammar: "ought to 后接动词原形；look in the mirror 是反思自己。", words: "politician（政客）、ought to（应该）、mirror（镜子）。", order: "先写政客们应该做什么，再用比喻表达反思。" },
    { grammar: "must remain 后接形容词表示持续保持某种状态。", words: "attentive（关注的）、sign（迹象）、weakness（疲软）。", order: "先写美联储的政策责任，再写需要关注的信号。" },
    { grammar: "should not 后接动词原形；at the wrong time 作时间状语。", words: "monetary（货币的）、amplify（放大）、swing（波动）。", order: "先写货币政策不应该做什么，再补充不应发生的时间。" }
  ],
  "20261210": [
    { grammar: "because 引出原因状语从句；how much 引出间接疑问从句。", words: "merger（合并）、agree on（就……达成一致）、worth（值……钱）。", order: "先写谁终止了什么，再用 because 写谈不拢的估值问题。" },
    { grammar: "although 引出让步状语从句，trade at 后接估值倍数。", words: "trade（以某价格交易）、multiple（估值倍数）、although（尽管）。", order: "先写估值很高，再用 although 补出企业已经成熟的反差。" },
    { grammar: "estimate 后接 that 宾语从句；be worth + 金额表示价值。", words: "estimate（估计）、business（业务）、billion（十亿）。", order: "先写作者的估计动作，再在 that 从句中写具体价值。" },
    { grammar: "give 可接间接宾语和直接宾语；each 强调分别获得。", words: "market（市场）、trillion（万亿）、premium（溢价）。", order: "先写市场给谁，再写各自获得多少溢价。" },
    { grammar: "真实条件句用 if + 一般现在时，主句用 will；twice as many 修饰可数名词复数。", words: "combine（合并）、produce（产生）、successful（成功的）。", order: "先用 if 写合并条件，再写马斯克的创意不会翻倍。" },
    { grammar: "by + 动名词作方式状语；add up 表示把多项内容加起来。", words: "investor（投资者）、value（评估价值）、asset（资产）。", order: "先写投资者评估伯克希尔，再用 by doing 写评估方法。" }
  ],
  "20261209": [
    { grammar: "say 后接 that 宾语从句；but 连接说话者自我定位与公众追捧两个相反信息。", words: "judge（法官）、hero（英雄）、praise（追捧）。", order: "先写曼焦内说了什么，再用 but 转向一些人的反应。" },
    { grammar: "have donated 是现在完成时；donate A to B 表示把A捐给B。", words: "contributor（捐款者）、donate（捐赠）、defence fund（辩护基金）。", order: "先写捐款者数量，再写累计金额和捐款去向。" },
    { grammar: "forcing... 是现在分词结果状语；force sb to do 用不定式作宾补。", words: "copycat case（模仿案件）、force（迫使）、security（安保）。", order: "先写名字出现在哪里，再写这一现象给企业带来的结果。" },
    { grammar: "rather than 连接两个量刑选项；prosecutors want 是省略关系代词的定语从句。", words: "lawyer（律师）、prison（监禁）、prosecutor（检施f）。", order: "先写辩方请求的刑期，再对比检方希望的终身监禁。" },
    { grammar: "consider 后接两个由 and 并列的 whether 宾语从句。", words: "consider（考虑）、sentence（判决）、deter（震慑）。", order: "先确定法官必须考虑，再并列写改造可能与震慑效果。" },
    { grammar: "although 引出让步状语从句；leave + 宾语 + 形容词构成 SVOC。", words: "surgery（手术）、remove（消除）、numb（麻木的）。", order: "先承认手术消除了疼痛，再转向仍然存在的麻木后果。" }
  ],
  "20261208": [
    { grammar: "after 引出时间状语从句；袭击动作由梁承受，所以用被动语态。", words: "chef（厨师）、attack（袭击）、subway（地铁）。", order: "先写谁去世，再用 nine days after 交代时间，最后写遭袭地点。" },
    { grammar: "because 说明原因；feel 后的 that 宾语从句表达具体感受。", words: "killing（杀害事件）、anger（愤怒）、dangerous（危险的）。", order: "先写事件引发什么，再用 because 写公众的担忧。" },
    { grammar: "arrested for... 后置修饰 people；had been arrested 用过去完成时被动。", words: "major crime（重大犯罪）、arrest（逮捕）、at least（至少）。", order: "先确定主语是超过一半的被捕者，再写他们更早之前的被捕经历。" },
    { grammar: "with 表携带；that read... 是修饰 whistles 的定语从句。", words: "demonstrator（示威者）、protest（抗议）、whistle（口哨）。", order: "先写参加人数和行动，再写携带的物品及口哨上的文字。" },
    { grammar: "argue 后接 that 宾语从句；although 在其中引出让步状语从句。", words: "argue（认为）、cruel（残酷的）、intervention（干预）。", order: "先写文章的观点，再承认孩子能改变，最后落到极端暴力需要干预。" },
    { grammar: "or 连接两个 SVO 分句并表示‘否则’；must 后接动词原形。", words: "elected official（民选官员）、victim（受害者）、take action（采取行动）。", order: "先写官员必须做什么，再用 or 引出不做时选民的回应。" }
  ],
  "20261207": [
    { grammar: "name + 宾语 + 名词宾补，表示把某物评为某种身份。", words: "name（评选）、slopaganda（AI低质宣传）、word of the year（年度词汇）。", order: "先写评选机构和动作，再放入选词，最后补评选结果。" },
    { grammar: "and 连接两个谓语；made by AI 是过去分词短语，后置修饰 content。", words: "combine（组合）、propaganda（宣传）、refer to（指的是）。", order: "先说明词的构成，再写它指代什么，最后补制作方式。" },
    { grammar: "like 后接动名词；whether 引出介词 about 的宾语从句。", words: "spread（传播）、political message（政治信息）、reality（现实）。", order: "先写特朗普喜欢怎样传播，再转折写他不在乎的事情。" },
    { grammar: "that 引出定语从句修饰 content；creates 和 gains 是并列谓语。", words: "crude content（粗劣内容）、anger（愤怒）、engagement（互动量）。", order: "先写平台奖励什么，再用 that 从句写内容产生的两个效果。" },
    { grammar: "find it + 形容词 + to do 中 it 是形式宾语；whether...or... 表选择。", words: "increasingly（越来越）、tell（辨别）、made by AI（由AI制作）。", order: "先写人们觉得困难，再用不定式和 whether 从句说明难在哪里。" },
    { grammar: "need 后接名词宾语；to protect 是目的状语。", words: "tremendous（巨大的）、co-operation（合作）、reason（理性）。", order: "先写社会需要什么，再写这些努力要保护的对象。" }
  ],
  "20261205": [
    { grammar: "about 后用 how 间接疑问从句；had reached 表示芯片流入早于听证。", words: "public hearing（公开听证会）、reach（流入）、answer questions about（回答有关……的问题）。", order: "先写黄仁勋回答问题，再用 how 从句说明问题内容，最后补听证场合。" },
    { grammar: "accuse sb of doing 与 deny doing 都接动名词；but 连接转折。", words: "senator（参议员）、accuse（指责）、secret information（机密信息）。", order: "先写参议员的指责，再转折写黄仁勋否认了什么。" },
    { grammar: "admit 后接 that 宾语从句；had been diverted 是过去完成时被动语态。", words: "closed session（闭门问询）、admit（承认）、divert（转运）。", order: "先交代问询场合，再写承认，最后把芯片作为被转运的对象。" },
    { grammar: "accuse sb of + 名词；blindness to 表示对……视而不见。", words: "lawmaker（议员）、wilful blindness（故意视而不见）、national-security risk（国家安全风险）。", order: "先写谁指责谁，再补指责的具体内容和对象。" },
    { grammar: "and 连接现在进行时和现在完成时，分别表达正在做与已经完成。", words: "chip location（芯片位置）、appoint（任命）、compliance officer（合规官）。", order: "先写正在核验的位置，再并列写已经任命的职位。" },
    { grammar: "but 对比特朗普的支持和疑虑未消；现在完成时强调结果延续至今。", words: "support（支持）、hearing（听证会）、remove doubts（消除疑虑）。", order: "先写特朗普仍支持谁，再转折写听证会没有做到什么。" }
  ],
  "20261204": [
    { grammar: "turn A into B 表示把A变成B；复合形容词 trillion-dollar 中 dollar 用单数。", words: "failing（衰落的）、textile company（纺织公司）、trillion-dollar business（万亿美元企业）。", order: "先放两位搭档作主语，再写被改变的公司和变化结果。" },
    { grammar: "but 连接一般规律与反常事实；discuss 直接接宾语，不加 about。", words: "shared leadership（共同领导）、major decision（重大决定）、discuss...with...（与……讨论……）。", order: "先写共同领导通常失败，再写巴菲特与谁讨论哪些决定。" },
    { grammar: "一般过去时概括长期做法；principles and standards 是并列宾语。", words: "partner（搭档）、ethical（道德的）、principle（原则）。", order: "先写两位搭档，再写始终遵守的共同原则和标准。" },
    { grammar: "while 连接两个对比分句；Munger's 后省略重复的 knowledge。", words: "knowledge（知识）、deep（深厚的）、broad（广博的）。", order: "先写巴菲特知识的特点，再用 while 对比芒格。" },
    { grammar: "accept 后接 that 宾语从句；but 连接接受权力边界与坦率反驳。", words: "final say（最终决定权）、challenge（质疑）、honestly（坦率地）。", order: "先写芒格接受什么，再转折写他仍会怎样做。" },
    { grammar: "which 引出非限制性定语从句，指代前面整件事；help sb/sth do。", words: "stay out of the spotlight（远离聚光灯）、partnership（合作关系）、decade（十年）。", order: "先写芒格愿意做什么，再用 which 写这个选择带来的结果。" }
  ],
  "20261203": [
    { grammar: "主句用一般过去时；by + 动名词说明赚钱的方式；when 从句交代时间。", words: "earn money（赚钱）、deliver newspapers（送报纸）、sell Coke（卖可乐）。", order: "先写巴菲特赚了钱，再用 by 写方法，最后补年轻时这一时间背景。" },
    { grammar: "teach + 人 + to do 表示教某人做某事；that 从句修饰 shares。", words: "look for（寻找）、cheap shares（廉价股票）、overlook（忽视）。", order: "先写格雷厄姆教了谁，再写寻找什么，最后说明这些股票被谁忽视。" },
    { grammar: "and 连接同一主语的两个过去时动作；below 表示低于某个价值。", words: "strong company（优秀公司）、buy（买入）、intrinsic value（内在价值）。", order: "先写寻找公司，再并列写以什么价格买入。" },
    { grammar: "believe 后接省略 that 的宾语从句；instead of 后接动名词。", words: "investor（投资者）、hold（持有）、selling price（卖出价格）。", order: "先写巴菲特的看法，再写应该长期持有什么，最后对比不必担心什么。" },
    { grammar: "because 引出原因从句；business 后省略关系代词 that。", words: "avoid（避开）、dotcom bubble（互联网泡沫）、invest in（投资于）。", order: "先写巴菲特避开什么，再用 because 解释他的投资原则。" },
    { grammar: "and 连接两个过去时谓语；show 后接 that 宾语从句。", words: "give away（捐出）、fortune（财富）、long-term returns（长期回报）。", order: "先写他如何处理财富，再写他证明了什么道理。" }
  ],
  "20261202": [
    { grammar: "用现在完成时概括已经取得的成果；and 连接进一步判断。", words: "take the lead（取得领先）、industry（产业）、aviation（航空业）。", order: "先写中国已经在哪些领域领先，再写航空业可能成为下一个。" },
    { grammar: "can 表示能力；but 连接已有能力与尚待完成的认证。", words: "carry up to（最多搭载）、passenger（乘客）、safety approval（安全认证）。", order: "先写飞机最多能搭载多少人，再转折写它仍需要安全认证。" },
    { grammar: "真实条件句中 if 从句用一般现在时，主句用 may 表示可能结果。", words: "apply...to...（把……应用于……）、aircraft（飞机）、depend on（依赖）、component（零部件）。", order: "先写中国应用电池技术这一条件，再写欧洲制造商可能面临的依赖。" },
    { grammar: "both...and...连接两个并列宾语；不定式说明资金用途。", words: "home market（国内市场）、capital（资金）、support（支持）。", order: "先写中国拥有国内市场，再并列写支持航空业的资金。" },
    { grammar: "用现在完成时的被动语态表示问题一直持续到现在。", words: "be troubled by（受到……困扰）、production delay（生产延误）、a lack of innovation（创新不足）。", order: "先写波音和空客作并列主语，再列出两项长期问题。" },
    { grammar: "so 连接原因与结果；must 后接动词原形。", words: "critical industry（关键产业）、act（采取行动）、as soon as possible（尽快）。", order: "先写西方不能失去什么，再用 so 写必须采取的行动。" }
  ],
  "20261201": [
    { grammar: "用一般过去时概括已经完成的选举结果。", words: "voter（选民）、end（结束）、in power（执政）。", order: "先写西班牙选民，再写他们结束了谁的多年执政。" },
    { grammar: "enough + 名词 + to do 表示数量足以完成某事。", words: "seat（议席）、form（组建）、majority government（多数政府）。", order: "先写两党拥有足够席位，再用不定式写能够组成的政府。" },
    { grammar: "which 引出非限制性定语从句，补充说明整个主句带来的结果。", words: "depend on（依靠）、unknown territory（未知领域）。", order: "先写人民党必须依靠呼声党，再补充这一事实把西班牙带向何处。" },
    { grammar: "but 连接共同目标与具体分歧；disagree on 后接争议事项。", words: "tighter immigration controls（更严格的移民管控）、method（方法）。", order: "先写两党的共同目标，再转折写它们在哪方面意见不同。" },
    { grammar: "must 后接动词原形；三个名词短语并列作宾语。", words: "tax cut（减税）、defence spending（国防开支）、housebuilding（住房建设）。", order: "先写新政府必须平衡，再依次列出三项任务。" },
    { grammar: "may 表示可能，will 表示未来结果；but 连接暂时状态与后续考验。", words: "continue to（继续）、local election（地方选举）、political future（政治前途）。", order: "先写桑切斯可能继续任职，再写什么将决定他的前途。" }
  ],
  "20261130": [
    { grammar: "用 yet 连接两个主系表分句，突出公司年龄与估值的反差。", words: "less than six years old（不足六年）、be worth（价值为）、one trillion dollars（一万亿美元）。", order: "先写公司年龄，再用 yet 转向它已经达到的估值。" },
    { grammar: "用 may be 表示谨慎判断；parallel to 说明与谁相似。", words: "historical（历史上的）、closest（最接近的）、parallel（参照物）。", order: "先确定东印度公司作主语，再写判断和比较对象。" },
    { grammar: "用 not only ... but also ... 连接两个过去时动作。", words: "collect taxes（征税）、control（控制）、a huge army（庞大军队）。", order: "先写征税，再平行补上控制军队。" },
    { grammar: "after 引出先发生的事情；主句用 take ... away。", words: "abuse power（滥用权力）、gradually（逐步地）、take away（收回）。", order: "先交代公司滥权，再写英国政府逐步收权。" },
    { grammar: "用 but 连接‘拥有权力’和‘无法控制’两项相反事实。", words: "both companies（两家公司）、enormous power（巨大权力）、agents（代理人）。", order: "先写共有的权力，再转折写共有的控制难题。" },
    { grammar: "真实条件句中 if 从句用一般现在时，主句用 will。", words: "cause an accident（造成事故）、probably（很可能）、step in（出手干预）。", order: "先写事故条件，再写美国政府可能采取的行动。" }
  ],
  "20261128": [
    { grammar: "用 but 连接两种能力的对比；can 后接动词原形。", words: "solve（解决）、complex problem（复杂问题）、struggle with（难以应付）。", order: "先写 AI 能做什么，再写机器人仍做不好什么。" },
    { grammar: "while 连接两个同时发生、方向相反的现在进行时变化。", words: "improve（提高）、hardware price（硬件价格）、fall sharply（大幅下降）。", order: "先写能力提高，再对照价格下降。" },
    { grammar: "用 and 连接结构相同的两个 SVO 分句，单数主语都配 provides。", words: "provide（提供）、robotic body（机器人身体）、matching strength（配套体力）。", order: "按‘AI—大脑、身体—体力’形成平行表达。" },
    { grammar: "could 表示可能性，后接 enter 原形；within 放在句末作时间状语。", words: "humanoid robot（人形机器人）、enter（进入）、within（在……之内）。", order: "先写谁可能进入哪里，最后补时间范围。" },
    { grammar: "not only ... but also ... 连接两个并列宾语。", words: "disrupt（冲击）、office work（办公室工作）、blue-collar job（蓝领工作）。", order: "先搭出 Robots will disrupt，再并列两类工作。" },
    { grammar: "make + 宾语 + 形容词；but 连接两种相反的可能结果。", words: "goods（商品）、cheaper（更便宜）、unequal（不平等）。", order: "先写商品价格的好处，再转向社会分配的风险。" }
  ],
  "20261127": [
    { grammar: "用but连接两个过去时分句，形成‘成果少、信号强’的转折。", words: "summit（峰会）、achieve little（几乎没有成果）、sinister message（不祥信号）。", order: "先写峰会取得的成果，再用but转向它释放的信号。" },
    { grammar: "call on + 宾语 + to do；两个动作由and并列。", words: "middle powers（中等强国）、work together（合作）、free...from...（使……摆脱……）。", order: "先写卡尼呼吁谁，再依次写合作和摆脱依赖两个目标。" },
    { grammar: "用现在进行时表示正在推进；turn A into B表达变化结果。", words: "turn into reality（变成现实）、trade and defence partnerships（贸易与防务伙伴关系）。", order: "Canada作主语，接is turning和计划，再补结果与方式。" },
    { grammar: "depend on是固定搭配；两个依赖对象由and并列。", words: "depend heavily on（高度依赖）、technology（技术）、supply chains（供应链）。", order: "先写中等强国仍然依赖，再列美国技术与中国供应链。" },
    { grammar: "动名词短语作主语；can共用在reduce和create两个谓语前。", words: "renewable energy（可再生能源）、reduce dependence（减少依赖）、create dependence（造成依赖）。", order: "先写转向新能源，再用but对比减少美国依赖与增加中国依赖。" },
    { grammar: "if从句用一般现在时，主句用will表示条件结果。", words: "form a united voice（形成统一声音）、struggle to（艰难地做）、a seat at the table（一席之地）。", order: "先写无法形成统一声音这一条件，再写争取谈判席位的结果。" }
  ],
  "20261126": [
    { grammar: "as引出时间从句；主句用more...than构成比较级。", words: "head into（步入）、market-watcher（市场观察人士）、more worried than usual（比往常更担忧）。", order: "先用as交代进入2027年，再写市场人士的担忧变化。" },
    { grammar: "三个名词短语并列作主语；may not后接动词原形。", words: "energy shock（能源冲击）、trade war（贸易战）、interest rate（利率）。", order: "先列三个传统风险，再写它们可能不会引发下一场危机。" },
    { grammar: "两个名词由and并列作主语，系动词用are。", words: "government debt（政府债务）、artificial intelligence（人工智能）、economic risk（经济风险）。", order: "先列两个风险来源，再判断它们可能是当今最大的经济风险。" },
    { grammar: "could表示可能性，后接trigger原形；句子采用SVO。", words: "trading program（交易程序）、trigger（引发）、stock-market crash（股市暴跌）。", order: "先写AI交易程序，再写可能引发的突然全球暴跌。" },
    { grammar: "expect + 宾语 + to do；but后用现在完成时说明截至现在仍未发生。", words: "replace（取代）、white-collar worker（白领）、has not happened（尚未发生）。", order: "先写过去的就业预期，再用but转向现实结果。" },
    { grammar: "will probably表达预测；of its own后置修饰form。", words: "economic crash（经济危机）、form（形态）、of its own（独有的）。", order: "先写下一场危机，再写它很可能拥有独特形态。" }
  ],
  "20261125": [
    { grammar: "用一般过去时概括已完成的回归；after补充时间和压力背景。", words: "return to（重返）、pressure（压力）。", order: "先写黄仁勋作主语，再写returned to Nvidia，最后补after时间短语。" },
    { grammar: "用SVO简单句；of短语后置修饰trajectory。", words: "reinstatement（复职）、trajectory（走势）。", order: "先写复职改变了走势，再补走势属于整个股票市场。" },
    { grammar: "believe后接that宾语从句；depend on是固定搭配。", words: "supporters（支持者）、AI boom（AI热潮）、depend on（依赖）。", order: "先写支持者的看法，再在that从句中写热潮依赖谁。" },
    { grammar: "want + 宾语 + to do表示希望某事继续。", words: "debt-laden（负债累累的）、continue（继续）。", order: "主语和want之后，先放AI boom，再用to continue补充希望的动作。" },
    { grammar: "fear后接that从句；has harmed用现在完成时表示影响延续至今。", words: "affair（婚外情）、harm（损害）、national security（国家安全）。", order: "先写多数美国人的担忧，再写婚外情已经损害什么。" },
    { grammar: "cause + 宾语 + to do表示导致某物发生变化。", words: "accountability（问责）、collapse（崩溃）。", order: "先写问责作主语，再用could cause接体系和to collapse。" }
  ],
  "20261124": [
    { grammar: "一般过去时failed概括已发生的故障；within表示时间范围。", words: "digital systems（数字系统）、fail（失灵）。", order: "先放多个系统作主语，再写failed，最后补地点和时间。" },
    { grammar: "There is表示存在；that从句解释evidence的内容。", words: "evidence（证据）、wayward AI（失控的AI）、be to blame（应负责）。", order: "先写几乎没有证据，再用that从句写谁应负责。" },
    { grammar: "to make是不定式，修饰effort；make接宾语和形容词宾补。", words: "incident（事故）、involve（涉及）、secure（安全的）。", order: "先写每起事故涉及努力，再说明努力的目标。" },
    { grammar: "can后接动词原形；at...speed表示方式。", words: "identify（识别）、vulnerability（漏洞）、unprecedented（前所未有的）。", order: "AI作主语，依次写能力、动作、对象和速度。" },
    { grammar: "主语中心词volume是单数；can overwhelm构成情态谓语。", words: "volume（数量）、patching（修补）、overwhelm（压垮）。", order: "先写大量快速修补作主语，再写它可能压垮技术团队。" },
    { grammar: "but连接两个并列分句，并用short term与long term形成对照。", words: "outage（故障）、increase（增加）、safer（更安全）。", order: "先写短期风险，再用but转向长期结果。" }
  ],
  "20261123": [
    { grammar: "send + 宾语 + doing表示使某物进入某种状态。", words: "critical report（批评性报告）、shares（股价）、tumble（暴跌）。", order: "先写报告作主语，再用sent接AMD shares和tumbling，最后补幅度。" },
    { grammar: "whether引出宾语从句；could be supported使用被动语态。", words: "financial commitments（财务承诺）、cash（现金）、support（支撑）。", order: "先写The report questioned，再把能否被现金支撑放入whether从句。" },
    { grammar: "but连接转折并列句；have not proved使用现在完成时。", words: "allegations（指控）、scrutiny（审查）、wrongdoing（不当行为）。", order: "先写指控值得审查，再转折说明尚未证明不当行为。" },
    { grammar: "remain作系动词，bullish作表语。", words: "analysts（分析师）、bullish on（看好）、long-term prospects（长期前景）。", order: "Analysts作主语，接remain bullish on和看好的对象。" },
    { grammar: "to diversify和(to) reduce构成并列不定式。", words: "infrastructure（基础设施）、dependence on（对……的依赖）。", order: "先写OpenAI wants to，再依次写多元化和降低依赖两个目标。" },
    { grammar: "but连接两个完整分句；that回指前面的容量。", words: "megawatts（兆瓦）、capacity（容量）、total deal（整个协议）。", order: "先写提供的算力，再用but that is only说明占比。" }
  ],
  "20261121": [
    { grammar: "用 neither...nor... 并列两个否定主语，has 与近处的 Iran 保持一致。", words: "means（手段）、end the war（结束战争）。", order: "先放 Neither America nor Iran，再写 has the means，最后用不定式说明用途。" },
    { grammar: "but 连接表面意愿与真实选择；do so 替代重复动作。", words: "claim（声称）、be willing to（愿意）、a long war（持久战）。", order: "先写双方声称愿意作战，再用 but neither 表达无人真正愿意。" },
    { grammar: "hope 后接 that 宾语从句；force + 宾语 + to do。", words: "economic pressure（经济压力）、give in（屈服）。", order: "先写 Trump hopes，再在 that 从句中安排压力、伊朗和屈服。" },
    { grammar: "用现在完成时概括截至目前的三个阶段。", words: "war strategy（战争策略）、go through（经历）、phase（阶段）。", order: "主语 Iran's war strategy 后直接接 has gone through three phases。" },
    { grammar: "leaving... 用现在分词表示结果。", words: "break the deadlock（打破僵局）、status quo（现状）。", order: "先写没有办法，再用逗号后的 leaving 说明结果。" },
    { grammar: "but 对比不能结束与能够延续；keep + 宾语 + doing。", words: "end the war（结束战争）、keep it going（让它继续）。", order: "先写 cannot end，再用 but both can keep it going 收束。" }
  ],
  "20261120": [
    { grammar: "一般现在时表达词语的功能；distinguish A from B。", words: "human work（人类工作）、output（成果）。", order: "先写词典作主语，再安排 A 和 from B。" },
    { grammar: "现在完成时表示问题延续至今；whether 引出问题的具体内容。", words: "advances（进展）、achieve consciousness（获得意识）。", order: "先写 AI 进展引发问题，再补 whether 从句。" },
    { grammar: "to which 引出定语从句，修饰 extent；rely on 保留介词。", words: "reconsider（重新思考）、extent（程度）、rely on（依赖）。", order: "先搭主句，再用 to which 说明依赖程度。" },
    { grammar: "that 引出宾语从句；as opposed to 标明对照来源。", words: "human-made（人造的）、work（作品）、as opposed to（而不是）。", order: "先写 human-made shows，再写作品来自人类而非AI。" },
    { grammar: "prevent + 宾语 + from doing 是固定结构。", words: "language（语言）、prevent（阻止）、take away（夺走）。", order: "Perhaps 放句首，接 language can prevent robots from...。" },
    { grammar: "what 引出表语从句；make + 宾语 + 形容词。", words: "desire（欲望）、judgment（判断）、human（人类的）。", order: "先列两个并列主语，再用 may be what makes us human。" }
  ],
  "20261119": [
    { grammar: "even though 引出让步从句，still 强化反常结果。", words: "board（董事会）、bring back（让……回归）、support（支持）。", order: "先写董事会拒绝，再写科技领袖仍支持。" },
    { grammar: "一般现在时描述持续影响；from...to... 标范围。", words: "influence（影响力）、extend（延伸）、economy（经济）。", order: "Huang's influence 作主语，再写起点和终点。" },
    { grammar: "depend on 是固定搭配；heavily 放在介词短语前修饰程度。", words: "AI industry（人工智能产业）、Nvidia's chips（英伟达芯片）。", order: "先写产业，再接 depends heavily on。" },
    { grammar: "believe 后接 that 宾语从句；too...to... 表示过于重要而不能倒。", words: "too big to fail（大到不能倒）。", order: "许多人作主语，在 that 从句中写 Huang 的状态。" },
    { grammar: "make + 宾语 + responsible 构成宾补；responsible 后接 for。", words: "leader（领导者）、be responsible for（对……负责）。", order: "先写公司不应让谁怎样，再补负责对象。" },
    { grammar: "动名词短语作主语，谓语用第三人称单数。", words: "tie...to...（把……系于）、fate（命运）、extreme risk（极端风险）。", order: "先用 Tying 构成主语，再写 creates an extreme risk。" }
  ],
  "20261118": [
    { grammar: "as 引出时间状语；主句用 will 表示未来。", words: "midterms（中期选举）、succeed（继任）、race（竞争）。", order: "先写尘埃落定，再写接班竞争将开始。" },
    { grammar: "will continue to 表示未来仍将持续；三个宾语并列。", words: "affect（影响）、regional politics（地区政治）。", order: "主语后接 will continue to affect，再列三个领域。" },
    { grammar: "一般现在时概括文章判断；复数 risks 接 include。", words: "debt（债务）、cyber-attacks（网络攻击）、supply chain（供应链）。", order: "先写真实风险，再列并列项目。" },
    { grammar: "现在进行时表示正在发生的压力。", words: "interest rates（利率）、squeeze（挤压）、households（家庭）。", order: "Higher interest rates 作主语，再写正在挤压的两个对象。" },
    { grammar: "will 表示预测；pave the way for 后接名词。", words: "launch costs（发射成本）、private space stations（私人空间站）。", order: "先写成本下降，再写为哪些设施铺路。" },
    { grammar: "seem to have done 表示看起来已经发生。", words: "reality（现实）、catch up with（赶上）、science fiction（科幻）。", order: "Reality seems 后接完成式不定式。" }
  ],
  "20261117": [
    {
      grammar: "用一般过去时描述飞行过程；until 引出时间状语从句，说明水平飞行持续到转为垂直姿态。",
      words: "fly horizontally（水平飞行）、turn into（转为）、a vertical position（垂直姿态）。",
      order: "先写 Starship flew horizontally，再用 until 接 it turned into a vertical position。"
    },
    {
      grammar: "主干采用一般过去时的 SVO；with + 工具说明发射塔用什么接住飞船。",
      words: "launch tower（发射塔）、catch the upper stage（接住上面级）、securely（稳稳地）、mechanical arms（机械臂）。",
      order: "先写 The launch tower caught + 宾语，再补 securely 和 with two mechanical arms。"
    },
    {
      grammar: "前半句用主系表描述性能；but 后用 fall short of 表示现实没有达到目标。",
      words: "nearly fully reusable（几乎完全可重复使用）、fall far short of（远未达到）、low-cost rapid launch（低成本快速发射）。",
      order: "先写 The Space Shuttle was...，再用 but 接 it fell far short of...。"
    },
    {
      grammar: "前句用一般现在时表示当前产量；but 后用 was designed to 表示工厂原定的设计能力。",
      words: "currently（目前）、upper stage（上面级）、every three weeks（每三周）、be designed to produce（被设计为生产）。",
      order: "先写 SpaceX目前的产量，再用 but 对比 its factory 的设计产能。"
    },
    {
      grammar: "as 引出伴随变化，主句用 will 表达未来结果；两个部分都使用 become + 形容词或名词补语。",
      words: "launches and landings（发射和着陆）、more frequent（更频繁）、eventually（最终）、become routine（成为日常）。",
      order: "As + 频率变化放前面，逗号后写 today's wonder will eventually become routine。"
    },
    {
      grammar: "can 同时支配两个动作；both...and... 连接 numb 和 help，保持结构平行。",
      words: "human adaptability（人类适应能力）、numb us to change（让我们对变化麻木）、achieve（实现）、what seems impossible（看似不可能的事）。",
      order: "Human adaptability can both + 动作一 + and + 动作二，最后用 what 从句作 achieve 的宾语。"
    }
  ],
  "20261116": [
    {
      grammar: "两个分句都描述正在发生的变化，用现在进行时；but 连接技术进步与市场不稳的转折。",
      words: "become more powerful（变得更强大）、AI boom（人工智能热潮）、start to look unstable（开始显得不稳定）。",
      order: "先写 AI models are becoming...，再用 but 接 the AI boom is starting to look...。"
    },
    {
      grammar: "主干采用一般现在时；主语是复数 stocks，谓语用 make up，表示‘构成、占比’。",
      words: "the ten stocks（十只股票）、most exposed to AI（受AI影响最大）、nearly 40%（接近40%）。",
      order: "先放 The ten stocks，后接修饰语 most exposed to AI，再写 now make up + 比例 + of整体。"
    },
    {
      grammar: "使用真实条件句：if 从句用一般现在时，主句用 may + 动词原形表达可能结果。",
      words: "too few sales（销售额太低）、disaster（灾难）、follow（随后发生）。",
      order: "If + 两家公司 + have too few sales 放前面，逗号后写 disaster may follow。"
    },
    {
      grammar: "前句用 may 表示可能；but 后用主系表和比较级，比较两类风险的发生概率。",
      words: "stock-market crash（股市崩盘）、deep financial crisis（深度金融危机）、much less likely（可能性小得多）。",
      order: "先写 An AI stock-market crash may happen，再用 but 接 a deep financial crisis is...。"
    },
    {
      grammar: "投资是‘被融资’，所以用被动语态 is financed；rather than 连接两个资金来源。",
      words: "AI investment（人工智能投资）、be financed by（由……融资）、equity（股权）、debt（债务）。",
      order: "Most AI investment + is still financed by + equity，最后用 rather than debt 作对比。"
    },
    {
      grammar: "前句用 could 表示可能，but 后用 will not；第二句省略与前面重复的 slow AI down。",
      words: "political backlash（政治反弹）、slow AI down（减缓AI）、financial crash（金融崩盘）、probably（很可能）。",
      order: "先写 A political backlash could slow AI down，再用 but 接 a financial crash probably will not。"
    }
  ],
  "20261114": [
    {
      grammar: "这是两个过去发生的动作，用一般过去时；用 while 连接两套完整句子，表示前后对比。",
      words: "prepare for succession（为接班做准备）、for years（多年）、change leaders（更换领导者）、in only four days（只用四天）。",
      order: "先写 Apple prepared...，再用 while 接 Nvidia changed...，时间放在各自动作后面。"
    },
    {
      grammar: "主语只有 Kress；must 后接三个并列的动词原形，形成“必须做 A、B 和 C”的结构。",
      words: "calm investors（安抚投资者）、support suppliers（稳住供应商）、repair the relationship（修复关系）。",
      order: "Kress must + calm...、support... and repair...；must 不需要在每个动词前重复。"
    },
    {
      grammar: "前半句用主系表说明公司实力；but 后用 prove that 接宾语从句，说明必须证明的内容。",
      words: "a powerful company（实力强大的公司）、prove that（证明）、rapid growth（高速增长）、continue（继续）。",
      order: "先写 Nvidia is...，but 转折后写 Kress must prove that + 完整小句。"
    },
    {
      grammar: "前句说明过去的事实，用一般过去时；so 引出现在必须采取的行动，使用 must + 动词原形。",
      words: "deals（交易）、rest on（依赖）、personal promise（个人承诺）、rebuild trust（重建信任）。",
      order: "Many deals rested on...，再用 so 接 Kress must rebuild...，按“原因 → 结果”排列。"
    },
    {
      grammar: "主干是 needs to work；rather than 连接两个平行的介词部分 with... 和 against...。",
      words: "work with policymakers（与政策制定者合作）、rather than（而不是）、against them（与他们对抗）。",
      order: "Nvidia now needs to work with...，随后直接接 rather than against them，避免重复 work。"
    },
    {
      grammar: "主句用现在进行时表示正在寻找；because 引出一般现在时的原因从句。",
      words: "the board（董事会）、look for（寻找）、permanent successor（正式继任者）、technical background（技术背景）。",
      order: "先写 The board is looking for...，再用 because 接 Kress lacks...。"
    }
  ],
  "20261113": [
    {
      grammar: "主句用一般过去时 said；that 引出说话内容，who 再引出定语从句修饰 executive。",
      words: "former employees（前员工）、have a relationship with（与……保持关系）、report directly to（直接向……汇报）。",
      order: "Five former employees said that + 完整内容；在 executive 后接 who reported directly to him。"
    },
    {
      grammar: "这是一般事实，用一般现在时；单数主语 A relationship 对应第三人称单数 creates。",
      words: "relationship with a customer（与客户的关系）、create（造成）、obvious conflict of interest（明显的利益冲突）。",
      order: "先放主语 A relationship with a customer，再接 creates + 宾语。"
    },
    {
      grammar: "because 引出原因从句；主句强调“必须受到惩罚”，用 must be + 过去分词构成被动语态。",
      words: "precisely because（正因为）、important（重要）、serious misconduct（严重不当行为）、punish（惩罚）。",
      order: "Precisely because + 原因小句放在前面，逗号后写 serious misconduct must be punished。"
    },
    {
      grammar: "使用 if 条件句：if 从句用一般现在时，主句用 should + 动词原形表达建议。",
      words: "be unwilling to（不愿意）、resign（辞职）、board（董事会）、sack（解雇）。",
      order: "If Huang is unwilling to resign 放在前面，逗号后接 Nvidia's board should sack him。"
    },
    {
      grammar: "主句用一般过去时 failed；fail to do 后接不定式，说明“未能做成什么”。",
      words: "Commerce Department（商务部）、fail to（未能）、stem the flow of（遏制……流动）、chips to China（流向中国的芯片）。",
      order: "The US Commerce Department failed to + 动作；把 the best chips 放在 of 后，方向 to China 放末尾。"
    },
    {
      grammar: "一个主语带两个并列谓语；用现在完成时 has damaged，并让 undermined 共用 has。",
      words: "culture of impunity（不受惩罚的文化）、damage（损害）、undermine（削弱）、national security（国家安全）。",
      order: "This culture of impunity has damaged... and undermined...，两个动作由 and 并列。"
    }
  ]
};

const november12Exercises = [
  {
    chinese: "全球最大的15个经济体，生育率都低于人口更替水平。",
    answer: "The world's 15 largest economies all have birth rates below the replacement level.",
    core: "be below",
    meaning: "低于……",
    vocabulary: [
      { word: "economy", ipa: "/ɪˈkɑːnəmi/", meaning: "经济体" },
      { word: "birth rate", ipa: "/ˈbɜːrθ reɪt/", meaning: "生育率" },
      { word: "replacement level", ipa: "/rɪˈpleɪsmənt ˈlevəl/", meaning: "人口更替水平" }
    ],
    keywords: "全球最大的15个经济体 the world's 15 largest economies · 都 all · 生育率 birth rates · 低于 be below · 人口更替水平 the replacement level",
    frame: "The world's ... all have ... below ...",
    note: "below 是介词，表示‘低于’；economy 的复数形式是 economies。",
    source: "The top 15 countries by GDP are now all below the replacement rate."
  },
  {
    chinese: "更少的年轻人必须支撑经济增长、养老金和公共服务。",
    answer: "Fewer young people must support economic growth, pensions and public services.",
    core: "support ... and ...",
    meaning: "支撑……和……",
    vocabulary: [
      { word: "economic growth", ipa: "/ˌiːkəˈnɑːmɪk ɡroʊθ/", meaning: "经济增长" },
      { word: "pension", ipa: "/ˈpenʃən/", meaning: "养老金" },
      { word: "public service", ipa: "/ˌpʌblɪk ˈsɜːrvɪs/", meaning: "公共服务" }
    ],
    keywords: "更少的年轻人 fewer young people · 必须 must · 支撑 support · 经济增长 economic growth · 养老金 pensions · 公共服务 public services",
    frame: "Fewer young people must support ...",
    note: "fewer 修饰可数名词复数；must 后接动词原形 support。",
    source: "A dwindling band of young will have to support economic growth, pensions and public services."
  },
  {
    chinese: "更小的家庭意味着更少的亲属和更多的孤独。",
    answer: "Smaller families mean fewer relatives and more loneliness.",
    core: "mean fewer ... and more ...",
    meaning: "意味着更少的……和更多的……",
    vocabulary: [
      { word: "relative", ipa: "/ˈrelətɪv/", meaning: "亲属" },
      { word: "loneliness", ipa: "/ˈloʊnlinəs/", meaning: "孤独" },
      { word: "smaller", ipa: "/ˈsmɔːlər/", meaning: "更小的" }
    ],
    keywords: "更小的家庭 smaller families · 意味着 mean · 更少的亲属 fewer relatives · 更多的孤独 more loneliness",
    frame: "Smaller families mean fewer ... and more ...",
    note: "fewer 修饰可数名词 relatives；more 修饰不可数名词 loneliness。",
    source: "Family trees are being pruned ... This 'kin crash' ... is likely to aggravate the 'loneliness epidemic'."
  },
  {
    chinese: "住房成本很重要，但时间的机会成本可能是更大的因素。",
    answer: "Housing costs matter, but the opportunity cost of time may be a bigger factor.",
    core: "may be a bigger factor",
    meaning: "可能是一个更大的因素",
    vocabulary: [
      { word: "housing cost", ipa: "/ˈhaʊzɪŋ kɔːst/", meaning: "住房成本" },
      { word: "opportunity cost", ipa: "/ˌɑːpərˈtuːnəti kɔːst/", meaning: "机会成本" },
      { word: "factor", ipa: "/ˈfæktər/", meaning: "因素" }
    ],
    keywords: "住房成本 housing costs · 很重要 matter · 但是 but · 时间的机会成本 the opportunity cost of time · 可能是更大的因素 may be a bigger factor",
    frame: "... matter, but ... may be a bigger factor.",
    note: "matter 在这里作动词，表示‘很重要’；may 后接动词原形 be。",
    source: "The biggest opportunity cost may not be financial, however. It may be time."
  },
  {
    chinese: "社交媒体和电视会让无孩生活显得更有吸引力。",
    answer: "Social media and television can make a child-free life look more attractive.",
    core: "make ... look ...",
    meaning: "让……显得……",
    vocabulary: [
      { word: "child-free", ipa: "/ˌtʃaɪld ˈfriː/", meaning: "无孩的；选择不生育的" },
      { word: "attractive", ipa: "/əˈtræktɪv/", meaning: "有吸引力的" },
      { word: "social media", ipa: "/ˌsoʊʃəl ˈmiːdiə/", meaning: "社交媒体" }
    ],
    keywords: "社交媒体 social media · 电视 television · 会 can · 让……显得 make ... look ... · 无孩生活 a child-free life · 更有吸引力 more attractive",
    frame: "Social media and television can make ... look ...",
    note: "make + 宾语 + 动词原形，表示‘让……做/显得……’；look 后接形容词 attractive。",
    source: "This creates a feedback loop in which life looks glorious without children."
  },
  {
    chinese: "生孩子是个人选择，但它会给整个社会带来影响。",
    answer: "Having children is a personal choice, but it has consequences for the whole society.",
    core: "have consequences for",
    meaning: "对……产生影响",
    vocabulary: [
      { word: "personal", ipa: "/ˈpɜːrsənəl/", meaning: "个人的" },
      { word: "consequence", ipa: "/ˈkɑːnsɪkwens/", meaning: "后果；影响" },
      { word: "society", ipa: "/səˈsaɪəti/", meaning: "社会" }
    ],
    keywords: "生孩子 having children · 个人选择 a personal choice · 但是 but · 带来影响 have consequences for · 整个社会 the whole society",
    frame: "Having children is ..., but it has consequences for ...",
    note: "动名词短语 Having children 作主语时按单数处理，所以使用 is；have consequences for 表示‘对……产生影响’。",
    source: "Having children is a personal choice but with public consequences."
  }
];

const november11Exercises = [
  {
    chinese: "黄仁勋的丑闻原本可能引发要求他辞职和深入调查的呼声。",
    answer: "Huang's scandal could have led to calls for his resignation and a deeper investigation.",
    core: "lead to calls for",
    meaning: "引发对……的呼声",
    vocabulary: [
      { word: "scandal", ipa: "/ˈskændəl/", meaning: "丑闻" },
      { word: "resignation", ipa: "/ˌrezɪɡˈneɪʃən/", meaning: "辞职" },
      { word: "investigation", ipa: "/ɪnˌvestɪˈɡeɪʃən/", meaning: "调查" }
    ],
    keywords: "黄仁勋的丑闻 Huang's scandal · 可能 could have · 引发 lead to · 辞职的呼声 calls for his resignation · 深入调查 a deeper investigation",
    frame: "Huang's scandal could have led to calls for ...",
    note: "could have led to 表示‘原本可能导致’；lead to 后接名词。",
    source: "You could suppose that such reckless behavior ... might lead to widespread calls for immediate resignation and for deep investigation."
  },
  {
    chinese: "英伟达支撑着美国大型科技公司生态的很大一部分。",
    answer: "Nvidia supports a large part of America's big-tech ecosystem.",
    core: "a large part of",
    meaning: "……的很大一部分",
    vocabulary: [
      { word: "support", ipa: "/səˈpɔːrt/", meaning: "支撑；支持" },
      { word: "ecosystem", ipa: "/ˈiːkoʊˌsɪstəm/", meaning: "生态体系" },
      { word: "big-tech", ipa: "/ˌbɪɡ ˈtek/", meaning: "大型科技企业的" }
    ],
    keywords: "英伟达 Nvidia · 支撑 supports · 很大一部分 a large part of · 大型科技公司生态 big-tech ecosystem",
    frame: "Nvidia supports a large part of ...",
    note: "Nvidia 是单数主语，因此 support 变为 supports；part of 后接整体。",
    source: "Nvidia helps support big chunks of the Magnificent Seven ecosystem."
  },
  {
    chinese: "黄仁勋已经变得大到不能倒，这或许就是许多人保护他的原因。",
    answer: "Huang has become too big to fail, which may be why many people protect him.",
    core: "too ... to ...",
    meaning: "太……而不能……",
    vocabulary: [
      { word: "fail", ipa: "/feɪl/", meaning: "失败；倒下" },
      { word: "protect", ipa: "/prəˈtekt/", meaning: "保护" },
      { word: "become", ipa: "/bɪˈkʌm/", meaning: "变得" }
    ],
    keywords: "黄仁勋 Huang · 已经变得 has become · 大到不能倒 too big to fail · 这或许就是 which may be why · 保护他 protect him",
    frame: "Huang has become too ... to ..., which may be why ...",
    note: "too + 形容词 + to do 表示‘太……而不能……’；which 指代前面整件事。",
    source: "Huang is too big to fail. Which may be why so many people seem motivated to downplay or protect him right now."
  },
  {
    chinese: "国会议员必须决定是听从市场，还是推动更多调查。",
    answer: "Lawmakers must decide whether to follow the market or push for more investigation.",
    core: "decide whether to ... or ...",
    meaning: "决定是……还是……",
    vocabulary: [
      { word: "lawmakers", ipa: "/ˈlɔːˌmeɪkərz/", meaning: "立法者；国会议员" },
      { word: "market", ipa: "/ˈmɑːrkɪt/", meaning: "市场" },
      { word: "push", ipa: "/pʊʃ/", meaning: "推动；促使" }
    ],
    keywords: "国会议员 lawmakers · 必须决定 must decide · 是……还是…… whether ... or ... · 听从市场 follow the market · 推动调查 push for investigation",
    frame: "Lawmakers must decide whether to ... or ...",
    note: "whether to A or B 连接两个选择；must 后用动词原形 decide。",
    source: "Lawmakers will have to choose whether to take their cues from the markets or push for more investigation."
  },
  {
    chinese: "硅谷和华盛顿保护黄仁勋，部分原因是这能让体系继续运转。",
    answer: "Silicon Valley and Washington protect Huang partly because this keeps the system moving.",
    core: "keep ... moving",
    meaning: "让……继续运转",
    vocabulary: [
      { word: "partly", ipa: "/ˈpɑːrtli/", meaning: "部分地" },
      { word: "system", ipa: "/ˈsɪstəm/", meaning: "体系；系统" },
      { word: "moving", ipa: "/ˈmuːvɪŋ/", meaning: "运转着的" }
    ],
    keywords: "硅谷 Silicon Valley · 华盛顿 Washington · 保护 protect · 部分因为 partly because · 让体系运转 keep the system moving",
    frame: "... protect Huang partly because this keeps ...",
    note: "keep + 宾语 + doing 表示‘让……保持某种状态’；this 指代保护黄仁勋这件事。",
    source: "Washington and Silicon Valley are motivated to circle the wagons around Huang, in part because doing so keeps the system moving and the money flowing."
  },
  {
    chinese: "人工智能热潮把国家的命运与一场复杂的技术豪赌绑在了一起。",
    answer: "The AI boom has tied countries' fortunes to one complex technological bet.",
    core: "tie ... to ...",
    meaning: "把……与……绑在一起",
    vocabulary: [
      { word: "fortunes", ipa: "/ˈfɔːrtʃənz/", meaning: "命运；前途" },
      { word: "complex", ipa: "/kəmˈpleks/", meaning: "复杂的" },
      { word: "technological", ipa: "/ˌteknəˈlɑːdʒɪkəl/", meaning: "技术的" }
    ],
    keywords: "人工智能热潮 the AI boom · 把……绑在…… tie ... to ... · 国家的命运 countries' fortunes · 复杂的技术豪赌 a complex technological bet",
    frame: "The AI boom has tied ... to ...",
    note: "tie A to B 表示‘把A与B绑定’；has tied 是现在完成时。",
    source: "The fortunes of countries and many of its most powerful citizens are all tied up in one progressively intricate technological and financial bet."
  }
];

const november10Exercises = [
  {
    chinese: "黄仁勋承认自己有婚外情，并向妻子和孩子道歉。",
    answer: "Jensen Huang admitted that he had an affair and apologised to his wife and children.",
    core: "admit that",
    meaning: "承认……",
    vocabulary: [
      { word: "admit", ipa: "/ədˈmɪt/", meaning: "承认" },
      { word: "affair", ipa: "/əˈfer/", meaning: "婚外情" },
      { word: "apologise", ipa: "/əˈpɑːlədʒaɪz/", meaning: "道歉" }
    ],
    keywords: "黄仁勋 Jensen Huang · 承认 admitted that · 婚外情 have an affair · 道歉 apologised · 妻子和孩子 wife and children",
    frame: "Jensen Huang admitted that ... and apologised to ...",
    note: "admitted 和 apologised 都是一般过去时；apologise to someone 表示‘向某人道歉’。",
    source: "Huang admitted on Sunday that he'd had an affair ... 'My actions hurt her and our children.'"
  },
  {
    chinese: "英伟达董事会成立了一个独立委员会调查此事。",
    answer: "Nvidia's board formed an independent committee to investigate the case.",
    core: "form a committee to",
    meaning: "成立委员会来……",
    vocabulary: [
      { word: "board", ipa: "/bɔːrd/", meaning: "董事会" },
      { word: "independent", ipa: "/ˌɪndɪˈpendənt/", meaning: "独立的" },
      { word: "investigate", ipa: "/ɪnˈvestɪɡeɪt/", meaning: "调查" }
    ],
    keywords: "英伟达董事会 Nvidia's board · 成立 formed · 独立委员会 an independent committee · 调查 investigate · 此事 the case",
    frame: "Nvidia's board formed ... to ...",
    note: "to investigate 是目的状语，说明成立委员会的目的；formed 是一般过去时。",
    source: "The Nvidia board is assembling a committee of independent directors, who will work with outside counsel."
  },
  {
    chinese: "黄仁勋把一家显卡制造商发展成了全球重要的科技公司。",
    answer: "Huang turned a graphics-card maker into an important global technology company.",
    core: "turn ... into ...",
    meaning: "把……变成……",
    vocabulary: [
      { word: "graphics card", ipa: "/ˈɡræfɪks kɑːrd/", meaning: "显卡" },
      { word: "maker", ipa: "/ˈmeɪkər/", meaning: "制造商" },
      { word: "global", ipa: "/ˈɡloʊbəl/", meaning: "全球的" }
    ],
    keywords: "黄仁勋 Huang · 显卡制造商 graphics-card maker · 发展成 turned ... into · 全球科技公司 global technology company",
    frame: "Huang turned ... into ...",
    note: "turn A into B 表示‘把A变成B’；turned 是一般过去时。",
    source: "Nvidia's co-founder ... built the maker of graphics cards into arguably the world's most important technology company."
  },
  {
    chinese: "英伟达没有明确的接班人，而且公司非常依赖黄仁勋。",
    answer: "Nvidia has no clear successor and the company depends heavily on Huang.",
    core: "depend heavily on",
    meaning: "非常依赖……",
    vocabulary: [
      { word: "successor", ipa: "/səkˈsesər/", meaning: "继任者；接班人" },
      { word: "depend", ipa: "/dɪˈpend/", meaning: "依赖" },
      { word: "heavily", ipa: "/ˈhevɪli/", meaning: "在很大程度上" }
    ],
    keywords: "英伟达 Nvidia · 没有明确的接班人 has no clear successor · 公司 the company · 非常依赖 depends heavily on · 黄仁勋 Huang",
    frame: "Nvidia has no ..., and the company depends ...",
    note: "company 是第三人称单数，所以 depend 变为 depends；depend on 是固定搭配。",
    source: "The company has no public succession plan, and there is no obvious heir apparent for Huang."
  },
  {
    chinese: "这场风波凸显了英伟达面临的关键人物风险。",
    answer: "The scandal highlighted the key-person risk facing Nvidia.",
    core: "highlight the risk",
    meaning: "凸显风险",
    vocabulary: [
      { word: "scandal", ipa: "/ˈskændəl/", meaning: "丑闻；风波" },
      { word: "highlight", ipa: "/ˈhaɪlaɪt/", meaning: "凸显；强调" },
      { word: "risk", ipa: "/rɪsk/", meaning: "风险" }
    ],
    keywords: "这场风波 the scandal · 凸显 highlighted · 关键人物风险 key-person risk · 英伟达 Nvidia",
    frame: "The scandal highlighted ... facing ...",
    note: "facing Nvidia 是现在分词短语，放在 risk 后面，表示‘英伟达面临的’。",
    source: "The latest revelations highlight the considerable key man risk that Nvidia faces."
  },
  {
    chinese: "英伟达既面临对华销售限制，也面临人工智能投资放缓的担忧。",
    answer: "Nvidia faces both limits on sales to China and concerns about slower AI investment.",
    core: "both ... and ...",
    meaning: "既……又……",
    vocabulary: [
      { word: "limit", ipa: "/ˈlɪmɪt/", meaning: "限制" },
      { word: "concern", ipa: "/kənˈsɜːrn/", meaning: "担忧" },
      { word: "investment", ipa: "/ɪnˈvestmənt/", meaning: "投资" }
    ],
    keywords: "英伟达 Nvidia · 面临 faces · 既……又…… both ... and ... · 对华销售限制 limits on sales to China · 投资放缓 slower investment",
    frame: "Nvidia faces both ... and ...",
    note: "both A and B 连接两个并列宾语；faces 因主语 Nvidia 为单数而加 -s。",
    source: "The impasse continues to curb the chipmaker's sales ... weighed down by concern about the sustainability of AI infrastructure build-out."
  }
];

const november9Exercises = [
  {
    chinese: "中期选举失败后，特朗普用斯蒂芬·米勒取代了苏西·怀尔斯。",
    answer: "After the midterm defeat, Trump replaced Susie Wiles with Stephen Miller.",
    core: "replace ... with ...",
    meaning: "用……取代……",
    vocabulary: [
      { word: "midterm", ipa: "/ˈmɪdtɜːrm/", meaning: "中期选举的" },
      { word: "defeat", ipa: "/dɪˈfiːt/", meaning: "失败；败选" },
      { word: "replace", ipa: "/rɪˈpleɪs/", meaning: "取代；替换" }
    ],
    keywords: "中期选举失败 the midterm defeat · 特朗普 Trump · 用……取代…… replaced ... with ... · 苏西·怀尔斯 Susie Wiles · 斯蒂芬·米勒 Stephen Miller",
    frame: "After ..., Trump replaced ... with ...",
    note: "replace A with B 表示‘用B取代A’；replaced 是一般过去时。",
    source: "The president responded by replacing his chief of staff, Susie Wiles, with Stephen Miller."
  },
  {
    chinese: "米勒名义上是副幕僚长，但他早已是政府中最有权势的人物之一。",
    answer: "Miller was officially the deputy chief of staff, but he was already one of the administration's most powerful figures.",
    core: "one of the most ...",
    meaning: "最……的……之一",
    vocabulary: [
      { word: "officially", ipa: "/əˈfɪʃəli/", meaning: "正式地；名义上" },
      { word: "deputy", ipa: "/ˈdepjuti/", meaning: "副手；副职" },
      { word: "administration", ipa: "/ədˌmɪnɪˈstreɪʃən/", meaning: "政府；行政当局" }
    ],
    keywords: "名义上 officially · 副幕僚长 deputy chief of staff · 早已 already · 最有权势的人物之一 one of the most powerful figures",
    frame: "Miller was ..., but he was already one of ...",
    note: "one of 后接复数名词 figures；but 连接名义职位与实际权力的反差。",
    source: "In reality, Miller was already the administration's most powerful figure, arguably including Trump himself."
  },
  {
    chinese: "怀尔斯执行特朗普的意愿，而米勒帮助塑造这些意愿。",
    answer: "Wiles carried out Trump's wishes, while Miller helped shape them.",
    core: "carry out",
    meaning: "执行；落实",
    vocabulary: [
      { word: "carry out", ipa: "/ˌkæri ˈaʊt/", meaning: "执行；实施" },
      { word: "wish", ipa: "/wɪʃ/", meaning: "意愿；愿望" },
      { word: "shape", ipa: "/ʃeɪp/", meaning: "塑造；影响" }
    ],
    keywords: "怀尔斯 Wiles · 执行 carried out · 特朗普的意愿 Trump's wishes · 而 while · 米勒 Miller · 塑造 shape",
    frame: "Wiles carried out ..., while Miller ...",
    note: "while 在这里表示对比，相当于‘而’；helped 后可直接接动词原形 shape。",
    source: "Wiles ... facilitated Trump's impulses without questioning them. Miller, however, has driven and shaped those impulses."
  },
  {
    chinese: "米勒利用行政权力绕过国会，并推动大规模驱逐行动。",
    answer: "Miller used executive power to bypass Congress and push mass deportation.",
    core: "use ... to do",
    meaning: "利用……做……",
    vocabulary: [
      { word: "executive", ipa: "/ɪɡˈzekjətɪv/", meaning: "行政的" },
      { word: "bypass", ipa: "/ˈbaɪpæs/", meaning: "绕过；避开" },
      { word: "deportation", ipa: "/ˌdiːpɔːrˈteɪʃən/", meaning: "驱逐出境" }
    ],
    keywords: "米勒 Miller · 利用行政权力 used executive power · 绕过国会 bypass Congress · 推动 push · 大规模驱逐 mass deportation",
    frame: "Miller used ... to ... and ...",
    note: "to bypass 表示目的；bypass 和 push 由 and 连接，共用前面的 to。",
    source: "He has ... employed executive actions to circumvent Congress ... He has directed the administration's frantic campaign of mass deportation."
  },
  {
    chinese: "怀尔斯在接受乳腺癌治疗期间，仍继续从事繁重的工作。",
    answer: "Wiles continued her demanding work while receiving treatment for breast cancer.",
    core: "while doing",
    meaning: "在做……期间",
    vocabulary: [
      { word: "demanding", ipa: "/dɪˈmændɪŋ/", meaning: "要求高的；费力的" },
      { word: "treatment", ipa: "/ˈtriːtmənt/", meaning: "治疗" },
      { word: "breast cancer", ipa: "/ˈbrest ˌkænsər/", meaning: "乳腺癌" }
    ],
    keywords: "怀尔斯 Wiles · 继续 continued · 繁重的工作 demanding work · 在……期间 while · 接受治疗 receiving treatment · 乳腺癌 breast cancer",
    frame: "Wiles continued ... while receiving ...",
    note: "while receiving 是省略结构，完整形式是 while she was receiving。",
    source: "She was diagnosed with breast cancer, forcing her to spend much of the campaign season juggling one of the most demanding jobs in government with regular chemotherapy appointments."
  },
  {
    chinese: "作者认为，特朗普宁愿行动过火，也不愿承认失败。",
    answer: "The writer believes Trump would rather go too far than admit failure.",
    core: "would rather ... than ...",
    meaning: "宁愿……也不愿……",
    vocabulary: [
      { word: "writer", ipa: "/ˈraɪtər/", meaning: "作者" },
      { word: "admit", ipa: "/ədˈmɪt/", meaning: "承认" },
      { word: "failure", ipa: "/ˈfeɪljər/", meaning: "失败" }
    ],
    keywords: "作者 the writer · 认为 believes · 特朗普 Trump · 宁愿 would rather · 行动过火 go too far · 承认失败 admit failure",
    frame: "The writer believes Trump would rather ... than ...",
    note: "would rather A than B 表示‘宁愿A也不愿B’，A和B都用动词原形。",
    source: "But Trump cannot admit he has failed, or bring himself to show any weakness. Better to go too far than not far enough."
  }
];

const november7Exercises = [
  {
    chinese: "万斯希望成为特朗普的接班人，但也想与政府的失败拉开距离。",
    answer: "Vance hopes to become Trump's successor, but he also wants to distance himself from the government's failures.",
    core: "distance oneself from",
    meaning: "与……拉开距离",
    vocabulary: [
      { word: "successor", ipa: "/səkˈsesər/", meaning: "继任者；接班人" },
      { word: "distance", ipa: "/ˈdɪstəns/", meaning: "使疏远；使拉开距离" },
      { word: "failure", ipa: "/ˈfeɪljər/", meaning: "失败；失败的事" }
    ],
    keywords: "万斯 Vance · 希望 hopes · 接班人 successor · 与……拉开距离 distance himself from · 政府的失败 the government's failures",
    frame: "Vance hopes to ..., but he also wants to ...",
    note: "hopes 和 wants 的主语都是第三人称单数 Vance，因此动词加 -s；but 连接相反的两个目标。",
    source: "Vance wants to be that Republican, but without forfeiting Trump's support. How does he manage to do both?"
  },
  {
    chinese: "万斯把共和党的败选主要归咎于伊朗战争。",
    answer: "Vance blamed the Republican defeat mainly on the Iran war.",
    core: "blame ... on ...",
    meaning: "把……归咎于……",
    vocabulary: [
      { word: "blame", ipa: "/bleɪm/", meaning: "责怪；归咎" },
      { word: "defeat", ipa: "/dɪˈfiːt/", meaning: "失败；败选" },
      { word: "mainly", ipa: "/ˈmeɪnli/", meaning: "主要地" }
    ],
    keywords: "万斯 Vance · 共和党的败选 the Republican defeat · 主要 mainly · 归咎于 blamed ... on · 伊朗战争 the Iran war",
    frame: "Vance blamed ... mainly on ...",
    note: "blamed 是 blame 的一般过去时；mainly 放在 on 前，强调这是他给出的首要原因。",
    source: "He reduced the disaster to a single cause, writing: 'The reason we lost is the war.'"
  },
  {
    chinese: "这种解释让他可以批评战争，而不必直接攻击特朗普。",
    answer: "This explanation allows him to criticize the war without directly attacking Trump.",
    core: "allow someone to do",
    meaning: "让某人可以做某事",
    vocabulary: [
      { word: "explanation", ipa: "/ˌekspləˈneɪʃən/", meaning: "解释；说法" },
      { word: "criticize", ipa: "/ˈkrɪtɪsaɪz/", meaning: "批评" },
      { word: "directly", ipa: "/dəˈrektli/", meaning: "直接地" }
    ],
    keywords: "这种解释 this explanation · 让他 allows him · 批评战争 criticize the war · 不必 without · 直接攻击 directly attacking",
    frame: "This explanation allows him to ... without ...",
    note: "without 是介词，后面的 attack 要变为 attacking；him 后则用 to criticize。",
    source: "Trump likely agrees with this critique ... Donald Trump Jr. quickly shared Vance's post."
  },
  {
    chinese: "这套说法还让他的外交政策对手鲁比奥看起来应对败选负责。",
    answer: "The argument also makes his foreign-policy rival, Marco Rubio, look responsible for the defeat.",
    core: "make someone look",
    meaning: "让某人显得……",
    vocabulary: [
      { word: "argument", ipa: "/ˈɑːrɡjəmənt/", meaning: "论点；说法" },
      { word: "foreign-policy", ipa: "/ˈfɔːrən ˈpɑːləsi/", meaning: "外交政策的" },
      { word: "rival", ipa: "/ˈraɪvəl/", meaning: "竞争对手" },
      { word: "responsible", ipa: "/rɪˈspɑːnsəbəl/", meaning: "应负责的" }
    ],
    keywords: "这套说法 the argument · 外交政策对手 foreign-policy rival · 鲁比奥 Marco Rubio · 看起来应负责 look responsible · 败选 the defeat",
    frame: "The argument also makes ... look ...",
    note: "make 后用“宾语 + 动词原形”，所以是 makes Rubio look，不是 looks。",
    source: "Blaming the hawks for snookering Trump into a mistake implicates the Rubio wing of the party for the midterm debacle."
  },
  {
    chinese: "万斯回避了其他问题，因为他曾支持特朗普的许多政策。",
    answer: "Vance ignored other problems because he had supported many of Trump's policies.",
    core: "ignore other problems",
    meaning: "回避其他问题",
    vocabulary: [
      { word: "ignore", ipa: "/ɪɡˈnɔːr/", meaning: "忽视；回避" },
      { word: "support", ipa: "/səˈpɔːrt/", meaning: "支持" },
      { word: "policy", ipa: "/ˈpɑːləsi/", meaning: "政策" }
    ],
    keywords: "万斯 Vance · 回避了 ignored · 其他问题 other problems · 因为 because · 曾支持 had supported · 许多政策 many policies",
    frame: "Vance ignored ... because he had supported ...",
    note: "had supported 是过去完成时，表示“支持这些政策”发生在“回避问题”之前。",
    source: "Vance either justified or enthusiastically supported all of these errors."
  },
  {
    chinese: "作者认为，万斯正在利用这场战争保住自己在MAGA阵营中的地位，并为2028年做准备。",
    answer: "The writer believes Vance is using the war to protect his place in MAGA and prepare for 2028.",
    core: "use ... to do",
    meaning: "利用……做……",
    vocabulary: [
      { word: "believe", ipa: "/bɪˈliːv/", meaning: "认为；相信" },
      { word: "protect", ipa: "/prəˈtekt/", meaning: "保护；保住" },
      { word: "prepare", ipa: "/prɪˈper/", meaning: "准备" }
    ],
    keywords: "作者 the writer · 认为 believes · 利用战争 use the war · 保住自己的地位 protect his place · 为2028年做准备 prepare for 2028",
    frame: "The writer believes Vance is using ... to ... and ...",
    note: "is using 是现在进行时，表示作者认为这一策略正在进行；protect 和 prepare 共用前面的 to。",
    source: "This would seem to offer Vance the shortest and straightest path to holding together the MAGA coalition and his place within it."
  }
];

const november6Exercises = [
  {
    chinese: "民主党在中期选举中大胜，但金融市场的反应很平静。",
    answer: "The Democrats won a big victory in the midterm elections, but financial markets reacted calmly.",
    core: "react calmly",
    meaning: "反应平静",
    vocabulary: [
      { word: "midterm", ipa: "/ˈmɪdtɜːrm/", meaning: "中期的" },
      { word: "financial markets", ipa: "/faɪˌnænʃəl ˈmɑːrkɪts/", meaning: "金融市场" },
      { word: "calmly", ipa: "/ˈkɑːmli/", meaning: "平静地" }
    ],
    keywords: "民主党 the Democrats · 大胜 win a big victory · 中期选举 midterm elections · 金融市场 financial markets · 平静地 calmly",
    frame: "The Democrats won ..., but financial markets ...",
    note: "won 和 reacted 都是一般过去时；but 连接两个意思相反的分句。",
    source: "In American politics, a blue tsunami is causing an earthquake. In financial markets, the response ... was, for the most part, a shrug."
  },
  {
    chinese: "清晰的选举结果降低了长期争议和宪政危机的风险。",
    answer: "The clear election result reduced the risk of a long dispute and a constitutional crisis.",
    core: "reduce the risk of",
    meaning: "降低……的风险",
    vocabulary: [
      { word: "dispute", ipa: "/dɪˈspjuːt/", meaning: "争议；争端" },
      { word: "constitutional", ipa: "/ˌkɑːnstəˈtuːʃənəl/", meaning: "宪法的" },
      { word: "crisis", ipa: "/ˈkraɪsɪs/", meaning: "危机" }
    ],
    keywords: "清晰的结果 the clear result · 降低 reduced · 风险 the risk · 争议 dispute · 宪政危机 constitutional crisis",
    frame: "The clear election result reduced ...",
    note: "reduced 是 reduce 的过去式；a long dispute 和 a constitutional crisis 由 and 连接。",
    source: "The Democratic wave precluded the nightmare scenario of an endlessly contested election or even a constitutional crisis."
  },
  {
    chinese: "分裂执政会让总统更难提高关税或发动战争。",
    answer: "Divided government will make it harder for the president to raise tariffs or wage wars.",
    core: "make it harder for ... to ...",
    meaning: "让……更难做……",
    vocabulary: [
      { word: "divided government", ipa: "/dɪˌvaɪdɪd ˈɡʌvərnmənt/", meaning: "分裂执政" },
      { word: "tariffs", ipa: "/ˈterɪfs/", meaning: "关税" },
      { word: "wage", ipa: "/weɪdʒ/", meaning: "发动；进行" }
    ],
    keywords: "分裂执政 divided government · 总统 the president · 提高关税 raise tariffs · 发动战争 wage wars",
    frame: "Divided government will make it harder for ...",
    note: "will 后接动词原形 make；raise 和 wage 由 or 连接，共用前面的 to。",
    source: "Oversight from a reinvigorated Congress will probably make it a bit harder for the president to raise tariffs, wage wars and gut the public sector."
  },
  {
    chinese: "民主党可能会更仔细地审查特斯拉和SpaceX的政府合同。",
    answer: "The Democrats may examine government contracts with Tesla and SpaceX more carefully.",
    core: "examine ... more carefully",
    meaning: "更仔细地审查……",
    vocabulary: [
      { word: "examine", ipa: "/ɪɡˈzæmɪn/", meaning: "审查；检查" },
      { word: "government contracts", ipa: "/ˈɡʌvərnmənt ˈkɑːntrækts/", meaning: "政府合同" },
      { word: "carefully", ipa: "/ˈkerfəli/", meaning: "仔细地" }
    ],
    keywords: "民主党 the Democrats · 可能 may · 审查 examine · 政府合同 government contracts · 特斯拉和SpaceX Tesla and SpaceX",
    frame: "The Democrats may examine ...",
    note: "may 是情态动词，后面接动词原形 examine；contracts 用复数，表示不止一份政府合同。",
    source: "Democrats will return the favour by poring over the government's contracts with his carmaker, Tesla, and rocketry firm, SpaceX."
  },
  {
    chinese: "对数据中心的反对使CoreWeave、美光和英伟达的股价下跌。",
    answer: "Opposition to data centres pushed down the share prices of CoreWeave, Micron and Nvidia.",
    core: "push down share prices",
    meaning: "压低股价",
    vocabulary: [
      { word: "opposition", ipa: "/ˌɑːpəˈzɪʃən/", meaning: "反对" },
      { word: "data centres", ipa: "/ˈdeɪtə ˌsentərz/", meaning: "数据中心" },
      { word: "share prices", ipa: "/ˈʃer ˌpraɪsɪz/", meaning: "股价" }
    ],
    keywords: "反对 opposition · 数据中心 data centres · 压低 pushed down · 股价 share prices · 美光 Micron · 英伟达 Nvidia",
    frame: "Opposition to data centres pushed down ...",
    note: "主语 Opposition 是不可数名词；pushed 是一般过去时，of 后列出三家公司。",
    source: "CoreWeave ... slumped by 10%. Micron ... lost 7% of its value. Nvidia ... slipped by 3%."
  },
  {
    chinese: "医疗保健、清洁能源和大型云服务公司可能从这次选举中受益。",
    answer: "Health care, clean energy and big cloud companies may benefit from the election.",
    core: "benefit from",
    meaning: "从……中受益",
    vocabulary: [
      { word: "health care", ipa: "/ˈhelθ ker/", meaning: "医疗保健" },
      { word: "clean energy", ipa: "/ˌkliːn ˈenərdʒi/", meaning: "清洁能源" },
      { word: "benefit", ipa: "/ˈbenəfɪt/", meaning: "受益" }
    ],
    keywords: "医疗保健 health care · 清洁能源 clean energy · 大型云服务公司 big cloud companies · 可能 may · 受益 benefit",
    frame: "Health care, clean energy and ... may ...",
    note: "三个并列主语由逗号和 and 连接；may 后接动词原形 benefit。",
    source: "Conversely, the blue wave has lifted industries ... (health care and clean energy) and large spenders on data centres."
  }
];

const november5Exercises = [
  {
    chinese: "民主党赢得了众议院，也控制了参议院。",
    answer: "The Democrats won the House and also took control of the Senate.",
    core: "take control of",
    meaning: "取得……的控制权",
    vocabulary: [
      { word: "Democrats", ipa: "/ˈdeməkræts/", meaning: "民主党人" },
      { word: "Senate", ipa: "/ˈsenət/", meaning: "参议院" },
      { word: "control", ipa: "/kənˈtroʊl/", meaning: "控制" }
    ],
    keywords: "民主党 the Democrats · 赢得 won · 众议院 the House · 控制 take control of · 参议院 the Senate",
    frame: "The Democrats won ... and also took control of ...",
    note: "won 是 win 的过去式；and also 连接两个过去发生的动作。",
    source: "Democrats had flipped the House ... More striking, they had gained control of the Senate, too."
  },
  {
    chinese: "他们甚至在一些通常支持共和党的州获胜。",
    answer: "They even won in some states that usually support Republicans.",
    core: "states that usually support",
    meaning: "通常支持……的州",
    vocabulary: [
      { word: "usually", ipa: "/ˈjuːʒuəli/", meaning: "通常" },
      { word: "Republicans", ipa: "/rɪˈpʌblɪkənz/", meaning: "共和党人" }
    ],
    keywords: "甚至 even · 获胜 won · 一些州 some states · 通常 usually · 支持共和党 support Republicans",
    frame: "They even won in some states that ...",
    note: "won 是 win 的过去式；先行词 states 是复数，因此从句中用 support 而不是 supports。",
    source: "They had gained control of the Senate, too, winning seats in Republican strongholds such as Iowa, Ohio, South Carolina, Texas and Kansas."
  },
  {
    chinese: "许多选民不满，因为物价上涨得比工资更快。",
    answer: "Many voters were unhappy because prices were rising faster than wages.",
    core: "faster than",
    meaning: "比……更快",
    vocabulary: [
      { word: "voters", ipa: "/ˈvoʊtərz/", meaning: "选民" },
      { word: "prices", ipa: "/ˈpraɪsɪz/", meaning: "物价" },
      { word: "wages", ipa: "/ˈweɪdʒɪz/", meaning: "工资" }
    ],
    keywords: "许多选民 many voters · 不满 unhappy · 因为 because · 物价 prices · 上涨 rise · 工资 wages",
    frame: "Many voters were unhappy because ...",
    note: "because 引出不满的原因；were rising 是过去进行时，表示当时正在持续上涨。",
    source: "Mortgage rates are at their highest in three years; inflation has outrun wage growth for six months."
  },
  {
    chinese: "特朗普支持了一些有争议的候选人，让共和党的竞选更加困难。",
    answer: "Trump supported some controversial candidates and made the Republican campaign more difficult.",
    core: "make ... more difficult",
    meaning: "让……变得更困难",
    vocabulary: [
      { word: "controversial", ipa: "/ˌkɑːntrəˈvɜːrʃəl/", meaning: "有争议的" },
      { word: "candidates", ipa: "/ˈkændɪdəts/", meaning: "候选人" },
      { word: "campaign", ipa: "/kæmˈpeɪn/", meaning: "竞选活动" }
    ],
    keywords: "支持 supported · 有争议的 controversial · 候选人 candidates · 共和党的竞选 the Republican campaign · 更困难 more difficult",
    frame: "Trump supported ... and made ...",
    note: "supported 和 made 都是一般过去时，由 and 连接两个先后相关的动作。",
    source: "Mr Trump eased their path ... Mr Trump supported Republican Senate candidates who seemed concocted from the fever dreams of Democratic strategists."
  },
  {
    chinese: "西裔选民重新转向民主党，削弱了共和党重划选区的优势。",
    answer: "Hispanic voters moved back to the Democrats and weakened the Republicans' redistricting advantage.",
    core: "move back to",
    meaning: "重新转向……",
    vocabulary: [
      { word: "Hispanic", ipa: "/hɪˈspænɪk/", meaning: "西裔的" },
      { word: "weakened", ipa: "/ˈwiːkənd/", meaning: "削弱了" },
      { word: "redistricting", ipa: "/ˌriːˈdɪstrɪktɪŋ/", meaning: "重划选区" },
      { word: "advantage", ipa: "/ədˈvæntɪdʒ/", meaning: "优势" }
    ],
    keywords: "西裔选民 Hispanic voters · 重新转向 moved back to · 民主党 the Democrats · 削弱 weakened · 重划选区的优势 redistricting advantage",
    frame: "Hispanic voters moved back to ... and weakened ...",
    note: "moved 和 weakened 都是一般过去时，由 and 连接两个连续结果。",
    source: "Counties with larger Hispanic populations swung heavily towards Democrats this election. The group's reversion nearly nullified the redistricting effort."
  },
  {
    chinese: "共和党政客现在必须决定是批评特朗普，还是继续支持他。",
    answer: "Republican politicians must now decide whether to criticise Trump or continue to support him.",
    core: "decide whether to ... or ...",
    meaning: "决定是……还是……",
    vocabulary: [
      { word: "politicians", ipa: "/ˌpɑːləˈtɪʃənz/", meaning: "政客" },
      { word: "criticise", ipa: "/ˈkrɪtɪsaɪz/", meaning: "批评" },
      { word: "continue", ipa: "/kənˈtɪnjuː/", meaning: "继续" }
    ],
    keywords: "共和党政客 Republican politicians · 必须 must · 决定 decide · 是否 whether · 批评 criticise · 继续支持 continue to support",
    frame: "Republican politicians must now decide whether to ... or ...",
    note: "must 是情态动词，后面接动词原形 decide；criticise 和 continue 保持并列。",
    source: "Criticise Mr Trump and he may try to end their career in a primary. Cling to him and he could end their career in the general."
  }
];

const november4Exercises = [
  {
    chinese: "美国中期选举将影响未来几年的政治。",
    answer: "The US midterm elections will shape politics for the next few years.",
    core: "shape politics",
    meaning: "影响政治格局",
    vocabulary: [
      { word: "midterm", ipa: "/ˈmɪdtɜːrm/", meaning: "期中的" },
      { word: "elections", ipa: "/ɪˈlekʃənz/", meaning: "选举" },
      { word: "shape", ipa: "/ʃeɪp/", meaning: "影响；塑造" }
    ],
    keywords: "美国中期选举 the US midterm elections · 影响 shape · 未来几年 the next few years",
    frame: "The US midterm elections will ...",
    note: "will 后使用动词原形 shape；for the next few years 作时间状语。",
    source: "The results are set to ripple across American politics to the 2028 presidential election and beyond."
  },
  {
    chinese: "许多选民担心生活成本上升和战争带来的影响。",
    answer: "Many voters are worried about rising living costs and the effects of war.",
    core: "be worried about",
    meaning: "担心……",
    vocabulary: [
      { word: "worried", ipa: "/ˈwɜːrid/", meaning: "担心的" },
      { word: "rising", ipa: "/ˈraɪzɪŋ/", meaning: "上涨的" },
      { word: "effects", ipa: "/ɪˈfekts/", meaning: "影响" }
    ],
    keywords: "许多选民 many voters · 担心 be worried about · 生活成本 living costs · 战争的影响 the effects of war",
    frame: "Many voters are worried about ...",
    note: "rising 是现在分词，放在 living costs 前作定语；and 连接两个并列对象。",
    source: "Voters [are] disillusioned by record diesel prices, the rising cost of living and the disruption caused by the war on Iran."
  },
  {
    chinese: "民主党希望重新控制众议院，甚至拿下参议院。",
    answer: "The Democrats hope to take back the House and even win the Senate.",
    core: "take back",
    meaning: "重新夺回",
    vocabulary: [
      { word: "Democrats", ipa: "/ˈdeməkræts/", meaning: "民主党人" },
      { word: "Senate", ipa: "/ˈsenət/", meaning: "参议院" },
      { word: "take back", ipa: "/teɪk bæk/", meaning: "重新夺回" }
    ],
    keywords: "民主党 the Democrats · 希望 hope to · 重新控制 take back · 众议院 the House · 参议院 the Senate",
    frame: "The Democrats hope to take back ...",
    note: "hope to 后接动词原形；take 和 win 由 and 连接，共用前面的 to。",
    source: "The party could take back not just the House but, on a good night, the Senate too."
  },
  {
    chinese: "如果共和党失去国会，特朗普的权力将受到更多限制。",
    answer: "If the Republicans lose Congress, Trump's power will face more limits.",
    core: "face more limits",
    meaning: "面临更多限制",
    vocabulary: [
      { word: "Republicans", ipa: "/rɪˈpʌblɪkənz/", meaning: "共和党人" },
      { word: "Congress", ipa: "/ˈkɑːŋɡrəs/", meaning: "美国国会" },
      { word: "limits", ipa: "/ˈlɪmɪts/", meaning: "限制" }
    ],
    keywords: "如果 if · 共和党 the Republicans · 失去国会 lose Congress · 权力 power · 更多限制 more limits",
    frame: "If the Republicans lose Congress, Trump's power will ...",
    note: "if 从句用一般现在时 lose，主句用 will face 表示可能产生的结果。",
    source: "This is intensified when their party loses control of Congress."
  },
  {
    chinese: "这次选举也会影响民主党在2028年选择谁竞选总统。",
    answer: "The election will also affect who the Democrats choose for president in 2028.",
    core: "affect who ... choose",
    meaning: "影响……选择谁",
    vocabulary: [
      { word: "affect", ipa: "/əˈfekt/", meaning: "影响" },
      { word: "choose", ipa: "/tʃuːz/", meaning: "选择" },
      { word: "president", ipa: "/ˈprezɪdənt/", meaning: "总统" }
    ],
    keywords: "这次选举 the election · 影响 affect · 民主党 the Democrats · 选择谁 who ... choose · 竞选总统 for president",
    frame: "The election will also affect who ...",
    note: "who 引出嵌入式问句，后面保持“主语 + 动词”的陈述语序，不倒装。",
    source: "The early dynamics of the race to choose a Democratic presidential nominee for 2028 will be set by key races."
  },
  {
    chinese: "如果共和党失败，党内可能出现更大的分歧。",
    answer: "If the Republicans lose, the party may face greater divisions.",
    core: "face divisions",
    meaning: "面临分歧",
    vocabulary: [
      { word: "greater", ipa: "/ˈɡreɪtər/", meaning: "更大的" },
      { word: "divisions", ipa: "/dɪˈvɪʒənz/", meaning: "分歧；分裂" }
    ],
    keywords: "如果 if · 共和党失败 the Republicans lose · 党内 the party · 可能 may · 更大的分歧 greater divisions",
    frame: "If the Republicans lose, the party may ...",
    note: "if 从句用一般现在时 lose；主句中 may 后接动词原形 face。",
    source: "The party would be engulfed in a 'civil war' over its future from the day after election day."
  }
];

const november3Exercises = [
  {
    chinese: "中美贸易战表面上暂时平静下来了。",
    answer: "The trade war between China and the US looks quieter now.",
    core: "look quieter",
    meaning: "看起来平静一些",
    vocabulary: [
      { word: "trade war", ipa: "/treɪdˌwɔːr/", meaning: "贸易战" },
      { word: "quieter", ipa: "/ˈkwaɪətər/", meaning: "更平静的" }
    ],
    keywords: "贸易战 the trade war · 中美 between China and the US · 平静一些 quieter",
    frame: "The trade war between ... looks ...",
    note: "主语 The trade war 是单数，因此 look 要变为 looks；quieter 是 quiet 的比较级。",
    source: "Donald Trump's trade wars have largely fallen off the headlines."
  },
  {
    chinese: "但是，两国正在围绕技术和供应链展开更大的竞争。",
    answer: "However, both countries are competing over technology and supply chains.",
    core: "compete over",
    meaning: "围绕……展开竞争",
    vocabulary: [
      { word: "competing", ipa: "/kəmˈpiːtɪŋ/", meaning: "正在竞争" },
      { word: "technology", ipa: "/tekˈnɑːlədʒi/", meaning: "技术" },
      { word: "supply chains", ipa: "/səˈplaɪ tʃeɪnz/", meaning: "供应链" }
    ],
    keywords: "但是 however · 两国 both countries · 技术 technology · 供应链 supply chains",
    frame: "However, both countries are competing ...",
    note: "are competing 是现在进行时，表示竞争正在进行；and 连接两个并列对象。",
    source: "The world is marching toward an economic war of potentially epic proportions."
  },
  {
    chinese: "美国正在限制中国获得先进芯片和制造设备。",
    answer: "The US is limiting China's access to advanced chips and machines.",
    core: "limit access to",
    meaning: "限制获得……的途径",
    vocabulary: [
      { word: "access", ipa: "/ˈækses/", meaning: "获得的机会" },
      { word: "advanced", ipa: "/ədˈvænst/", meaning: "先进的" },
      { word: "machines", ipa: "/məˈʃiːnz/", meaning: "机器；设备" }
    ],
    keywords: "限制 limit · 中国获得…… China's access to · 先进芯片 advanced chips · 设备 machines",
    frame: "The US is limiting China's access to ...",
    note: "China's 是名词所有格，用来修饰 access；advanced 同时修饰 chips 和 machines。",
    source: "It is doubling down on efforts to limit China's access to frontier semiconductors."
  },
  {
    chinese: "中国正利用自己在关键矿产和稀土方面的优势作出回应。",
    answer: "China is responding with its strength in critical minerals and rare earths.",
    core: "respond with",
    meaning: "用……作出回应",
    vocabulary: [
      { word: "responding", ipa: "/rɪˈspɑːndɪŋ/", meaning: "正在回应" },
      { word: "critical minerals", ipa: "/ˈkrɪtɪkəl ˈmɪnərəlz/", meaning: "关键矿产" },
      { word: "rare earths", ipa: "/ˌrer ˈɜːrθs/", meaning: "稀土" }
    ],
    keywords: "作出回应 respond · 优势 strength · 关键矿产 critical minerals · 稀土 rare earths",
    frame: "China is responding with its strength in ...",
    note: "is responding 是现在进行时；its 是形容词性物主代词，指代 China。",
    source: "China is leveraging its overwhelming dominance over the supply of critical minerals."
  },
  {
    chinese: "如果稀土供应中断，美国和欧洲可能损失很多钱。",
    answer: "Without rare-earth supplies, the US and Europe could lose a lot of money.",
    core: "without supplies",
    meaning: "没有供应",
    vocabulary: [
      { word: "rare-earth supplies", ipa: "/ˌrer ˈɜːrθ səˈplaɪz/", meaning: "稀土供应" },
      { word: "Europe", ipa: "/ˈjʊrəp/", meaning: "欧洲" },
      { word: "could", ipa: "/kʊd/", meaning: "可能" }
    ],
    keywords: "没有 without · 稀土供应 rare-earth supplies · 可能 could · 损失很多钱 lose a lot of money",
    frame: "Without rare-earth supplies, the US and Europe could ...",
    note: "could 是情态动词，后面接动词原形 lose，表示可能发生的结果。",
    source: "It could cost their economies about $1.5tn per year."
  },
  {
    chinese: "作者希望两国能够合作，避免经济冲突变成真正的战争。",
    answer: "The writer hopes the two countries can work together and avoid a real war.",
    core: "work together",
    meaning: "共同合作",
    vocabulary: [
      { word: "writer", ipa: "/ˈraɪtər/", meaning: "作者" },
      { word: "together", ipa: "/təˈɡeðər/", meaning: "共同；一起" },
      { word: "avoid", ipa: "/əˈvɔɪd/", meaning: "避免" }
    ],
    keywords: "作者 the writer · 希望 hope · 合作 work together · 避免 avoid · 真正的战争 a real war",
    frame: "The writer hopes the two countries can ... and avoid ...",
    note: "主语 The writer 是第三人称单数，因此 hope 变为 hopes；can 后接动词原形。",
    source: "One hopes there is a path to a peaceful entente."
  }
];

const issues = [
  {
    date: "20261226",
    displayDate: "2026.12.26",
    title: "2026经济成绩单，<br>谁是最佳经济体？",
    optionTitle: "2026经济成绩单，谁是最佳经济体？",
    summary: "用6句话理解关税、能源危机和AI投资背景下各国经济表现，看看斯洛文尼亚为何意外夺冠。",
    storageKey: "beibei-translation-20261226-v1",
    exercises: december26Exercises
  },
  {
    date: "20261225",
    displayDate: "2026.12.25",
    title: "中国品牌出海，<br>告别廉价标签",
    optionTitle: "中国品牌出海，告别廉价标签",
    summary: "用6句话理解中国品牌如何用更高配置和更低价格挑战海外老牌企业，并走向高端市场。",
    storageKey: "beibei-translation-20261225-v1",
    exercises: december25Exercises
  },
  {
    date: "20261224",
    displayDate: "2026.12.24",
    title: "星舰完成全回收，<br>航天告别一次性",
    optionTitle: "星舰完成全回收，航天告别一次性",
    summary: "用6句话梳理SpaceX星舰两级回收的历史突破，以及从回收到真正重复使用仍要解决的难题。",
    storageKey: "beibei-translation-20261224-v1",
    exercises: december24Exercises
  },
  {
    date: "20261223",
    displayDate: "2026.12.23",
    title: "从跛脚鸭到死鸭总统，<br>特朗普还能撑多久？",
    optionTitle: "从跛脚鸭到死鸭总统，特朗普还能撑多久？",
    summary: "用6句话理解共和党倒戈、国会调查和白宫内部压力，观察特朗普第二任期的权力变化。",
    storageKey: "beibei-translation-20261223-v1",
    exercises: december23Exercises
  },
  {
    date: "20261222",
    displayDate: "2026.12.22",
    title: "GPT-6.3有多强？<br>隔屏读懂世界",
    optionTitle: "GPT-6.3有多强？隔屏读懂世界",
    summary: "用6句话了解GPT-6.3还原碎纸、推断隐藏信息的能力，以及这些能力带来的隐私与安全问题。",
    storageKey: "beibei-translation-20261222-v1",
    exercises: december22Exercises
  },
  {
    date: "20261221",
    displayDate: "2026.12.21",
    title: "不用上班的时代，<br>人生意义在哪里？",
    optionTitle: "不用上班的时代，人生意义在哪里？",
    summary: "用6句话理解当AI和机器人消除大部分工作后，人们可能如何寻找目标、地位、竞争和生活意义。",
    storageKey: "beibei-translation-20261221-v1",
    exercises: december21Exercises
  },
  {
    date: "20261219",
    displayDate: "2026.12.19",
    title: "匈牙利逆袭，<br>年度国家为何是它？",
    optionTitle: "匈牙利逆袭，年度国家为何是它？",
    summary: "用6句话理解《经济学人》如何评选年度国家，以及委内瑞拉、尼泊尔、加拿大、塞尔维亚和匈牙利的政治转型。",
    storageKey: "beibei-translation-20261219-v1",
    exercises: december19Exercises
  },
  {
    date: "20261218",
    displayDate: "2026.12.18",
    title: "芯片禁令之下，<br>中国AI如何突围？",
    optionTitle: "芯片禁令之下，中国AI如何突围？",
    summary: "用6句话理解英伟达芯片限制、黑市算力、国产芯片替代，以及中国AI公司的长期选择。",
    storageKey: "beibei-translation-20261218-v1",
    exercises: december18Exercises
  },
  {
    date: "20261217",
    displayDate: "2026.12.17",
    title: "比亚迪冲击全球第一，<br>能否超越丰田？",
    optionTitle: "比亚迪冲击全球第一，能否超越丰田？",
    summary: "用6句话梳理比亚迪的销量目标、海外扩张、贸易壁垒、产能瓶颈和丰田式全球化道路。",
    storageKey: "beibei-translation-20261217-v1",
    exercises: december17Exercises
  },
  {
    date: "20261216",
    displayDate: "2026.12.16",
    title: "特朗普主场办G20，<br>峰会能谈成什么？",
    optionTitle: "特朗普主场办G20，峰会能谈成什么？",
    summary: "用6句话理解特朗普式G20外交、中美会晤、芯片限制，以及英国接任轮值主席国后的挑战。",
    storageKey: "beibei-translation-20261216-v1",
    exercises: december16Exercises
  },
  {
    date: "20261215",
    displayDate: "2026.12.15",
    title: "老人政治将结束？<br>千禧一代或接掌白宫",
    optionTitle: "老人政治将结束？千禧一代或接掌白宫",
    summary: "用6句话理解婴儿潮、X世代与千禧一代如何更替，以及电视和互联网如何塑造美国政治。",
    storageKey: "beibei-translation-20261215-v1",
    exercises: december15Exercises
  },
  {
    date: "20261214",
    displayDate: "2026.12.14",
    title: "内塔尼亚胡下台，<br>以色列最大分裂者？",
    optionTitle: "内塔尼亚胡下台，以色列最大分裂者？",
    summary: "用6句话理解内塔尼亚胡如何利用社会分裂、反对奥斯陆进程、削弱和平谈判，以及他可能留下的政治遗产。",
    storageKey: "beibei-translation-20261214-v1",
    exercises: december14Exercises
  },
  {
    date: "20261212",
    displayDate: "2026.12.12",
    title: "阿莫代伊当选，<br>AI时代的关键人物",
    optionTitle: "阿莫代伊当选，AI时代的关键人物",
    summary: "用6句话梳理Anthropic上市、AI安全初心、Claude扩张，以及阿莫代伊身上希望与风险的矛盾。",
    storageKey: "beibei-translation-20261212-v1",
    exercises: december12Exercises
  },
  {
    date: "20261211",
    displayDate: "2026.12.11",
    title: "美联储加息，<br>通胀与政治压力",
    optionTitle: "美联储加息，通胀与政治压力",
    summary: "用6句话理解加息抗通胀的逻辑、特朗普施压、就业市场和货币政策独立性。",
    storageKey: "beibei-translation-20261211-v1",
    exercises: december11Exercises
  },
  {
    date: "20261210",
    displayDate: "2026.12.10",
    title: "两巨头谈崩，<br>马斯克溢价难叠加",
    optionTitle: "两巨头谈崩，马斯克溢价难叠加",
    summary: "用6句话理解特斯拉与SpaceX合并为何卡在估值、“马斯克溢价”如何构成，以及伯克希尔为何成为对照。",
    storageKey: "beibei-translation-20261210-v1",
    exercises: december10Exercises
  },
  {
    date: "20261209",
    displayDate: "2026.12.09",
    title: "曼焦内忏悔，<br>追捧仍未散去",
    optionTitle: "曼焦内忏悔，追捧仍未散去",
    summary: "用6句话理解曼焦内的非英雄表态、网络捐款、模仿犯罪与安保成本，以及量刑争议和他行凶前的伤病经历。",
    storageKey: "beibei-translation-20261209-v1",
    exercises: december9Exercises
  },
  {
    date: "20261208",
    displayDate: "2026.12.08",
    title: "地铁悲剧，<br>华人追问公道",
    optionTitle: "地铁悲剧，华人追问公道",
    summary: "用6句话梳理梁杰才遇害经过、纽约地铁治安争议、华人社区抗议，以及文章对少年司法和受害者权益的思考。",
    storageKey: "beibei-translation-20261208-v1",
    exercises: december8Exercises
  },
  {
    date: "20261207",
    displayDate: "2026.12.07",
    title: "AI泔水泛滥，<br>理性如何自救",
    optionTitle: "AI泔水泛滥，理性如何自救",
    summary: "用6句话理解“slopaganda”的含义、特朗普式AI宣传、平台激励，以及真假难辨的网络为何威胁理性。",
    storageKey: "beibei-translation-20261207-v1",
    exercises: december7Exercises
  },
  {
    date: "20261205",
    displayDate: "2026.12.05",
    title: "黄仁勋受询，<br>国会疑虑未消",
    optionTitle: "黄仁勋受询，国会疑虑未消",
    summary: "用6句话梳理黄仁勋听证会的关键争议、英伟达的合规补救，以及国会为何仍未放下疑虑。",
    storageKey: "beibei-translation-20261205-v1",
    exercises: december5Exercises
  },
  {
    date: "20261204",
    displayDate: "2026.12.04",
    title: "生死皆伙伴，<br>五点成就传奇",
    optionTitle: "生死皆伙伴，五点成就传奇",
    summary: "用6句话理解巴菲特与芒格如何凭借共同原则、互补能力、清晰权责、坦率质疑和低调分工合作数十年。",
    storageKey: "beibei-translation-20261204-v1",
    exercises: december4Exercises
  },
  {
    date: "20261203",
    displayDate: "2026.12.03",
    title: "巴菲特谢幕，<br>耐心胜过市场",
    optionTitle: "巴菲特谢幕，耐心胜过市场",
    summary: "用6句话回顾巴菲特如何形成价值投资方法、避开泡沫、捐出财富，并把耐心变成长期回报。",
    storageKey: "beibei-translation-20261203-v1",
    exercises: december3Exercises
  },
  {
    date: "20261202",
    displayDate: "2026.12.02",
    title: "电动飞机起飞，<br>航空竞赛重启",
    optionTitle: "电动飞机起飞，航空竞赛重启",
    summary: "用6句话理解中国如何把电池与制造优势带入航空业，以及欧美为何必须尽快回应。",
    storageKey: "beibei-translation-20261202-v1",
    exercises: december2Exercises
  },
  {
    date: "20261201",
    displayDate: "2026.12.01",
    title: "西班牙右转，<br>桑切斯落幕",
    optionTitle: "西班牙右转，桑切斯落幕",
    summary: "用6句话梳理西班牙大选结果、右翼联合政府的政策分歧，以及桑切斯接下来的政治考验。",
    storageKey: "beibei-translation-20261201-v1",
    exercises: december1Exercises
  },
  {
    date: "20261130",
    displayDate: "2026.11.30",
    title: "万亿巨头，<br>历史警钟",
    optionTitle: "万亿巨头，历史警钟",
    summary: "用6句话理解 Anthropic 为何像东印度公司，以及企业权力、代理失控和政府干预之间的关系。",
    storageKey: "beibei-translation-20261130-v1",
    exercises: november30Exercises
  },
  {
    date: "20261128",
    displayDate: "2026.11.28",
    title: "AI获得身体，<br>经济重写",
    optionTitle: "AI获得身体，经济重写",
    summary: "用6句话梳理人形机器人为何加速到来，以及它们将怎样改变家庭、工作、价格和社会分配。",
    storageKey: "beibei-translation-20261128-v1",
    exercises: november28Exercises
  },
  {
    date: "20261127",
    displayDate: "2026.11.27",
    title: "大国围桌，<br>中等强国突围",
    optionTitle: "大国围桌，中等强国突围",
    summary: "用6句话梳理中等强国为何要合作，以及技术、能源和外交分歧为何让突围十分困难。",
    storageKey: "beibei-translation-20261127-v1",
    exercises: november27Exercises
  },
  {
    date: "20261126",
    displayDate: "2026.11.26",
    title: "旧风险退场，<br>新危机潜伏",
    optionTitle: "旧风险退场，新危机潜伏",
    summary: "用6句话理解传统冲击为何未必引发衰退，以及政府债务和AI可能怎样制造下一场危机。",
    storageKey: "beibei-translation-20261126-v1",
    exercises: november26Exercises
  },
  {
    date: "20261125",
    displayDate: "2026.11.25",
    title: "黄仁勋回归，<br>经济成为人质",
    optionTitle: "黄仁勋回归，经济成为人质",
    summary: "用6句话理解黄仁勋复职为何引爆股市，以及AI繁荣如何让问责变得困难。",
    storageKey: "beibei-translation-20261125-v1",
    exercises: november25Exercises
  },
  {
    date: "20261124",
    displayDate: "2026.11.24",
    title: "系统宕机，<br>防御反成风险",
    optionTitle: "系统宕机，防御反成风险",
    summary: "用6句话梳理美国接连宕机的原因，以及AI加速修补为何会制造短期风险。",
    storageKey: "beibei-translation-20261124-v1",
    exercises: november24Exercises
  },
  {
    date: "20261123",
    displayDate: "2026.11.23",
    title: "做空来袭，<br>机会还是危机",
    optionTitle: "做空来袭，机会还是危机",
    summary: "用6句话理解AMD做空报告的争议，以及OpenAI为何通过AMD降低对英伟达的依赖。",
    storageKey: "beibei-translation-20261123-v1",
    exercises: november23Exercises
  },
  {
    date: "20261121",
    displayDate: "2026.11.21",
    title: "打不赢，<br>也停不下",
    optionTitle: "打不赢，也停不下",
    summary: "用6句话梳理美伊双方为何都无法破局，以及封锁、袭击和网络风险如何让战争继续。",
    storageKey: "beibei-translation-20261121-v1",
    exercises: november21Exercises
  },
  {
    date: "20261120",
    displayDate: "2026.11.20",
    title: "年度词汇，<br>何以为人",
    optionTitle: "年度词汇，何以为人",
    summary: "用6句话理解human为何成为年度词汇，以及AI时代的人类身份、语言和弱点。",
    storageKey: "beibei-translation-20261120-v1",
    exercises: november20Exercises
  },
  {
    date: "20261119",
    displayDate: "2026.11.19",
    title: "回归呼声，<br>治理风险",
    optionTitle: "回归呼声，治理风险",
    summary: "用6句话梳理黄仁勋复职争议，以及英伟达依赖单一领袖所暴露的系统性风险。",
    storageKey: "beibei-translation-20261119-v1",
    exercises: november19Exercises
  },
  {
    date: "20261118",
    displayDate: "2026.11.18",
    title: "十项趋势，<br>现实追上科幻",
    optionTitle: "十项趋势，现实追上科幻",
    summary: "用6句话抓住2027年政治、战争、AI、债市与太空发展的关键趋势。",
    storageKey: "beibei-translation-20261118-v1",
    exercises: november18Exercises
  },
  {
    date: "20261117",
    displayDate: "2026.11.17",
    title: "塔臂接舰，<br>未来已来",
    optionTitle: "塔臂接舰，未来已来",
    summary: "用6句话梳理星舰塔架捕获的技术突破、航天飞机的局限，以及快速复用将如何改变太空探索。",
    storageKey: "beibei-translation-20261117-v1",
    exercises: november17Exercises
  },
  {
    date: "20261116",
    displayDate: "2026.11.16",
    title: "泡沫将破，<br>未必浩劫",
    optionTitle: "泡沫将破，未必浩劫",
    summary: "用6句话梳理AI股市为何可能崩盘，以及股权融资、有限经济敞口和现代央行为何降低系统性风险。",
    storageKey: "beibei-translation-20261116-v1",
    exercises: november16Exercises
  },
  {
    date: "20261114",
    displayDate: "2026.11.14",
    title: "临危接棒，<br>重建信任",
    optionTitle: "临危接棒，重建信任",
    summary: "用6句话梳理克雷斯接掌英伟达后面对的增长、供应链、华盛顿关系与接班难题。",
    storageKey: "beibei-translation-20261114-v1",
    exercises: november14Exercises
  },
  {
    date: "20261113",
    displayDate: "2026.11.13",
    title: "丑闻再曝，<br>必须辞职",
    optionTitle: "丑闻再曝，必须辞职",
    summary: "用6句话梳理黄仁勋为何必须辞职，以及董事会、商务部和权力豁免文化应承担什么责任。",
    storageKey: "beibei-translation-20261113-v1",
    exercises: november13Exercises
  },
  {
    date: "20261112",
    displayDate: "2026.11.12",
    title: "生育寒冬，<br>全球难题",
    optionTitle: "生育寒冬，全球难题",
    summary: "用6句话梳理全球生育率为何下降，以及小家庭、机会成本和社会传染将带来哪些长期影响。",
    storageKey: "beibei-translation-20261112-v1",
    exercises: november12Exercises
  },
  {
    date: "20261111",
    displayDate: "2026.11.11",
    title: "丑闻爆发，<br>硅谷保人",
    optionTitle: "丑闻爆发，硅谷保人",
    summary: "用6句话理清黄仁勋为何‘大到不能倒’，以及道德问责如何与股市、AI竞赛和国家利益冲突。",
    storageKey: "beibei-translation-20261111-v1",
    exercises: november11Exercises
  },
  {
    date: "20261110",
    displayDate: "2026.11.10",
    title: "风波升级，<br>英伟达承压",
    optionTitle: "风波升级，英伟达承压",
    summary: "用6句话梳理黄仁勋婚外情与间谍调查如何暴露英伟达的治理、接班和地缘政治风险。",
    storageKey: "beibei-translation-20261110-v1",
    exercises: november10Exercises
  },
  {
    date: "20261109",
    displayDate: "2026.11.09",
    title: "败选加码，<br>米勒掌权",
    optionTitle: "败选加码，米勒掌权",
    summary: "用6句话梳理特朗普为何在败选后提拔米勒，以及这次人事变动释放的强硬政治信号。",
    storageKey: "beibei-translation-20261109-v1",
    exercises: november9Exercises
  },
  {
    date: "20261107",
    displayDate: "2026.11.07",
    title: "万斯铺路，<br>2028已来",
    optionTitle: "万斯铺路，2028已来",
    summary: "用6句话梳理万斯如何用伊朗战争切割败选责任、打击鲁比奥并为2028年铺路。",
    storageKey: "beibei-translation-20261107-v1",
    exercises: november7Exercises
  },
  {
    date: "20261106",
    displayDate: "2026.11.06",
    title: "大盘平静，<br>板块暗涌",
    optionTitle: "大盘平静，板块暗涌",
    summary: "用6句话梳理选举后市场为何平静，以及哪些行业承压或受益。",
    storageKey: "beibei-translation-20261106-v1",
    exercises: november6Exercises
  },
  {
    date: "20261105",
    displayDate: "2026.11.05",
    title: "蓝色海啸，<br>红州翻蓝",
    optionTitle: "蓝色海啸，红州翻蓝",
    summary: "用6句话梳理民主党为何大胜、票仓如何变化，以及共和党接下来面对的选择。",
    storageKey: "beibei-translation-20261105-v1",
    exercises: november5Exercises
  },
  {
    date: "20261104",
    displayDate: "2026.11.04",
    title: "中期选举，<br>三重影响",
    optionTitle: "中期选举，三重影响",
    summary: "用6句话顺着文章逻辑，先了解这篇文章讲了什么，再把这些意思写成英文。",
    storageKey: "beibei-translation-20261104-v1",
    exercises: november4Exercises
  },
  {
    date: "20261103",
    displayDate: "2026.11.03",
    title: "表面休战，<br>暗地“卡脖子”",
    optionTitle: "表面休战，暗地“卡脖子”",
    summary: "用6句话顺着文章逻辑，先了解这篇文章讲了什么，再把这些意思写成英文。",
    storageKey: "beibei-translation-20261103-v2",
    exercises: november3Exercises
  }
];

const coreExamples = {
  "dominate": { sentence: "Large companies dominate the market.", translation: "大公司主导市场。" },
  "be likely to": { sentence: "Young people are likely to use new technology.", translation: "年轻人很可能使用新技术。" },
  "If ... may ...": { sentence: "If prices rise, people may spend less.", translation: "如果价格上涨，人们可能会少花钱。" },
  "while": { sentence: "Some people save money, while others spend it.", translation: "一些人存钱，而另一些人花钱。" },
  "It is too early to": { sentence: "It is too early to make a final decision.", translation: "现在下最终决定还为时过早。" },
  "find a way to": { sentence: "We must find a way to solve the problem.", translation: "我们必须找到解决问题的方法。" },
  "look more like": { sentence: "The meeting looked more like a party.", translation: "这次会议看起来更像一场聚会。" },
  "receive less attention": { sentence: "Small problems often receive less attention.", translation: "小问题往往得到更少关注。" },
  "want to extend": { sentence: "They want to extend the agreement.", translation: "他们希望延长协议。" },
  "try to restrict": { sentence: "The rule tries to restrict pollution.", translation: "这项规定试图限制污染。" },
  "be mostly ceremonial": { sentence: "The ceremony was mostly ceremonial.", translation: "这场活动主要是礼仪性的。" },
  "take over": { sentence: "Britain will take over the chair next year.", translation: "英国明年将接任主席国。" },
  "want to become": { sentence: "She wants to become a doctor.", translation: "她想成为一名医生。" },
  "far below": { sentence: "The result is far below our hopes.", translation: "结果远低于我们的期待。" },
  "expand factories": { sentence: "The company plans to expand factories overseas.", translation: "公司计划扩大海外工厂。" },
  "be closed to": { sentence: "The road is closed to traffic.", translation: "这条路禁止车辆通行。" },
  "become a source of": { sentence: "Tourism became a source of income.", translation: "旅游业成为收入来源。" },
  "Even if": { sentence: "Even if it rains, we will go.", translation: "即使下雨，我们也会去。" },
  "restrict sales of": { sentence: "The country restricts sales of dangerous chemicals.", translation: "这个国家限制危险化学品的销售。" },
  "rent ... from ...": { sentence: "We rent a room from a local family.", translation: "我们向当地家庭租了一间房。" },
  "the supply of": { sentence: "The supply of clean water is limited.", translation: "清洁水的供应有限。" },
  "make ... work": { sentence: "The engineer made the machine work again.", translation: "工程师让机器重新运转起来。" },
  "depend on": { sentence: "Our plans depend on the weather.", translation: "我们的计划取决于天气。" },
  "push ... to do": { sentence: "The crisis pushed them to act.", translation: "危机推动他们采取行动。" },
  "choose ... of the year": { sentence: "The magazine chose her as its person of the year.", translation: "这本杂志选她为年度人物。" },
  "the country that": { sentence: "We visited the country that won the prize.", translation: "我们访问了获得奖项的国家。" },
  "through protests": { sentence: "They changed the law through protests.", translation: "他们通过抗议改变了法律。" },
  "resist ... and promote ...": { sentence: "The city resisted pressure and promoted reform.", translation: "这座城市抵制压力并推动改革。" },
  "go to": { sentence: "The prize went to a young scientist.", translation: "奖项授予了一位年轻科学家。" },
  "act to do": { sentence: "The government acted to protect workers.", translation: "政府采取行动保护工人。" },
  "to protect": { sentence: "We save money to protect our future.", translation: "我们存钱是为了保护未来。" },
  "undermine": { sentence: "Lies undermine trust.", translation: "谎言会损害信任。" },
  "deny that": { sentence: "He denied that he had made a mistake.", translation: "他否认自己犯了错。" },
  "look in the mirror": { sentence: "Before blaming others, look in the mirror.", translation: "责怪别人之前，先反思自己。" },
  "remain attentive to": { sentence: "Doctors remain attentive to new symptoms.", translation: "医生持续关注新的症状。" },
  "at the wrong time": { sentence: "The alarm rang at the wrong time.", translation: "警报在错误的时间响了。" },
  "one of the most": { sentence: "She is one of the most careful students.", translation: "她是最细心的学生之一。" },
  "both ... and ...": { sentence: "The plan is both simple and useful.", translation: "这个计划既简单又有用。" },
  "be designed to": { sentence: "This tool is designed to save time.", translation: "这个工具旨在节省时间。" },
  "be being used": { sentence: "The new system is being used by schools.", translation: "新系统正在被学校使用。" },
  "may not": { sentence: "The answer may not be obvious.", translation: "答案可能并不明显。" },
  "influence the development of": { sentence: "Education influences the development of society.", translation: "教育影响社会的发展。" },
  "use ... to": { sentence: "We use maps to find the way.", translation: "我们用地图来找路。" },
  "because": { sentence: "We stayed inside because it was raining.", translation: "因为下雨，我们待在室内。" },
  "would threaten": { sentence: "He feared the change would threaten jobs.", translation: "他担心这个变化会威胁就业。" },
  "turn ... into ...": { sentence: "Practice can turn a weakness into a strength.", translation: "练习可以把弱点变成优点。" },
  "take the credit": { sentence: "She did not take all the credit for the success.", translation: "她没有把成功的功劳全部归于自己。" },
  "It is premature to": { sentence: "It is premature to make a final judgment.", translation: "现在下最终判断还为时过早。" },
  "agree on": { sentence: "The two teams agreed on a new plan.", translation: "两个团队就新计划达成了一致。" },
  "although ...": { sentence: "Although the task was difficult, Mia finished it.", translation: "尽管任务很难，米娅还是完成了。" },
  "be worth": { sentence: "This old coin is worth a lot of money.", translation: "这枚古币很值钱。" },
  "give ... each": { sentence: "The teacher gave us two books each.", translation: "老师给我们每人两本书。" },
  "twice as many": { sentence: "This room has twice as many chairs as that one.", translation: "这个房间的椅子是那个房间的两倍。" },
  "say that": { sentence: "Mia said that she needed more time.", translation: "米娅说她需要更多时间。" },
  "donate ... to ...": { sentence: "Our class donated books to the village school.", translation: "我们班向那所乡村学校捐了书。" },
  "force ... to ...": { sentence: "The heavy rain forced us to stay indoors.", translation: "大雨迫使我们留在室内。" },
  "rather than": { sentence: "She chose to walk rather than take a bus.", translation: "她选择步行而不是坐公交车。" },
  "consider whether": { sentence: "We should consider whether the plan is safe.", translation: "我们应该考虑这项计划是否安全。" },
  "leave ... + adjective": { sentence: "The long walk left us tired.", translation: "长途步行使我们感到疲惫。" },
  "after ...": { sentence: "We went home after the game ended.", translation: "比赛结束后，我们回了家。" },
  "cause anger": { sentence: "The unfair decision caused anger among students.", translation: "这个不公平的决定引起了学生的愤怒。" },
  "more than half of": { sentence: "More than half of the class finished the task.", translation: "班上超过一半的学生完成了任务。" },
  "join the protest": { sentence: "Many local people joined the peaceful protest.", translation: "许多当地人参加了和平抗议。" },
  "although ...": { sentence: "Although it was raining, we continued walking.", translation: "虽然在下雨，我们仍然继续步行。" },
  "take action": { sentence: "We must take action to protect the environment.", translation: "我们必须采取行动保护环境。" },
  "name ...": { sentence: "The class named Mia team leader.", translation: "全班推选米娅担任组长。" },
  "refer to": { sentence: "This word refers to a very short online video.", translation: "这个词指的是一种很短的网络视频。" },
  "care little about": { sentence: "He cares little about what other people think.", translation: "他不太在乎别人怎么想。" },
  "reward ...": { sentence: "The school rewards students who help others.", translation: "学校奖励帮助他人的学生。" },
  "find it difficult to": { sentence: "I find it difficult to remember every new word.", translation: "我发现记住每个新单词很困难。" },
  "need ... to ...": { sentence: "We need more time to finish the project.", translation: "我们需要更多时间来完成这个项目。" },
  "answer questions about": { sentence: "The speaker answered questions about the new plan.", translation: "发言人回答了有关新计划的问题。" },
  "accuse ... of doing": { sentence: "They accused him of breaking the rule.", translation: "他们指责他违反了规定。" },
  "wilful blindness to": { sentence: "We must avoid wilful blindness to clear risks.", translation: "我们不能对明显的风险故意视而不见。" },
  "appoint ...": { sentence: "The school appointed her team leader.", translation: "学校任命她为组长。" },
  "remove doubts": { sentence: "The new evidence removed our doubts.", translation: "新证据消除了我们的疑虑。" },
  "discuss ... with ...": { sentence: "I discussed the problem with my teacher.", translation: "我和老师讨论了这个问题。" },
  "follow principles": { sentence: "Good leaders follow clear principles.", translation: "优秀的领导者遵守明确的原则。" },
  "have the final say": { sentence: "The coach has the final say on the team.", translation: "教练对球队拥有最终决定权。" },
  "by doing": { sentence: "She improved her English by reading every day.", translation: "她通过每天阅读提高了英语水平。" },
  "teach ... to ...": { sentence: "My father taught me to ride a bike.", translation: "爸爸教会我骑自行车。" },
  "below ... value": { sentence: "The painting was sold below its real value.", translation: "这幅画以低于实际价值的价格卖出。" },
  "instead of": { sentence: "We walked instead of taking the bus.", translation: "我们没有坐公交车，而是步行。" },
  "avoid ...": { sentence: "Careful planning can help us avoid mistakes.", translation: "认真计划可以帮助我们避免错误。" },
  "give away": { sentence: "She gave away her old books to younger students.", translation: "她把旧书送给了低年级学生。" },
  "take the lead": { sentence: "Our team took the lead in the second half.", translation: "我们队在下半场取得了领先。" },
  "up to": { sentence: "The hall can hold up to 500 people.", translation: "这个大厅最多可容纳500人。" },
  "apply ... to ...": { sentence: "We can apply this method to other problems.", translation: "我们可以把这个方法应用到其他问题上。" },
  "be troubled by": { sentence: "The town has long been troubled by traffic jams.", translation: "这座城镇长期受到交通拥堵的困扰。" },
  "as soon as possible": { sentence: "Please return the book as soon as possible.", translation: "请尽快归还这本书。" },
  "end ... years in power": { sentence: "The election ended the party's ten years in power.", translation: "这次选举结束了该党十年的执政。" },
  "enough ... to ...": { sentence: "We have enough time to finish the task.", translation: "我们有足够时间完成任务。" },
  "disagree on": { sentence: "The two groups disagree on the best solution.", translation: "两个小组在最佳解决方案上意见不一。" },
  "balance ...": { sentence: "Students need to balance study and rest.", translation: "学生需要平衡学习与休息。" },
  "be worth more than": { sentence: "The old painting is worth more than we expected.", translation: "这幅古画的价值比我们预想的更高。" },
  "a parallel to": { sentence: "This event has a clear parallel to an earlier crisis.", translation: "这件事与早先的一场危机有明显的相似之处。" },
  "not only ... but also ...": { sentence: "The club not only reads books but also performs plays.", translation: "这个社团不仅读书，还会表演戏剧。" },
  "take ... away": { sentence: "The teacher took the broken chair away.", translation: "老师把坏椅子搬走了。" },
  "both ...": { sentence: "Both answers are correct.", translation: "两个答案都是正确的。" },
  "step in": { sentence: "A teacher stepped in before the argument became a fight.", translation: "争论变成打架之前，一位老师出面干预了。" },
  "struggle with": { sentence: "Many students struggle with this maths problem.", translation: "许多学生觉得这道数学题很难。" },
  "provide ...": { sentence: "Trees provide shade on hot days.", translation: "树木在炎热的日子里提供阴凉。" },
  "within ... years": { sentence: "The new railway will open within three years.", translation: "这条新铁路将在三年内开通。" },
  "make ... + adjective": { sentence: "Daily practice can make your English stronger.", translation: "每天练习能让你的英语更扎实。" },
  "send a message": { sentence: "Her calm reply sent a clear message to the team.", translation: "她冷静的回答向团队传递了一个清晰的信号。" },
  "call on ... to ...": { sentence: "The teacher called on everyone to work together.", translation: "老师呼吁大家共同合作。" },
  "turn ... into reality": { sentence: "Careful planning can turn an idea into reality.", translation: "周密的计划可以把想法变成现实。" },
  "depend heavily on": { sentence: "The village depends heavily on tourism.", translation: "这个村庄高度依赖旅游业。" },
  "reduce dependence on": { sentence: "Solar power can reduce our dependence on fossil fuels.", translation: "太阳能可以减少我们对化石燃料的依赖。" },
  "gain a seat at the table": { sentence: "Young people want to gain a seat at the table.", translation: "年轻人希望在决策中占有一席之地。" },
  "head into": { sentence: "The company is heading into a busy season.", translation: "这家公司即将进入繁忙季节。" },
  "cause a crisis": { sentence: "A serious water shortage could cause a crisis.", translation: "严重缺水可能引发危机。" },
  "economic risk": { sentence: "High debt is an economic risk for many countries.", translation: "高额债务是许多国家面临的经济风险。" },
  "trigger a crash": { sentence: "Panic selling may trigger a market crash.", translation: "恐慌性抛售可能引发市场崩盘。" },
  "expect ... to ...": { sentence: "We expect the train to arrive on time.", translation: "我们预计火车会准时到达。" },
  "of one's own": { sentence: "She hopes to have a room of her own.", translation: "她希望拥有一间属于自己的房间。" },
  "return to": { sentence: "She returned to school after the holiday.", translation: "假期结束后，她回到了学校。" },
  "change the trajectory of": { sentence: "One decision can change the trajectory of a life.", translation: "一个决定可能改变人生的轨迹。" },
  "want ... to continue": { sentence: "We want the discussion to continue.", translation: "我们希望讨论继续下去。" },
  "fear that": { sentence: "Many people fear that prices will rise again.", translation: "许多人担心物价会再次上涨。" },
  "cause ... to collapse": { sentence: "The heavy rain caused the old wall to collapse.", translation: "大雨导致旧墙倒塌。" },
  "within a few days": { sentence: "The package arrived within a few days.", translation: "包裹几天内就送到了。" },
  "be to blame": { sentence: "No single person is to blame for the mistake.", translation: "没有任何一个人应该为这个错误独自负责。" },
  "make ... more secure": { sentence: "A strong password makes your account more secure.", translation: "高强度密码能让你的账户更安全。" },
  "at unprecedented speed": { sentence: "The city is changing at unprecedented speed.", translation: "这座城市正以前所未有的速度变化。" },
  "overwhelm a team": { sentence: "Too many urgent tasks can overwhelm a small team.", translation: "太多紧急任务可能压垮一个小团队。" },
  "in the short term": { sentence: "The change may be difficult in the short term.", translation: "短期内，这项改变可能会很困难。" },
  "send ... doing": { sentence: "The good news sent everyone smiling.", translation: "这个好消息让每个人都笑了起来。" },
  "question whether": { sentence: "Some parents question whether the change will help students.", translation: "一些家长质疑这项改变是否会帮助学生。" },
  "deserve scrutiny": { sentence: "Such a serious claim deserves careful scrutiny.", translation: "如此严肃的说法值得仔细审查。" },
  "remain bullish on": { sentence: "Many investors remain bullish on clean energy.", translation: "许多投资者仍然看好清洁能源。" },
  "reduce dependence on": { sentence: "The city hopes to reduce its dependence on cars.", translation: "这座城市希望降低对汽车的依赖。" },
  "provide ... of capacity": { sentence: "The new battery can provide ten hours of capacity.", translation: "这块新电池可以提供十小时的容量。" },
  "neither ... nor ...": { sentence: "Neither Jack nor Emma is late.", translation: "杰克和艾玛都没有迟到。" },
  "be willing to": { sentence: "She is willing to help us.", translation: "她愿意帮助我们。" },
  "force ... to ...": { sentence: "The rain forced us to stay inside.", translation: "大雨迫使我们留在室内。" },
  "go through": { sentence: "The project went through three stages.", translation: "这个项目经历了三个阶段。" },
  "leave ... with ...": { sentence: "The delay left us with little time.", translation: "延误使我们只剩很少时间。" },
  "keep ... going": { sentence: "Her encouragement kept me going.", translation: "她的鼓励让我坚持下去。" },
  "distinguish ... from ...": { sentence: "Can you distinguish fact from opinion?", translation: "你能区分事实和观点吗？" },
  "whether ... can ...": { sentence: "We need to know whether the plan can work.", translation: "我们需要知道这个计划能否奏效。" },
  "rely on": { sentence: "Many students rely on online dictionaries.", translation: "许多学生依赖在线词典。" },
  "as opposed to": { sentence: "I chose tea as opposed to coffee.", translation: "我选择了茶，而不是咖啡。" },
  "prevent ... from ...": { sentence: "The rule prevents cars from entering.", translation: "这条规定禁止汽车进入。" },
  "what makes ...": { sentence: "Kindness is what makes her special.", translation: "善良正是她与众不同的原因。" },
  "even though": { sentence: "Even though it was cold, we went outside.", translation: "尽管天气很冷，我们还是出门了。" },
  "from ... to ...": { sentence: "The shop is open from nine to five.", translation: "商店从九点营业到五点。" },
  "depend on": { sentence: "Success depends on careful preparation.", translation: "成功取决于认真准备。" },
  "too ... to ...": { sentence: "The box is too heavy to lift.", translation: "这个箱子太重，搬不起来。" },
  "be responsible for": { sentence: "We are responsible for our choices.", translation: "我们要为自己的选择负责。" },
  "tie ... to ...": { sentence: "Do not tie your happiness to money.", translation: "不要把幸福系在金钱上。" },
  "as the dust settles": { sentence: "As the dust settles, the truth becomes clearer.", translation: "随着尘埃落定，真相变得更清楚。" },
  "continue to": { sentence: "She continues to practise every day.", translation: "她继续每天练习。" },
  "include ... and ...": { sentence: "The course includes reading and writing.", translation: "这门课程包括阅读和写作。" },
  "squeeze ...": { sentence: "Higher prices are squeezing families.", translation: "更高的物价正挤压家庭生活。" },
  "pave the way for": { sentence: "The discovery paved the way for new treatments.", translation: "这项发现为新疗法铺平了道路。" },
  "catch up with": { sentence: "I ran to catch up with my friends.", translation: "我跑着赶上朋友们。" },
  "until ...": {
    sentence: "We waited until the rain stopped.",
    translation: "我们一直等到雨停。"
  },
  "catch ... with ...": {
    sentence: "She caught the ball with both hands.",
    translation: "她用双手接住了球。"
  },
  "fall short of": {
    sentence: "The result fell short of our expectations.",
    translation: "这个结果没有达到我们的预期。"
  },
  "be designed to": {
    sentence: "This bridge is designed to carry heavy traffic.",
    translation: "这座桥被设计用来承载繁忙的交通。"
  },
  "become routine": {
    sentence: "Online meetings have become routine for many workers.",
    translation: "线上会议已经成为许多员工的日常。"
  },
  "both ... and ...": {
    sentence: "Reading can both teach us and entertain us.",
    translation: "阅读既能教给我们知识，也能带来乐趣。"
  },
  "start to look": {
    sentence: "The sky is starting to look dark.",
    translation: "天空开始变暗了。"
  },
  "make up": {
    sentence: "Girls make up half of the basketball team.",
    translation: "女生占篮球队的一半。"
  },
  "if ... may ...": {
    sentence: "If we leave late, we may miss the train.",
    translation: "如果出发晚了，我们可能会错过火车。"
  },
  "be less likely": {
    sentence: "Rain is less likely this afternoon.",
    translation: "今天下午下雨的可能性较小。"
  },
  "be financed by": {
    sentence: "The new library was financed by local businesses.",
    translation: "这座新图书馆由当地企业出资建设。"
  },
  "slow ... down": {
    sentence: "Heavy traffic slowed the bus down.",
    translation: "拥堵的交通使公交车慢了下来。"
  },
  "while ...": {
    sentence: "My sister enjoys drawing, while I prefer reading.",
    translation: "我姐姐喜欢画画，而我更喜欢阅读。"
  },
  "must ... and ...": {
    sentence: "We must check the facts and explain them clearly.",
    translation: "我们必须核实事实并把它们解释清楚。"
  },
  "prove that": {
    sentence: "The result proves that careful practice works.",
    translation: "这个结果证明认真练习是有效的。"
  },
  "rest on": {
    sentence: "The success of the plan rests on teamwork.",
    translation: "这项计划的成功依赖团队合作。"
  },
  "rather than": {
    sentence: "We should solve the problem rather than ignore it.",
    translation: "我们应该解决问题，而不是忽视它。"
  },
  "look for": {
    sentence: "The school is looking for a new basketball coach.",
    translation: "学校正在寻找一名新的篮球教练。"
  },
  "report directly to": {
    sentence: "The team leader reports directly to the school principal.",
    translation: "这位组长直接向校长汇报。"
  },
  "create a conflict of interest": {
    sentence: "Accepting this gift could create a conflict of interest.",
    translation: "接受这份礼物可能会造成利益冲突。"
  },
  "precisely because": {
    sentence: "We check the facts carefully precisely because the issue is important.",
    translation: "正因为这个问题很重要，我们才认真核实事实。"
  },
  "if ... should ...": {
    sentence: "If you feel unwell, you should tell a teacher.",
    translation: "如果你感到不舒服，就应该告诉老师。"
  },
  "fail to stem the flow of": {
    sentence: "The new rule failed to stem the flow of false information.",
    translation: "这项新规定未能遏制虚假信息的传播。"
  },
  "damage ... and undermine ...": {
    sentence: "Repeated lies damage trust and undermine teamwork.",
    translation: "反复撒谎会损害信任并削弱团队合作。"
  },
  "be below": {
    sentence: "The temperature is below zero today.",
    translation: "今天的气温低于零度。"
  },
  "support ... and ...": {
    sentence: "Good habits support our health and learning.",
    translation: "好习惯有助于我们的健康和学习。"
  },
  "mean fewer ... and more ...": {
    sentence: "Better planning can mean fewer mistakes and more success.",
    translation: "更好的计划可以意味着更少的错误和更多的成功。"
  },
  "may be a bigger factor": {
    sentence: "Time may be a bigger factor than money.",
    translation: "时间可能是比金钱更重要的因素。"
  },
  "make ... look ...": {
    sentence: "Bright colours make the room look larger.",
    translation: "明亮的颜色让房间显得更大。"
  },
  "have consequences for": {
    sentence: "Our daily choices have consequences for the environment.",
    translation: "我们的日常选择会对环境产生影响。"
  },
  "lead to calls for": {
    sentence: "The accident led to calls for stricter safety rules.",
    translation: "这起事故引发了制定更严格安全规则的呼声。"
  },
  "a large part of": {
    sentence: "Reading is a large part of her daily routine.",
    translation: "阅读是她日常生活的重要组成部分。"
  },
  "too ... to ...": {
    sentence: "The box is too heavy to carry alone.",
    translation: "这个箱子太重了，一个人搬不动。"
  },
  "choose whether to ... or ...": {
    sentence: "We must choose whether to wait or leave now.",
    translation: "我们必须选择是继续等，还是现在离开。"
  },
  "keep ... moving": {
    sentence: "Clear instructions keep the project moving.",
    translation: "清晰的指示能让项目继续推进。"
  },
  "tie ... to ...": {
    sentence: "Do not tie your happiness to one test result.",
    translation: "不要把自己的快乐与一次考试结果绑在一起。"
  },
  "admit that": {
    sentence: "He admitted that he had made a serious mistake.",
    translation: "他承认自己犯了一个严重错误。"
  },
  "form a committee to": {
    sentence: "The school formed a committee to improve student safety.",
    translation: "学校成立了一个委员会来改善学生安全。"
  },
  "turn ... into ...": {
    sentence: "They turned the old factory into a library.",
    translation: "他们把旧工厂改造成了一座图书馆。"
  },
  "depend heavily on": {
    sentence: "The village depends heavily on tourism.",
    translation: "这个村庄非常依赖旅游业。"
  },
  "highlight the risk": {
    sentence: "The accident highlighted the risk of careless driving.",
    translation: "这起事故凸显了粗心驾驶的风险。"
  },
  "both ... and ...": {
    sentence: "The course teaches both reading and writing.",
    translation: "这门课程既教阅读，也教写作。"
  },
  "replace ... with ...": {
    sentence: "We replaced the old lamp with a brighter one.",
    translation: "我们用一盏更亮的灯替换了旧灯。"
  },
  "one of the most ...": {
    sentence: "This is one of the most useful books in our library.",
    translation: "这是我们图书馆里最有用的书之一。"
  },
  "carry out": {
    sentence: "The students carried out the science experiment carefully.",
    translation: "学生们认真完成了科学实验。"
  },
  "while doing": {
    sentence: "She listened to music while doing her homework.",
    translation: "她做作业时听音乐。"
  },
  "would rather ... than ...": {
    sentence: "I would rather walk than wait for the bus.",
    translation: "我宁愿走路，也不愿等公交车。"
  },
  "distance oneself from": {
    sentence: "She tried to distance herself from the argument.",
    translation: "她试图与这场争论拉开距离。"
  },
  "blame ... on ...": {
    sentence: "Do not blame your mistakes on other people.",
    translation: "不要把自己的错误归咎于别人。"
  },
  "allow someone to do": {
    sentence: "This card allows visitors to enter the library.",
    translation: "这张卡允许访客进入图书馆。"
  },
  "make someone look": {
    sentence: "The dark suit makes him look more confident.",
    translation: "这套深色西装让他看起来更自信。"
  },
  "ignore other problems": {
    sentence: "We cannot ignore other problems while solving this one.",
    translation: "我们不能在解决这个问题时忽视其他问题。"
  },
  "use ... to do": {
    sentence: "She used a map to find the old museum.",
    translation: "她用地图找到了那座老博物馆。"
  },
  "react calmly": {
    sentence: "Try to react calmly when something goes wrong.",
    translation: "遇到问题时，尽量冷静应对。"
  },
  "reduce the risk of": {
    sentence: "Wearing a seat belt reduces the risk of injury.",
    translation: "系安全带可以降低受伤的风险。"
  },
  "make it harder for ... to ...": {
    sentence: "Heavy rain makes it harder for drivers to see the road.",
    translation: "大雨让驾驶员更难看清道路。"
  },
  "examine ... more carefully": {
    sentence: "We need to examine the evidence more carefully.",
    translation: "我们需要更仔细地审查证据。"
  },
  "push down share prices": {
    sentence: "Weak sales may push down the company's share price.",
    translation: "销售疲软可能会压低这家公司的股价。"
  },
  "benefit from": {
    sentence: "Students can benefit from regular reading.",
    translation: "学生可以从经常阅读中受益。"
  },
  "take control of": {
    sentence: "She took control of the project after the manager left.",
    translation: "经理离开后，她接管了这个项目。"
  },
  "states that usually support": {
    sentence: "The candidate visited states that usually support the other party.",
    translation: "这位候选人访问了一些通常支持另一政党的州。"
  },
  "faster than": {
    sentence: "Prices rose faster than wages last year.",
    translation: "去年物价上涨得比工资更快。"
  },
  "make ... more difficult": {
    sentence: "The lack of time made the task more difficult.",
    translation: "时间不足让这项任务变得更难。"
  },
  "move back to": {
    sentence: "Some customers have moved back to local shops.",
    translation: "一些顾客已经重新选择当地商店。"
  },
  "decide whether to ... or ...": {
    sentence: "We need to decide whether to wait or leave now.",
    translation: "我们需要决定是等待还是现在离开。"
  },
  "shape politics": {
    sentence: "Social media can shape politics in unexpected ways.",
    translation: "社交媒体可能以意想不到的方式影响政治。"
  },
  "be worried about": {
    sentence: "Many parents are worried about online safety.",
    translation: "许多家长担心网络安全。"
  },
  "take back": {
    sentence: "The team hopes to take back the lead.",
    translation: "这支队伍希望重新取得领先。"
  },
  "face more limits": {
    sentence: "Under the new rules, companies will face more limits.",
    translation: "在新规则下，企业将面临更多限制。"
  },
  "affect who ... choose": {
    sentence: "The news may affect who voters choose as their leader.",
    translation: "这则新闻可能影响选民选择谁作为领导人。"
  },
  "face divisions": {
    sentence: "The party may face divisions after the election.",
    translation: "选举后，这个政党可能面临分裂。"
  },
  "look quieter": {
    sentence: "The streets look quieter after the holiday.",
    translation: "节日过后，街道看起来更安静了。"
  },
  "compete over": {
    sentence: "The two companies compete over new technology.",
    translation: "这两家公司围绕新技术展开竞争。"
  },
  "limit access to": {
    sentence: "The school limits access to the science lab.",
    translation: "学校限制进入科学实验室。"
  },
  "respond with": {
    sentence: "She responded with a warm smile.",
    translation: "她以温暖的微笑作为回应。"
  },
  "without supplies": {
    sentence: "Without medical supplies, the hospital cannot help everyone.",
    translation: "没有医疗物资，这家医院无法帮助所有人。"
  },
  "work together": {
    sentence: "We can solve the problem faster if we work together.",
    translation: "如果我们共同合作，就能更快地解决问题。"
  }
};

const dateFromUrl = new URLSearchParams(window.location.search).get("date");
const rememberedDate = localStorage.getItem("beibei-translation-current-date");
let currentIssue = issues.find(issue => issue.date === dateFromUrl)
  || issues.find(issue => issue.date === rememberedDate)
  || issues[0];
let exercises = currentIssue.exercises;
let storageKey = currentIssue.storageKey;

function loadState() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey) || "{}") || {}; } catch (error) { saved = {}; }
  return {
    index: Math.min(Number(saved.index) || 0, exercises.length - 1),
    mode: saved.mode === "write" ? "write" : "learn",
    answers: saved.answers || {},
    learned: saved.learned || {},
    ratings: saved.ratings || {}
  };
}

let state = loadState();

const elements = {
  issuePicker: document.querySelector("#issue-picker"),
  issueLabel: document.querySelector("#issue-label"),
  issueTitle: document.querySelector("#issue-title"),
  issueSummary: document.querySelector("#issue-summary"),
  card: document.querySelector("#exercise-card"),
  number: document.querySelector("#question-number"),
  badge: document.querySelector("#level-badge"),
  toggleFocus: document.querySelector("#toggle-focus"),
  promptLabel: document.querySelector("#prompt-label"),
  prompt: document.querySelector("#chinese-prompt"),
  translationProcess: document.querySelector("#translation-process"),
  translationProcessSteps: document.querySelector("#translation-process-steps"),
  vocabularyList: document.querySelector("#vocabulary-list"),
  studyPanel: document.querySelector("#study-panel"),
  studyAnswerWrap: document.querySelector("#study-answer-wrap"),
  studyAnswer: document.querySelector("#study-answer"),
  studySyntaxDiagram: document.querySelector("#study-syntax-diagram"),
  studySentenceAnalysis: document.querySelector("#study-sentence-analysis"),
  studyGrammarLinks: document.querySelector("#study-grammar-links"),
  studyAudio: document.querySelector("#study-audio"),
  corePhrase: document.querySelector("#core-phrase"),
  phraseMeaning: document.querySelector("#phrase-meaning"),
  coreExample: document.querySelector("#core-example"),
  coreExampleTranslation: document.querySelector("#core-example-translation"),
  toggleRememberEnglish: document.querySelector("#toggle-remember-english"),
  coverAnswer: document.querySelector("#cover-answer"),
  markLearned: document.querySelector("#mark-learned"),
  writePanel: document.querySelector("#write-panel"),
  input: document.querySelector("#student-answer"),
  hintOne: document.querySelector("#hint-one"),
  hintTwo: document.querySelector("#hint-two"),
  hintBox: document.querySelector("#hint-box"),
  showAnswer: document.querySelector("#show-answer"),
  answerPanel: document.querySelector("#answer-panel"),
  modelAnswer: document.querySelector("#model-answer"),
  answerSyntaxDiagram: document.querySelector("#answer-syntax-diagram"),
  answerSentenceAnalysis: document.querySelector("#answer-sentence-analysis"),
  answerGrammarLinks: document.querySelector("#answer-grammar-links"),
  answerAudio: document.querySelector("#answer-audio"),
  sourceLine: document.querySelector("#source-line"),
  previous: document.querySelector("#previous"),
  next: document.querySelector("#next"),
  dots: document.querySelector("#question-dots"),
  progressText: document.querySelector("#progress-text"),
  progressBar: document.querySelector("#progress-bar"),
  reset: document.querySelector("#reset-progress"),
  modeButtons: [...document.querySelectorAll("[data-mode]")]
};

let hintLevel = 0;
let activeAudioButton = null;
let activeAudioElement = null;

function setFocusMode(enabled) {
  document.body.classList.toggle("focus-mode", enabled);
  elements.toggleFocus.setAttribute("aria-pressed", String(enabled));
  elements.toggleFocus.textContent = enabled ? "☰ 显示目录" : "⤢ 专注阅读";
  localStorage.setItem("beibei-translation-focus-mode", enabled ? "1" : "0");
}

const preferredFemaleVoiceNames = [
  "Samantha",
  "Ava",
  "Allison",
  "Susan",
  "Victoria",
  "Microsoft Aria",
  "Microsoft Jenny",
  "Microsoft Michelle",
  "Microsoft Zira",
  "Google US English",
  "Karen",
  "Moira",
  "Tessa",
  "Fiona"
];

function chooseFemaleEnglishVoice(voices) {
  const englishVoices = voices.filter(voice => /^en(?:-|_)/i.test(voice.lang));
  for (const preferredName of preferredFemaleVoiceNames) {
    const voice = englishVoices.find(candidate => candidate.name.includes(preferredName));
    if (voice) return voice;
  }
  return englishVoices.find(voice => /^en(?:-|_)US$/i.test(voice.lang))
    || englishVoices[0]
    || null;
}

function resetAudioButton() {
  if (!activeAudioButton) return;
  activeAudioButton.classList.remove("is-speaking");
  activeAudioButton.textContent = activeAudioButton.dataset.idleLabel || "▶ 朗读英文";
  activeAudioButton = null;
}

function stopSpeech() {
  if (activeAudioElement) {
    activeAudioElement.pause();
    activeAudioElement.currentTime = 0;
    activeAudioElement = null;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  resetAudioButton();
}

function speakText(button, text, rate = 0.86) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) return;
  if (activeAudioButton === button) {
    stopSpeech();
    return;
  }
  stopSpeech();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  utterance.voice = chooseFemaleEnglishVoice(voices);
  activeAudioButton = button;
  button.classList.add("is-speaking");
  button.textContent = button.dataset.speakingLabel || "■ 停止朗读";
  const finish = () => {
    if (activeAudioButton === button) resetAudioButton();
  };
  utterance.addEventListener("end", finish, { once: true });
  utterance.addEventListener("error", finish, { once: true });
  window.speechSynthesis.speak(utterance);
}

function playRecordedAudio(button, audioPath, fallbackText, fallbackRate = 0.86) {
  if (activeAudioButton === button) {
    stopSpeech();
    return;
  }
  stopSpeech();
  const audio = new Audio(audioPath);
  activeAudioElement = audio;
  activeAudioButton = button;
  button.classList.add("is-speaking");
  button.textContent = button.dataset.speakingLabel || "■ 停止朗读";
  const finish = () => {
    if (activeAudioElement !== audio) return;
    activeAudioElement = null;
    resetAudioButton();
  };
  const fallback = () => {
    if (activeAudioElement !== audio) return;
    activeAudioElement = null;
    resetAudioButton();
    speakText(button, fallbackText, fallbackRate);
  };
  audio.addEventListener("ended", finish, { once: true });
  audio.addEventListener("error", fallback, { once: true });
  audio.play().catch(fallback);
}

function speakAnswer(button) {
  const audioPath = `audio/${currentIssue.date}-${String(state.index + 1).padStart(2, "0")}.mp3`;
  playRecordedAudio(button, audioPath, exercises[state.index].answer);
}

function speakVocabulary(button, text, vocabularyIndex) {
  const audioPath = `audio/${currentIssue.date}-${String(state.index + 1).padStart(2, "0")}-word-${String(vocabularyIndex + 1).padStart(2, "0")}.mp3`;
  playRecordedAudio(button, audioPath, text, 0.78);
}

function save() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function buildIssuePicker() {
  elements.issuePicker.replaceChildren();
  issues.forEach(issue => {
    const option = document.createElement("option");
    option.value = issue.date;
    option.textContent = `${issue.displayDate} · ${issue.optionTitle}`;
    elements.issuePicker.append(option);
  });
}

function showIssue(issue, updateUrl = true) {
  stopSpeech();
  save();
  currentIssue = issue;
  exercises = issue.exercises;
  storageKey = issue.storageKey;
  state = loadState();
  localStorage.setItem("beibei-translation-current-date", issue.date);
  elements.issuePicker.value = issue.date;
  elements.issueLabel.textContent = `本期来源 · ${issue.displayDate}`;
  elements.issueTitle.innerHTML = issue.title;
  elements.issueSummary.textContent = issue.summary;
  if (updateUrl) {
    const url = new URL(window.location.href);
    url.searchParams.set("date", issue.date);
    window.history.replaceState({}, "", url);
  }
  render();
}

function completedCount() {
  const collection = state.mode === "learn" ? state.learned : state.ratings;
  return exercises.filter((exercise, index) => state.mode === "learn" ? collection[index] : collection[index] === "done").length;
}

function updateProgress() {
  const complete = completedCount();
  const action = state.mode === "learn" ? "已学" : "会写";
  elements.progressText.textContent = `${action} ${complete} / ${exercises.length}`;
  elements.progressBar.style.width = `${complete / exercises.length * 100}%`;
}

function buildDots() {
  elements.dots.replaceChildren();
  exercises.forEach((exercise, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `第 ${index + 1} 句`);
    if (index === state.index) button.classList.add("current");
    const complete = state.mode === "learn" ? state.learned[index] : state.ratings[index] === "done";
    if (complete) button.classList.add("done");
    button.addEventListener("click", () => goTo(index));
    elements.dots.append(button);
  });
}

function setHint(level) {
  hintLevel = hintLevel === level ? 0 : level;
  const exercise = exercises[state.index];
  elements.hintOne.setAttribute("aria-pressed", String(hintLevel === 1));
  elements.hintTwo.setAttribute("aria-pressed", String(hintLevel === 2));
  elements.hintBox.hidden = hintLevel === 0;
  if (hintLevel === 1) elements.hintBox.textContent = exercise.keywords;
  if (hintLevel === 2) elements.hintBox.textContent = exercise.frame;
}

function renderGrammarLinks(container, links = []) {
  container.replaceChildren(...links.map(item => {
    const link = document.createElement("a");
    link.href = item.href;
    link.textContent = `${item.label} ↗`;
    link.target = "_blank";
    link.rel = "noopener";
    return link;
  }));
  container.hidden = links.length === 0;
}

function createSyntaxToken(token) {
  const element = document.createElement("span");
  element.className = `syntax-token ${token.kind || "noun"}`;
  element.textContent = token.text;
  return element;
}

function createSyntaxPart(part) {
  const node = document.createElement("div");
  node.className = `syntax-part ${part.type || ""}`.trim();
  const label = document.createElement("span");
  label.className = "syntax-part-label";
  label.textContent = `${part.mark} · ${part.label}`;
  const tokens = document.createElement("div");
  tokens.className = "syntax-token-row";
  tokens.replaceChildren(...part.tokens.map(createSyntaxToken));
  node.append(label, tokens);
  return node;
}

function renderSyntaxDiagram(container, diagram) {
  container.replaceChildren();
  if (!diagram) {
    container.hidden = true;
    return;
  }
  const header = document.createElement("div");
  header.className = "syntax-diagram-header";
  const title = document.createElement("strong");
  title.className = "syntax-diagram-title";
  title.textContent = diagram.label;
  const note = document.createElement("span");
  note.className = "syntax-diagram-note";
  note.textContent = diagram.note;
  header.append(title, note);

  const canvas = document.createElement("div");
  canvas.className = "syntax-canvas";
  const main = document.createElement("div");
  main.className = "syntax-clause main-clause";
  const mainLabel = document.createElement("span");
  mainLabel.className = "syntax-clause-label";
  mainLabel.textContent = diagram.mainLabel || "主句";
  const mainParts = document.createElement("div");
  mainParts.className = "syntax-main-parts";
  mainParts.dataset.parts = String(diagram.parts.length);
  mainParts.replaceChildren(...diagram.parts.map(createSyntaxPart));
  main.append(mainLabel, mainParts);
  canvas.append(main);

  (diagram.branches || []).forEach(branch => {
    const connector = document.createElement("div");
    connector.className = `syntax-branch-connector ${branch.kind || "embedded"}`;
    connector.setAttribute("aria-hidden", "true");
    const nested = document.createElement("div");
    nested.className = `syntax-clause nested-clause ${branch.kind || "embedded"}`;
    const nestedLabel = document.createElement("span");
    nestedLabel.className = "syntax-clause-label nested-label";
    nestedLabel.textContent = branch.label;
    const branchParts = document.createElement("div");
    branchParts.className = "syntax-branch-parts";
    branchParts.dataset.parts = String(branch.parts.length);
    branchParts.replaceChildren(...branch.parts.map(createSyntaxPart));
    const position = document.createElement("span");
    position.className = "syntax-position-label";
    position.textContent = branch.relation;
    nested.append(nestedLabel, branchParts, position);
    canvas.append(connector, nested);
  });
  container.append(header, canvas);
  container.hidden = false;
}

function renderTranslationProcess(process, learning) {
  const steps = process ? [
    ["先定句型", process.grammar],
    ["再选词组", process.words],
    ["最后组句", process.order]
  ] : [];
  elements.translationProcessSteps.replaceChildren(...steps.map(([title, detail], index) => {
    const step = document.createElement("div");
    step.className = "translation-process-step";
    const number = document.createElement("b");
    number.textContent = String(index + 1);
    const heading = document.createElement("strong");
    heading.textContent = title;
    const text = document.createElement("p");
    text.textContent = detail;
    step.append(number, heading, text);
    return step;
  }));
  elements.translationProcess.hidden = !learning || steps.length === 0;
}

function render() {
  stopSpeech();
  const exercise = exercises[state.index];
  const learning = state.mode === "learn";
  hintLevel = 0;
  elements.number.textContent = `${learning ? "LEARN" : "WRITE"} ${String(state.index + 1).padStart(2, "0")}`;
  elements.badge.textContent = `文章大意 ${state.index + 1} / ${exercises.length}`;
  elements.promptLabel.textContent = learning ? "先读懂中文" : "只看中文，试着写";
  elements.prompt.textContent = exercise.chinese;
  renderTranslationProcess(translationProcesses[currentIssue.date]?.[state.index], learning);
  elements.vocabularyList.replaceChildren(...exercise.vocabulary.map((item, vocabularyIndex) => {
    const entry = document.createElement("div");
    entry.className = "vocabulary-item";
    const term = document.createElement("div");
    term.className = "vocabulary-term";
    const word = document.createElement("strong");
    word.className = "vocabulary-word";
    word.textContent = item.word;
    const ipa = document.createElement("span");
    ipa.className = "vocabulary-ipa";
    ipa.textContent = item.ipa;
    const meaning = document.createElement("span");
    meaning.className = "vocabulary-meaning";
    meaning.textContent = item.meaning;
    const audio = document.createElement("button");
    audio.type = "button";
    audio.className = "vocabulary-audio";
    audio.dataset.idleLabel = "▶";
    audio.dataset.speakingLabel = "■";
    audio.textContent = audio.dataset.idleLabel;
    audio.setAttribute("aria-label", `朗读单词 ${item.word}`);
    audio.title = `朗读 ${item.word}`;
    audio.addEventListener("click", () => speakVocabulary(audio, item.word, vocabularyIndex));
    term.append(word, ipa, audio);
    entry.append(term, meaning);
    return entry;
  }));
  elements.studyAnswer.textContent = exercise.answer;
  renderSyntaxDiagram(elements.studySyntaxDiagram, exercise.syntaxDiagram);
  elements.studySentenceAnalysis.textContent = exercise.analysis || "";
  elements.studySentenceAnalysis.hidden = !exercise.analysis;
  renderGrammarLinks(elements.studyGrammarLinks, exercise.grammarLinks || []);
  elements.corePhrase.textContent = exercise.core;
  elements.phraseMeaning.textContent = exercise.meaning;
  const coreExample = coreExamples[exercise.core] || {
    sentence: exercise.answer,
    translation: exercise.chinese
  };
  elements.coreExample.textContent = coreExample?.sentence || "";
  elements.coreExampleTranslation.textContent = coreExample?.translation || "";
  elements.corePhrase.hidden = false;
  elements.coreExample.hidden = true;
  elements.coreExampleTranslation.hidden = false;
  elements.toggleRememberEnglish.hidden = false;
  elements.toggleRememberEnglish.textContent = "查看英文例句";
  elements.toggleRememberEnglish.setAttribute("aria-expanded", "false");
  elements.input.value = state.answers[state.index] || "";
  elements.modelAnswer.textContent = exercise.answer;
  renderSyntaxDiagram(elements.answerSyntaxDiagram, exercise.syntaxDiagram);
  elements.answerSentenceAnalysis.textContent = exercise.analysis || "";
  elements.answerSentenceAnalysis.hidden = !exercise.analysis;
  renderGrammarLinks(elements.answerGrammarLinks, exercise.grammarLinks || []);
  elements.sourceLine.textContent = exercise.source;
  elements.studyPanel.hidden = !learning;
  elements.writePanel.hidden = learning;
  elements.studyAnswerWrap.classList.remove("covered");
  elements.coverAnswer.textContent = "遮住英文试着说";
  elements.markLearned.textContent = state.learned[state.index] ? "这句已经学过 ✓" : "我读了两遍，记住了 ✓";
  elements.markLearned.classList.toggle("is-learned", Boolean(state.learned[state.index]));
  elements.hintBox.hidden = true;
  elements.answerPanel.hidden = true;
  elements.showAnswer.textContent = "核对答案";
  elements.hintOne.setAttribute("aria-pressed", "false");
  elements.hintTwo.setAttribute("aria-pressed", "false");
  elements.previous.disabled = state.index === 0;
  elements.next.disabled = state.index === exercises.length - 1;
  elements.modeButtons.forEach(button => button.classList.toggle("active", button.dataset.mode === state.mode));
  document.querySelectorAll("[data-rating]").forEach(button => {
    button.classList.toggle("selected", state.ratings[state.index] === button.dataset.rating);
  });
  buildDots();
  updateProgress();
  elements.card.scrollTop = 0;
}

function goTo(index) {
  if (state.mode === "write") state.answers[state.index] = elements.input.value.trim();
  state.index = Math.max(0, Math.min(index, exercises.length - 1));
  save();
  render();
}

function setMode(mode) {
  if (state.mode === "write") state.answers[state.index] = elements.input.value.trim();
  state.mode = mode;
  state.index = 0;
  save();
  render();
}

elements.modeButtons.forEach(button => button.addEventListener("click", () => setMode(button.dataset.mode)));
elements.toggleFocus.addEventListener("click", () => setFocusMode(!document.body.classList.contains("focus-mode")));
elements.studyAudio.addEventListener("click", () => speakAnswer(elements.studyAudio));
elements.answerAudio.addEventListener("click", () => speakAnswer(elements.answerAudio));
elements.issuePicker.addEventListener("change", () => {
  const issue = issues.find(item => item.date === elements.issuePicker.value);
  if (issue) showIssue(issue);
});
elements.studyAnswerWrap.addEventListener("click", () => {
  if (!elements.studyAnswerWrap.classList.contains("covered")) return;
  elements.studyAnswerWrap.classList.remove("covered");
  elements.coverAnswer.textContent = "遮住英文试着说";
});
elements.coverAnswer.addEventListener("click", () => {
  const covered = elements.studyAnswerWrap.classList.toggle("covered");
  elements.coverAnswer.textContent = covered ? "重新显示英文" : "遮住英文试着说";
});
elements.toggleRememberEnglish.addEventListener("click", () => {
  const willShow = elements.coreExample.hidden;
  elements.coreExample.hidden = !willShow;
  elements.toggleRememberEnglish.textContent = willShow ? "隐藏英文例句" : "查看英文例句";
  elements.toggleRememberEnglish.setAttribute("aria-expanded", String(willShow));
});
elements.markLearned.addEventListener("click", () => {
  state.learned[state.index] = true;
  save();
  if (state.index < exercises.length - 1) goTo(state.index + 1);
  else render();
});
elements.input.addEventListener("input", () => {
  state.answers[state.index] = elements.input.value;
  save();
});
elements.hintOne.addEventListener("click", () => setHint(1));
elements.hintTwo.addEventListener("click", () => setHint(2));
elements.showAnswer.addEventListener("click", () => {
  elements.answerPanel.hidden = !elements.answerPanel.hidden;
  elements.showAnswer.textContent = elements.answerPanel.hidden ? "核对答案" : "收起答案";
  if (!elements.answerPanel.hidden) elements.answerPanel.scrollIntoView({ block: "nearest", behavior: "smooth" });
});
elements.previous.addEventListener("click", () => goTo(state.index - 1));
elements.next.addEventListener("click", () => goTo(state.index + 1));

document.querySelectorAll("[data-rating]").forEach(button => {
  button.addEventListener("click", () => {
    state.ratings[state.index] = button.dataset.rating;
    save();
    if (button.dataset.rating === "done" && state.index < exercises.length - 1) goTo(state.index + 1);
    else render();
  });
});

elements.reset.addEventListener("click", () => {
  if (!window.confirm("确定清除这套练习的学习和默写进度吗？")) return;
  state.index = 0;
  state.mode = "learn";
  state.answers = {};
  state.learned = {};
  state.ratings = {};
  save();
  render();
});

document.addEventListener("keydown", event => {
  if (event.target === elements.input || event.target === elements.issuePicker) return;
  if (event.key === "ArrowLeft") goTo(state.index - 1);
  if (event.key === "ArrowRight") goTo(state.index + 1);
});

buildIssuePicker();
setFocusMode(localStorage.getItem("beibei-translation-focus-mode") === "1");
showIssue(currentIssue, false);
