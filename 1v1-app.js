(function () {
  const STORAGE_KEY = "bumeng_signature_style_1v1_20q_v1";

  const Q12_STORY_HTML = `
    <p class="ctx-eyebrow">04 · 从直播获客到私域成交</p>
    <div class="ctx-story">
      <p>我刚开播时，直播间里也只有 3 个人。</p>
      <p>后来有一个月，我播了 13 场，没花钱投流，近 300 人进了群或加了我的微信。</p>
      <p>直播是我很看重的成交场。客户能当场问出心里的顾虑，听你怎么答，再决定要不要选你。</p>
    </div>
  `;

  const Q18_COURSE_HTML = `
    <p class="ctx-eyebrow">2027 年 2 月首期 · 线下小班课</p>
    <h3 class="ctx-course-title">风格型 IP 商业小班课 · 长沙班限时价 <span class="price">¥6,980</span></h3>
    <div class="ctx-schedule-list">
      <div class="ctx-schedule-row">
        <span class="ctx-schedule-date">2 月 1 日至 3 日</span>
        <span>线上直播预习（可回放）· 每晚 19:00–20:30，共 3 节</span>
      </div>
      <div class="ctx-schedule-row">
        <span class="ctx-schedule-date">2 月 20 日（周六）</span>
        <span>个人风格塑造与镜头实战 · 09:00 签到，晚间答疑至 22:00</span>
      </div>
      <div class="ctx-schedule-row">
        <span class="ctx-schedule-date">2 月 21 日（周日）</span>
        <span>直播获客与私域成交 · 09:00–12:00、14:00–18:00（暂定）</span>
      </div>
    </div>
    <p class="ctx-course-foot">2 月 20–21 日在长沙线下上课。课程另含淳子本人 1 对 1 定位咨询及 1 个月群内支持。</p>
  `;

  const QUESTIONS = [
    {
      id: "q01",
      num: "01",
      section: "01 · 你最想为自己争取什么？",
      type: "multi",
      minSelect: 1,
      maxSelect: 3,
      badge: "最多选 3 项",
      title: "哪些身份和状态最符合现在的你？",
      options: [
        "职场人",
        "自由职业者",
        "门店或工作室主理人",
        "公司或品牌创始人",
        "专业服务者、讲师或顾问",
        "内容创作者",
        "全职照顾家庭",
        "正在探索新的职业方向",
        "在主业之外发展副业",
        "其他身份"
      ],
      quote: "每一种身份，都让你多了一种看问题的角度。"
    },
    {
      id: "q02",
      num: "02",
      section: "01 · 你最想为自己争取什么？",
      type: "multi-detailed",
      minSelect: 2,
      maxSelect: 3,
      badge: "选 2–3 项",
      title: "做个人 IP，你最希望解决哪些问题？",
      items: [
        { value: "积累数字资产｜把经验做成文章、视频或课程，让需要的人随时能找到。", title: "积累数字资产", desc: "把经验做成文章、视频或课程，让需要的人随时能找到。" },
        { value: "拥有话语权｜让我的专业判断在行业里被听见、被重视。", title: "拥有话语权", desc: "让我的专业判断在行业里被听见、被重视。" },
        { value: "拥有选择权｜自己决定做什么、和谁合作、怎样安排时间。", title: "拥有选择权", desc: "自己决定做什么、和谁合作、怎样安排时间。" },
        { value: "跟上时代｜学会用 AI 和短视频，把我的想法传递给更多人。", title: "跟上时代", desc: "学会用 AI 和短视频，把我的想法传递给更多人。" },
        { value: "开辟第二条职业曲线｜从一份副业起步，让专长带来新的事业机会。", title: "开辟第二条职业曲线", desc: "从一份副业起步，让专长带来新的事业机会。" },
        { value: "放大品牌影响力｜让更多人因为信任我，选择我的产品或服务。", title: "放大品牌影响力", desc: "让更多人因为信任我，选择我的产品或服务。" }
      ],
      quote: "想想未来三年，你最希望今天的努力，能为自己留下什么。"
    },
    {
      id: "q03",
      num: "03",
      section: "01 · 你最想为自己争取什么？",
      type: "multi",
      minSelect: 3,
      maxSelect: null,
      badge: "至少选 3 项",
      title: "三个月后，哪些变化会让你觉得这一步走对了？",
      options: [
        "我能用几句话说清自己的定位。",
        "我能自然地讲出自己的故事。",
        "我有一批想拍的选题。",
        "镜头里的我越来越像自己。",
        "我有了几条自己满意的作品。",
        "我找到了适合自己的产品方向。",
        "我认识了愿意一起做事的伙伴。",
        "有更多人了解我的专业和品牌。"
      ],
      quote: "你选中的每一项，都可以成为接下来三个月看得见的进步。"
    },
    {
      id: "q04",
      num: "04",
      section: "02 · 从你的积累里，找到个人风格",
      type: "multi",
      minSelect: 2,
      maxSelect: 3,
      badge: "选 2–3 项",
      title: "这些年沉淀下来的能力里，哪些最能为你带来复利？",
      options: [
        "看出问题的关键，帮人做选择",
        "把复杂的事讲明白、教给别人",
        "听懂别人没说出口的顾虑",
        "用专业技能解决具体问题",
        "把做过的事总结成一套方法",
        "凭审美和经验选品、做搭配",
        "带团队，把产品或服务做好",
        "经营长期关系，积累信任和口碑",
        "适应变化，在新环境里学会新本领"
      ],
      quote: "想想哪些事，你从前要花很久才能做好，今天已经做得很从容。"
    },
    {
      id: "q05",
      num: "05",
      section: "02 · 从你的积累里，找到个人风格",
      type: "multi",
      minSelect: 1,
      maxSelect: 2,
      badge: "最多选 2 项",
      title: "面相气质｜看自己的生活照，你觉得哪种气质最像你？",
      options: [
        "温柔亲切，笑起来让人放松",
        "明艳大方，很有感染力",
        "清爽自然，给人松弛感",
        "沉静知性，眼神很笃定",
        "轮廓利落，看起来很有气场",
        "灵动俏皮，表情很生动"
      ],
      quote: "先看看自然流露的神情。也许一个笑容、一个眼神，就是你最有辨识度的地方。"
    },
    {
      id: "q06",
      num: "06",
      section: "02 · 从你的积累里，找到个人风格",
      type: "multi-detailed",
      minSelect: 1,
      maxSelect: 2,
      badge: "最多选 2 项",
      title: "皮相质感｜拍视频、开直播时，你更喜欢哪种穿搭？",
      items: [
        { value: "老钱风｜米白针织衫配驼色长裤，低调、从容。", title: "老钱风", desc: "米白针织衫配驼色长裤，低调、从容。" },
        { value: "繁荣主义｜丝绒长裙配醒目的珠宝，华丽、有分量。", title: "繁荣主义", desc: "丝绒长裙配醒目的珠宝，华丽、有分量。" },
        { value: "东方贵气｜中式立领上衣配一对玉耳坠，端庄、雅致。", title: "东方贵气", desc: "中式立领上衣配一对玉耳坠，端庄、雅致。" },
        { value: "冷都女｜黑白灰搭配，线条简洁，清冷又利落。", title: "冷都女", desc: "黑白灰搭配，线条简洁，清冷又利落。" },
        { value: "暖都女｜浅色开衫配半裙，温柔、知性，有亲和力。", title: "暖都女", desc: "浅色开衫配半裙，温柔、知性，有亲和力。" },
        { value: "大女主风｜肩线挺括的西装配阔腿裤，干练、有气场。", title: "大女主风", desc: "肩线挺括的西装配阔腿裤，干练、有气场。" },
        { value: "知识分子风｜衬衫外搭一件薄毛衣，安静、有书卷气。", title: "知识分子风", desc: "衬衫外搭一件薄毛衣，安静、有书卷气。" },
        { value: "意式明艳风｜一袭红裙配金色耳环，明艳、自信。", title: "意式明艳风", desc: "一袭红裙配金色耳环，明艳、自信。" },
        { value: "法式松弛风｜白衬衫随意挽起袖口，搭一条牛仔裤，轻松、自在。", title: "法式松弛风", desc: "白衬衫随意挽起袖口，搭一条牛仔裤，轻松、自在。" }
      ],
      quote: "出镜时，留一个让人记得住的细节就好。可以是衬衫的颜色，也可以是一对耳环。"
    },
    {
      id: "q07",
      num: "07",
      section: "02 · 从你的积累里，找到个人风格",
      type: "multi",
      minSelect: 1,
      maxSelect: 3,
      badge: "最多选 3 项",
      title: "骨相叙事｜哪些经历塑造了今天的你，值得讲给大家听？",
      options: [
        "从生疏到熟练，我是怎样练出一项本事的",
        "走过一段弯路，我后来找到了什么好办法",
        "面对一次重要选择，我是怎么为自己拿主意的",
        "生活发生变化后，我怎样找回自己的节奏",
        "一件坚持了很久的小事，怎样慢慢改变了我",
        "做项目或打造品牌时，我坚持了哪些标准",
        "我用自己的经验，帮另一个人做成了一件事",
        "我正在尝试的新方向，和一路上的真实感受"
      ],
      quote: "讲到你做决定的那一刻，多说一句为什么。别人就能从故事里听见你的主张。"
    },
    {
      id: "q08",
      num: "08",
      section: "02 · 从你的积累里，找到个人风格",
      type: "multi",
      minSelect: 1,
      maxSelect: 3,
      badge: "最多选 3 项",
      title: "你希望别人看完你的视频，记住你哪一面？",
      options: [
        "我有自己的主张，敢说真话",
        "我能把复杂的事讲得简单明白",
        "我懂得倾听，能给人力量",
        "我的审美和生活方式让人向往",
        "我做事有标准，值得信赖",
        "我的经历让人觉得「我也可以」"
      ],
      quote: "从你最想被记住的那一面出发，再来选画面、挑故事，你的风格就有了方向。"
    },
    {
      id: "q09",
      num: "09",
      section: "03 · 短视频里，怎样表达最像你？",
      type: "single-detailed",
      badge: "单选",
      title: "做短视频，你目前最接近哪个阶段？",
      prompt: "如果有几项都符合，就按你眼下最想实现的结果来选。",
      items: [
        { value: "还没开拍｜刚开始了解，或还没敢出镜，想先拍出第一条视频。", title: "还没开拍", desc: "刚开始了解，或还没敢出镜，想先拍出第一条视频。" },
        { value: "拍过，数据不理想｜正在熟悉镜头，想提高视频的播放量和互动量。", title: "拍过，数据不理想", desc: "正在熟悉镜头，想提高视频的播放量和互动量。" },
        { value: "出过一两条爆款｜后续表现不稳定，想弄清上次做对了什么，下一条怎么拍。", title: "出过一两条爆款", desc: "后续表现不稳定，想弄清上次做对了什么，下一条怎么拍。" },
        { value: "有流量，没获客｜视频有人看，想让真正需要我的人看完后主动来咨询。", title: "有流量，没获客", desc: "视频有人看，想让真正需要我的人看完后主动来咨询。" },
        { value: "已经稳定更新｜有了自己的创作节奏，想扩大影响力，吸引更多客户。", title: "已经稳定更新", desc: "有了自己的创作节奏，想扩大影响力，吸引更多客户。" }
      ],
      quote: "想让人留下来，先看开头。想让人来咨询，先看这条视频回答了客户的哪个问题。"
    },
    {
      id: "q10",
      num: "10",
      section: "03 · 短视频里，怎样表达最像你？",
      type: "multi-detailed",
      minSelect: 1,
      maxSelect: 3,
      badge: "最多选 3 项",
      title: "做短视频，你最想先学会哪几件事？",
      items: [
        { value: "拍摄｜用一部手机，把自己拍得自然、有质感。", title: "拍摄", desc: "用一部手机，把自己拍得自然、有质感。" },
        { value: "脚本｜把脑子里的想法写成口播稿，说出来还是自己的口吻。", title: "脚本", desc: "把脑子里的想法写成口播稿，说出来还是自己的口吻。" },
        { value: "选题｜从平常的工作和生活里，找到值得拍的内容。", title: "选题", desc: "从平常的工作和生活里，找到值得拍的内容。" },
        { value: "镜头表达｜面对镜头，也能像跟朋友聊天一样自在。", title: "镜头表达", desc: "面对镜头，也能像跟朋友聊天一样自在。" },
        { value: "剪辑｜把零散的画面剪成一条完整、流畅的视频。", title: "剪辑", desc: "把零散的画面剪成一条完整、流畅的视频。" },
        { value: "持续创作｜找到适合自己生活节奏的更新方式。", title: "持续创作", desc: "找到适合自己生活节奏的更新方式。" }
      ],
      quote: "课上我们会从你的经历里选题，把想法写成稿，再对着镜头试讲、调整。"
    },
    {
      id: "q11",
      num: "11",
      section: "03 · 短视频里，怎样表达最像你？",
      type: "multi",
      minSelect: 1,
      maxSelect: 2,
      badge: "最多选 2 项",
      title: "哪种拍法让你觉得「这个我也想试试」？",
      options: [
        "像聊天一样对着镜头讲",
        "有人提问，我来回答",
        "一边做，一边示范讲解",
        "先拍日常画面，再配上自己的声音",
        "和朋友或同行聊一个话题",
        "用照片、字幕和音乐讲故事"
      ],
      quote: "同一件事，换一种拍法，表达就会不一样。你说得自在，别人也听得进去。"
    },
    {
      id: "q12",
      num: "12",
      section: "04 · 从直播获客到私域成交",
      type: "multi",
      minSelect: 1,
      maxSelect: 3,
      badge: "最多选 3 项",
      contextHtml: Q12_STORY_HTML,
      title: "直播｜一想到自己开播，哪些事最让你心里没底？",
      options: [
        "怕一开播就紧张，脑子一片空白。",
        "怕被熟人刷到，在意他们怎么看我。",
        "不知道聊什么，担心几分钟就把话说完了。",
        "怕直播间人少、没人回应，冷场了不知道怎么接。",
        "拿不准一场直播的节奏，什么时候讲内容，什么时候互动？",
        "不清楚直播间的流量从哪儿来，怎样吸引合适的人进来？",
        "担心观众进来就划走，开场怎么讲，大家才愿意多听一会儿？",
        "怕一讲产品就像在推销，怎么自然地引导大家来咨询？",
        "开播对我来说挺自然，想让每场直播都能带来更多咨询。"
      ],
      quote: "从一个你熟悉的问题开场。课上我们一起练习，怎么接住观众的提问，自然地聊到服务。"
    },
    {
      id: "q13",
      num: "13",
      section: "04 · 从直播获客到私域成交",
      type: "multi",
      minSelect: 1,
      maxSelect: 3,
      badge: "最多选 3 项",
      title: "从发朋友圈到私聊成交，你最想解决哪些问题？",
      options: [
        "还没有客户案例，发些什么能让人看到我的专业？",
        "想发自己的产品或服务，又怕熟人觉得我在刷屏卖货。",
        "怎么把服务前后的变化讲清楚，又能保护客户的隐私？",
        "怎样让看完朋友圈的人，愿意主动找我聊聊？",
        "对方一上来就问「多少钱」，我怎么问出她真正的需要？",
        "报价时怕说高了吓退对方，说低了又委屈自己。",
        "对方说「我再想想」，怎么跟进才自然、得体？"
      ],
      quote: "朋友圈里，讲清楚你怎样解决一个问题。私聊时，先听她想改变什么，再谈方案和报价。"
    },
    {
      id: "q14",
      num: "14",
      section: "04 · 从直播获客到私域成交",
      type: "multi",
      minSelect: 1,
      maxSelect: 3,
      badge: "最多选 3 项",
      title: "你想通过个人 IP 发展哪些业务？",
      options: [
        "让更多人了解和选择我已有的产品、门店或品牌。",
        "发挥专业所长，做一对一咨询、定制服务或项目合作。",
        "分享我的方法，开设课程、读书会、工作坊或成长社群。",
        "用我的眼光做选品、团购或带货。",
        "和我欣赏的品牌、创作者一起做产品或内容。",
        "先积累作品和口碑，再决定适合自己的方向。"
      ],
      quote: "你会做的事，可以做成服务。你能讲明白的方法，也可以教给别人。"
    },
    {
      id: "q15",
      num: "15",
      section: "04 · 从直播获客到私域成交",
      type: "multi",
      minSelect: 1,
      maxSelect: 3,
      badge: "最多选 3 项",
      title: "如果可以自己安排，你最向往怎样的工作状态？",
      options: [
        "自己安排时间，兼顾事业与生活",
        "在喜欢的城市灵活工作",
        "能选择合拍的客户和伙伴",
        "靠专业和口碑，拥有定价权",
        "让好作品持续创造价值",
        "有团队分工，专注自己擅长的事",
        "工作有成就感，也有自己的私人空间"
      ],
      quote: "先看清想过怎样的生活，再决定要把事业做成什么样。"
    },
    {
      id: "q16",
      num: "16",
      section: "05 · 你想为自己做成什么？",
      type: "single",
      badge: "单选",
      title: "这次一对一，你最想带走哪一个答案？",
      options: [
        "我的哪项优势最值得放大？",
        "怎样把我的专长发展成副业？",
        "哪种出镜风格更适合我？",
        "哪些经历能让人记住我、信任我？",
        "怎么讲我和品牌的故事？",
        "我的专长能做成哪些产品或服务？",
        "直播怎么开场、留人、引出咨询？",
        "从朋友圈到私聊，怎么自然成交？"
      ],
      quote: "我会结合你的经历，告诉你我最看好哪个方向，以及我这样判断的理由。"
    },
    {
      id: "q17",
      num: "17",
      section: "05 · 你想为自己做成什么？",
      type: "multi",
      minSelect: 1,
      maxSelect: 3,
      badge: "最多选 3 项",
      title: "关于个人 IP 定位，哪些困惑最贴近你现在的情况？",
      options: [
        "方向太多，拿不准该先选哪一个。",
        "想转型，拿不准哪些积累还能用。",
        "做的事和同行很像，想找出独特之处。",
        "有专长，还没想清最适合服务谁。",
        "经历不少，讲起来却像在念履历。",
        "能讲好产品，却很少讲我自己。",
        "想把热爱的事做成长期的收入来源。",
        "已有定位，想看它是否还适合我。"
      ],
      quote: "你可以有很多面，定位只是帮你决定，先让世界看见你的哪一面。"
    },
    {
      id: "q18",
      num: "18",
      section: "05 · 你想为自己做成什么？",
      type: "multi",
      minSelect: 3,
      maxSelect: null,
      badge: "至少选 3 项",
      contextHtml: Q18_COURSE_HTML,
      title: "通过这次课程，你最想带走哪些成果？",
      options: [
        "一份个人 IP 定位方案，明确我的优势、目标客户和方向。",
        "一份个人 IP 叙事文档，串起我的关键经历、观点和故事。",
        "9 个从我的生活、专业和业务里提炼出来的短视频选题。",
        "3 条置顶口播稿，讲个人故事、专业观点和客户案例。",
        "一份适合我的形象拍摄方案，定好妆发、穿搭、布景和机位。",
        "一个专属 AI 智能体，能用我的故事和素材帮我选题、改稿。",
        "一个适合我的产品或服务方向，想清楚提供什么、怎么定价。",
        "一套从直播答疑到私域成交的方法，学会用朋友圈和私聊讲清服务价值。"
      ],
      quote: "先定方向，梳理个人故事，再选题、写稿，逐步找到适合自己的产品。"
    },
    {
      id: "q19",
      num: "19",
      section: "05 · 你想为自己做成什么？",
      type: "multi",
      minSelect: 1,
      maxSelect: 3,
      badge: "最多选 3 项",
      title: "填到这里，哪些发现让你对自己更有信心？",
      options: [
        "我有越用越值钱的本事。",
        "我的经历里有值得讲的故事。",
        "我做事的标准就是我的风格。",
        "我找到了想尝试的表达方式。",
        "我更清楚自己想通过 IP 获得什么。",
        "我愿意在尝试中慢慢找到答案。"
      ],
      quote: "时间和经验，是一个人最大的复利。"
    },
    {
      id: "q20",
      num: "20",
      section: "05 · 你想为自己做成什么？",
      type: "final",
      badge: "开放题 · 必答",
      title: "关于个人 IP 或这次课程，你最想问我什么？",
      prompt: "像给我发微信一样，写下你最想弄明白的那件事。我们见面时就从这里聊起。 —— 淳子"
    }
  ];

  window.QUESTIONS_1V1 = QUESTIONS;

  let state = {
    currentIndex: 0,
    answers: {},
    completed: false,
    submitted: false
  };

  // DOM
  const introView = document.getElementById("introView");
  const quizView = document.getElementById("quizView");
  const resultView = document.getElementById("resultView");

  const startBtn = document.getElementById("startBtn");
  const sectionTag = document.getElementById("sectionTag");
  const progressCount = document.getElementById("progressCount");
  const progressFill = document.getElementById("progressFill");
  const contextBanner = document.getElementById("contextBanner");
  const questionNumber = document.getElementById("questionNumber");
  const questionTypeBadge = document.getElementById("questionTypeBadge");
  const selectedCounter = document.getElementById("selectedCounter");
  const questionTitle = document.getElementById("questionTitle");
  const questionPrompt = document.getElementById("questionPrompt");
  const questionBody = document.getElementById("questionBody");
  const insightNote = document.getElementById("insightNote");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  const syncStatusBar = document.getElementById("syncStatusBar");
  const retryRow = document.getElementById("retryRow");
  const retrySubmitBtn = document.getElementById("retrySubmitBtn");

  const echoIdentity = document.getElementById("echoIdentity");
  const echoGoal = document.getElementById("echoGoal");
  const echoStyle = document.getElementById("echoStyle");
  const echoBlocker = document.getElementById("echoBlocker");
  const echoOneAnswer = document.getElementById("echoOneAnswer");
  const echoCourse = document.getElementById("echoCourse");
  const echoMessage = document.getElementById("echoMessage");

  const saveCardBtn = document.getElementById("saveCardBtn");
  const copyTextBtn = document.getElementById("copyTextBtn");
  const editAnswersBtn = document.getElementById("editAnswersBtn");

  const resumeModal = document.getElementById("resumeModal");
  const resumeText = document.getElementById("resumeText");
  const resumeContinueBtn = document.getElementById("resumeContinueBtn");
  const resumeRestartBtn = document.getElementById("resumeRestartBtn");

  const imagePreviewModal = document.getElementById("imagePreviewModal");
  const previewImg = document.getElementById("previewImg");
  const closePreviewBtn = document.getElementById("closePreviewBtn");
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => toastEl.classList.add("hidden"), 2200);
  }

  function saveLocal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function clearLocal() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }

  function switchView(target) {
    [introView, quizView, resultView].forEach((v) => v.classList.remove("active"));
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function formatSelectionStatus(count, minS, maxS) {
    if (minS && maxS && minS > 1) return `已选 ${count}（需选 ${minS}–${maxS} 项）`;
    if (minS && minS > 1 && !maxS) return `已选 ${count}（至少选 ${minS} 项）`;
    if (maxS) return `已选 ${count} / 最多 ${maxS} 项`;
    return `已选 ${count} 项`;
  }

  function renderQuestion() {
    const q = QUESTIONS[state.currentIndex];
    const total = QUESTIONS.length;
    const idx1 = state.currentIndex + 1;

    sectionTag.textContent = q.section;
    progressCount.textContent = `${String(idx1).padStart(2, "0")} / ${total}`;
    progressFill.style.width = `${(idx1 / total) * 100}%`;

    if (q.contextHtml) {
      contextBanner.innerHTML = q.contextHtml;
      contextBanner.classList.remove("hidden");
    } else {
      contextBanner.innerHTML = "";
      contextBanner.classList.add("hidden");
    }

    questionNumber.textContent = q.num;
    questionTypeBadge.textContent = q.badge;
    selectedCounter.classList.add("hidden");
    questionTitle.textContent = q.title;

    if (q.prompt) {
      questionPrompt.textContent = q.prompt;
      questionPrompt.classList.remove("hidden");
    } else {
      questionPrompt.classList.add("hidden");
    }

    if (q.quote) {
      insightNote.textContent = q.quote;
      insightNote.classList.remove("hidden");
    } else {
      insightNote.classList.add("hidden");
    }

    prevBtn.textContent = state.currentIndex === 0 ? "← 返回封面" : "← 上一题";
    questionBody.innerHTML = "";

    if (q.type === "single") {
      renderSingle(q);
    } else if (q.type === "single-detailed") {
      renderSingleDetailed(q);
    } else if (q.type === "multi") {
      renderMulti(q);
    } else if (q.type === "multi-detailed") {
      renderMultiDetailed(q);
    } else if (q.type === "final") {
      renderFinal();
    }
  }

  function renderSingle(q) {
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = "下一题 →";
    let current = state.answers[q.id] || "";
    nextBtn.disabled = !current;

    const listEl = document.createElement("div");
    listEl.className = "options-list";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn" + (current === opt ? " selected" : "");
      btn.innerHTML = `<span class="option-marker"></span><span class="option-text">${opt}</span>`;
      btn.addEventListener("click", () => {
        current = opt;
        state.answers[q.id] = opt;
        listEl.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        nextBtn.disabled = false;
        saveLocal();
      });
      listEl.appendChild(btn);
    });
    questionBody.appendChild(listEl);
  }

  function renderSingleDetailed(q) {
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = "下一题 →";
    let current = state.answers[q.id] || "";
    nextBtn.disabled = !current;

    const listEl = document.createElement("div");
    listEl.className = "options-list";

    q.items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn" + (current === item.value ? " selected" : "");
      btn.innerHTML = `<span class="option-marker"></span><span class="option-text-col"><span class="option-main">${item.title}</span><span class="option-desc">${item.desc}</span></span>`;
      btn.addEventListener("click", () => {
        current = item.value;
        state.answers[q.id] = item.value;
        listEl.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        nextBtn.disabled = false;
        saveLocal();
      });
      listEl.appendChild(btn);
    });
    questionBody.appendChild(listEl);
  }

  function renderMulti(q) {
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = "下一题 →";
    const minS = q.minSelect || 1;
    const maxS = q.maxSelect || null;
    let selected = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];

    const listEl = document.createElement("div");
    listEl.className = "options-list";

    const syncUI = () => {
      listEl.querySelectorAll(".option-btn").forEach((btn) => {
        btn.classList.toggle("selected", selected.includes(btn.dataset.val));
      });
      state.answers[q.id] = selected;
      selectedCounter.textContent = formatSelectionStatus(selected.length, minS, maxS);
      selectedCounter.classList.remove("hidden");
      nextBtn.disabled = selected.length < minS;
      saveLocal();
    };

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn multi" + (selected.includes(opt) ? " selected" : "");
      btn.dataset.val = opt;
      btn.innerHTML = `<span class="option-marker">✓</span><span class="option-text">${opt}</span>`;
      btn.addEventListener("click", () => {
        if (selected.includes(opt)) {
          selected = selected.filter((v) => v !== opt);
          syncUI();
          return;
        }
        if (maxS && selected.length >= maxS) {
          showToast(`这道题最多选择 ${maxS} 项哦`);
          return;
        }
        selected.push(opt);
        syncUI();
      });
      listEl.appendChild(btn);
    });

    questionBody.appendChild(listEl);
    syncUI();
  }

  function renderMultiDetailed(q) {
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = "下一题 →";
    const minS = q.minSelect || 1;
    const maxS = q.maxSelect || null;
    let selected = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];

    const listEl = document.createElement("div");
    listEl.className = "options-list";

    const syncUI = () => {
      listEl.querySelectorAll(".option-btn").forEach((btn) => {
        btn.classList.toggle("selected", selected.includes(btn.dataset.val));
      });
      state.answers[q.id] = selected;
      selectedCounter.textContent = formatSelectionStatus(selected.length, minS, maxS);
      selectedCounter.classList.remove("hidden");
      nextBtn.disabled = selected.length < minS;
      saveLocal();
    };

    q.items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn multi" + (selected.includes(item.value) ? " selected" : "");
      btn.dataset.val = item.value;
      btn.innerHTML = `<span class="option-marker">✓</span><span class="option-text-col"><span class="option-main">${item.title}</span><span class="option-desc">${item.desc}</span></span>`;
      btn.addEventListener("click", () => {
        if (selected.includes(item.value)) {
          selected = selected.filter((v) => v !== item.value);
          syncUI();
          return;
        }
        if (maxS && selected.length >= maxS) {
          showToast(`这道题最多选择 ${maxS} 项哦`);
          return;
        }
        selected.push(item.value);
        syncUI();
      });
      listEl.appendChild(btn);
    });

    questionBody.appendChild(listEl);
    syncUI();
  }

  function renderFinal() {
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = "提交并生成 1v1 档案卡 ◆";

    const stack = document.createElement("div");
    stack.className = "field-stack";

    const nickGroup = document.createElement("div");
    nickGroup.innerHTML = `<label class="field-label" for="nickInput">你的微信昵称（必填，方便淳子一对一前对应你的档期）</label>`;
    const nickInput = document.createElement("input");
    nickInput.id = "nickInput";
    nickInput.type = "text";
    nickInput.maxLength = 40;
    nickInput.className = "editorial-input";
    nickInput.placeholder = "请填写你加助理 Mia 时的微信名，例如：璇儿、咔咔檬";
    nickInput.value = state.answers.wechat_nickname || "";
    nickGroup.appendChild(nickInput);

    const qGroup = document.createElement("div");
    qGroup.innerHTML = `<label class="field-label" for="finalMsgInput">写下你最想问淳子的话（必填）</label>`;
    const textarea = document.createElement("textarea");
    textarea.id = "finalMsgInput";
    textarea.className = "editorial-textarea";
    textarea.maxLength = 800;
    textarea.placeholder = "像给我发微信一样，写下你最想弄明白的那件事。我们见面时就从这里聊起…";
    textarea.value = state.answers.q20 || "";
    qGroup.appendChild(textarea);

    const sync = () => {
      const nick = nickInput.value.trim();
      const msg = textarea.value.trim();
      state.answers.wechat_nickname = nick;
      state.answers.q20 = msg;
      nextBtn.disabled = !(nick.length > 0 && msg.length > 0);
      saveLocal();
    };

    sync();
    nickInput.addEventListener("input", sync);
    textarea.addEventListener("input", sync);

    stack.appendChild(nickGroup);
    stack.appendChild(qGroup);
    questionBody.appendChild(stack);
  }

  function goNext() {
    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex += 1;
      saveLocal();
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      finishSurvey();
    }
  }

  function goPrev() {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      saveLocal();
      renderQuestion();
    } else {
      switchView(introView);
    }
  }

  function shortList(arr, max = 3) {
    if (!Array.isArray(arr) || arr.length === 0) return "";
    return arr.slice(0, max).map((s) => s.split("｜")[0].replace(/[。！？]$/, "")).join(" / ");
  }

  function renderResultCard() {
    const a = state.answers;
    const nick = a.wechat_nickname || "未填昵称";
    echoIdentity.textContent = `${nick} ｜ ${shortList(a.q01, 3) || "—"}`;
    echoGoal.textContent = [shortList(a.q02, 3), shortList(a.q03, 3)].filter(Boolean).join(" ；") || "—";

    const styleParts = [
      shortList(a.q04, 2),
      shortList(a.q05, 2),
      shortList(a.q06, 2),
      shortList(a.q07, 2)
    ].filter(Boolean);
    echoStyle.textContent = styleParts.join(" · ") || "—";

    const stage = (a.q09 || "").split("｜")[0];
    const blockerParts = [
      stage,
      shortList(a.q12, 2),
      shortList(a.q13, 2)
    ].filter(Boolean);
    echoBlocker.textContent = blockerParts.join(" ｜ ") || "—";

    echoOneAnswer.textContent = a.q16 || "—";
    echoCourse.textContent = shortList(a.q18, 4) || "—";
    echoMessage.textContent = a.q20 || "—";
  }

  function buildFullCopyText() {
    const a = state.answers;
    const lines = [
      `【Signature Style 风格型 IP · 1v1 咨询前问卷】`,
      `微信昵称：${a.wechat_nickname || "未填"}`,
      ``
    ];
    QUESTIONS.forEach((q) => {
      const val = a[q.id];
      const textVal = Array.isArray(val) ? val.join("；") : (val || "未填");
      lines.push(`${q.num}. ${q.title}`);
      lines.push(`→ ${textVal}`);
    });
    return lines.join("\n");
  }

  async function doCloudSubmit() {
    retryRow.classList.add("hidden");
    syncStatusBar.className = "sync-status-bar syncing";
    syncStatusBar.textContent = "正在为你生成 1v1 档案卡并同步给淳子团队…";
    syncStatusBar.classList.remove("hidden");

    const res = await window.Survey1v1Backend.submitResponse(state.answers);
    if (res.ok && res.mode === "cloud") {
      state.submitted = true;
      saveLocal();
      syncStatusBar.className = "sync-status-bar success";
      syncStatusBar.textContent = res.message;
    } else if (res.ok && res.mode === "preview") {
      syncStatusBar.className = "sync-status-bar preview";
      syncStatusBar.textContent = res.message;
    } else {
      syncStatusBar.className = "sync-status-bar error";
      syncStatusBar.textContent = res.message;
      retryRow.classList.remove("hidden");
    }
  }

  async function finishSurvey() {
    state.completed = true;
    renderResultCard();
    saveLocal();
    switchView(resultView);

    if (state.submitted) {
      syncStatusBar.className = "sync-status-bar success";
      syncStatusBar.textContent = "你的 1v1 咨询前问卷已安全同步给淳子团队";
      syncStatusBar.classList.remove("hidden");
      return;
    }
    await doCloudSubmit();
  }

  async function saveCardAsImage() {
    const target = document.getElementById("captureCard");
    if (!window.html2canvas) {
      showToast("可直接手机截屏保存档案卡哦");
      return;
    }
    saveCardBtn.disabled = true;
    saveCardBtn.textContent = "正在生成高清档案长图…";
    try {
      const canvas = await window.html2canvas(target, {
        scale: 2,
        backgroundColor: "#0b0b0f",
        useCORS: true
      });
      const dataUrl = canvas.toDataURL("image/png");

      const isWeChat = /MicroMessenger/i.test(navigator.userAgent);
      if (isWeChat) {
        previewImg.src = dataUrl;
        imagePreviewModal.classList.remove("hidden");
      } else {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = `风格型IP-1v1咨询档案-${state.answers.wechat_nickname || "学员"}.png`;
        a.click();
        showToast("已保存 1v1 档案长图");
      }
    } catch (e) {
      console.error(e);
      showToast("生成失败，可以直接手机截屏或点下方复制完整文字");
    } finally {
      saveCardBtn.disabled = false;
      saveCardBtn.textContent = "生成 1v1 档案长图（长按保存发给 Mia）";
    }
  }

  async function copyFullText() {
    const text = buildFullCopyText();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast("已复制全部 20 题答卷，直接粘贴发给 Mia 就好~");
        return;
      }
    } catch (_) {}
    // Fallback
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("已复制全部 20 题答卷，直接粘贴发给 Mia 就好~");
    } catch (_) {
      showToast("复制失败，请使用上方生成档案长图功能哦");
    }
    document.body.removeChild(ta);
  }

  // 事件绑定
  startBtn.addEventListener("click", () => {
    const cached = loadLocal();
    if (cached && (cached.completed || cached.currentIndex > 0)) {
      resumeText.textContent = cached.completed
        ? "你之前已经填完这份 1v1 咨询前问卷，可以直接查看档案卡或重新修改。"
        : `你上次停在第 ${cached.currentIndex + 1} 题，要接着填完吗？`;
      resumeContinueBtn.textContent = cached.completed ? "查看我的档案卡" : "接着上次继续填";
      resumeModal.classList.remove("hidden");
      return;
    }
    switchView(quizView);
    renderQuestion();
  });

  resumeContinueBtn.addEventListener("click", () => {
    const cached = loadLocal();
    resumeModal.classList.add("hidden");
    if (cached) {
      state = cached;
      if (state.completed) {
        renderResultCard();
        switchView(resultView);
      } else {
        switchView(quizView);
        renderQuestion();
      }
    }
  });

  resumeRestartBtn.addEventListener("click", () => {
    resumeModal.classList.add("hidden");
    clearLocal();
    state = { currentIndex: 0, answers: {}, completed: false, submitted: false };
    switchView(quizView);
    renderQuestion();
  });

  prevBtn.addEventListener("click", goPrev);
  nextBtn.addEventListener("click", goNext);
  retrySubmitBtn.addEventListener("click", doCloudSubmit);
  saveCardBtn.addEventListener("click", saveCardAsImage);
  copyTextBtn.addEventListener("click", copyFullText);
  closePreviewBtn.addEventListener("click", () => imagePreviewModal.classList.add("hidden"));

  editAnswersBtn.addEventListener("click", () => {
    state.submitted = false;
    state.currentIndex = 0;
    saveLocal();
    switchView(quizView);
    renderQuestion();
  });
})();
