(function () {
  const STORAGE_KEY = "bumeng_signature_style_v4_15q";

  const QUESTIONS = [
    {
      id: "q01",
      num: "01",
      section: "认识你",
      type: "text",
      badge: "填写 · 必答",
      title: "你目前所在的城市？",
      placeholder: "例如：上海、长沙、北京、深圳、海外等"
    },
    {
      id: "q02",
      num: "02",
      section: "认识你",
      type: "single",
      badge: "单选 · 必答",
      title: "你的年龄段？",
      options: [
        "25 岁以下",
        "25—34 岁",
        "35—44 岁",
        "45—54 岁",
        "55 岁及以上"
      ],
      quote: "时间和经验，是一个人最大的复利。"
    },
    {
      id: "q03",
      num: "03",
      section: "认识你",
      type: "multi",
      badge: "多选 · 必答",
      title: "你目前所在的行业及职业状态？",
      allowOther: true,
      otherPlaceholder: "请补充你的行业或职业状态",
      options: [
        "教育培训、知识付费",
        "美业、服装、形象管理",
        "医疗、健康、养生",
        "心理、情感、身心成长",
        "金融、保险、法律",
        "互联网、新媒体、电商",
        "企业管理、商业咨询",
        "实体经营、传统生意",
        "艺术、设计、文化创意",
        "中国传统文化、国学",
        "体制内、事业单位",
        "企业职员",
        "企业主、创业者",
        "自由职业者",
        "全职妈妈、家庭主妇",
        "退休、半退休",
        "其他"
      ],
      quote: "AI 时代，所有行业都值得用个人 IP 重新做一遍。"
    },
    {
      id: "q04",
      num: "04",
      section: "找到你的方向",
      type: "single",
      badge: "单选 · 必答",
      title: "你有做过个人 IP 的经验吗？",
      options: [
        "完全没有，最近开始感兴趣",
        "学习过相关课程，还没有正式开始",
        "尝试过发布作品，没有坚持下来",
        "正在持续更新，还没有明显的结果",
        "已经积累了一定的粉丝和影响力",
        "已经通过个人 IP 实现商业变现"
      ],
      quote: "今天，永远是未来十年最早的一天。"
    },
    {
      id: "q05",
      num: "05",
      section: "找到你的方向",
      type: "multi",
      badge: "多选 · 必答",
      title: "你希望自己的个人 IP 定位在哪些领域？",
      allowOther: true,
      otherPlaceholder: "请补充你希望定位的领域",
      options: [
        "女性成长、个人提升",
        "两性情感、婚姻关系",
        "心理咨询、身心疗愈",
        "玄学、星盘、塔罗",
        "中国传统文化、国学",
        "商业创业、财富成长",
        "职场发展、个人管理",
        "时尚穿搭、形象美学",
        "美容护肤、抗衰管理",
        "健康养生、运动健身",
        "家庭教育、亲子关系",
        "生活方式、品质生活",
        "艺术审美、文化创意",
        "专业知识、技能分享",
        "个人经历、人生感悟",
        "其他",
        "还没有明确方向"
      ],
      quote: "好的定位，是天赋、热爱与市场需求的交集。"
    },
    {
      id: "q06",
      num: "06",
      section: "你想影响谁",
      type: "multi",
      badge: "多选 · 必答",
      title: "你希望通过个人 IP 获得什么？",
      options: [
        "建立个人影响力和知名度",
        "拥有更多表达自己、展示自己的机会",
        "链接更优质的人脉和圈层",
        "为现有事业获得更多精准客户",
        "开辟第二职业和新的收入来源",
        "打造属于自己的品牌和事业",
        "积累长期的数字资产",
        "获得更多人生选择权和自由"
      ],
      quote: "用 IP 表达自己，有能力选择人生"
    },
    {
      id: "q07",
      num: "07",
      section: "你想影响谁",
      type: "multi-grouped",
      badge: "多选 · 必答",
      title: "你希望通过个人 IP 吸引哪些核心客群？",
      groups: [
        {
          label: "一、二、三线城市",
          items: [
            { value: "Gen Z（Z 世代）", title: "Gen Z（Z 世代）", desc: "24 岁以下，学生或初入职场，追求个性、兴趣和潮流。" },
            { value: "新锐白领", title: "新锐白领", desc: "25—35 岁，事业上升期，注重个人成长、品质与生活效率。" },
            { value: "精致妈妈", title: "精致妈妈", desc: "25—35 岁，已婚有孩，关注家庭教育、生活品质和自我提升。" },
            { value: "都市蓝领", title: "都市蓝领", desc: "25—35 岁，关注实用性、性价比和生活改善。" },
            { value: "资深中产", title: "资深中产", desc: "36—50 岁，具有一定经济积累，重视品质、服务和长期价值。" },
            { value: "都市银发", title: "都市银发", desc: "50 岁以上，退休或半退休，关注健康养生、精神生活和家庭关系。" }
          ]
        },
        {
          label: "四线及以下城市",
          items: [
            { value: "小镇青年", title: "小镇青年", desc: "35 岁及以下，关注潮流、娱乐、个人发展和消费体验。" },
            { value: "小镇中老年", title: "小镇中老年", desc: "36 岁以上，重视健康、家庭、实用性和熟人信任。" }
          ]
        },
        {
          label: "方向待定",
          items: [
            { value: "尚未明确自己的目标客群", title: "尚未明确自己的目标客群", desc: "" }
          ]
        }
      ],
      quote: "你的表达，决定了谁会向你走来。"
    },
    {
      id: "q08",
      num: "08",
      section: "你的生意与创作主场",
      type: "multi",
      badge: "多选 · 必答",
      title: "未来，你希望通过哪些方式实现个人 IP 变现？",
      options: [
        "一对一付费咨询",
        "个人专业服务",
        "知识付费、线上课程",
        "线下课程、工作坊",
        "读书会、主题沙龙",
        "付费社群、会员制",
        "私教、长期陪跑",
        "带货、好物推荐",
        "快团团、社群团购",
        "朋友圈、私域卖货",
        "品牌合作",
        "打造自己的产品或品牌",
        "为现有生意、门店引流获客",
        "资源链接、项目合作",
        "暂时还没有想清楚"
      ],
      quote: "好的商业模式，也应该成全你想要的生活。"
    },
    {
      id: "q09",
      num: "09",
      section: "你的生意与创作主场",
      type: "multi",
      grid: 2,
      badge: "多选 · 必答",
      title: "你平时最熟悉、经常使用哪些平台？",
      allowOther: true,
      otherPlaceholder: "请补充你常用的其他平台",
      options: [
        "抖音",
        "小红书",
        "微信视频号",
        "微信公众号",
        "微信朋友圈",
        "小宇宙播客",
        "B 站",
        "快手",
        "微博",
        "海外社交媒体",
        "其他"
      ]
    },
    {
      id: "q10",
      num: "10",
      section: "选择你的表达方式",
      type: "multi",
      grid: 2,
      badge: "多选 · 必答",
      title: "未来，你希望在哪些平台打造自己的个人 IP？",
      options: [
        "抖音",
        "小红书",
        "微信视频号",
        "微信公众号",
        "微信朋友圈",
        "小宇宙播客",
        "B 站",
        "快手",
        "微博",
        "海外社交媒体",
        "还不确定，希望找到适合自己的平台"
      ],
      quote: "选对平台，让你的优势被更多对的人看见。"
    },
    {
      id: "q11",
      num: "11",
      section: "选择你的表达方式",
      type: "multi",
      badge: "多选 · 必答",
      title: "你更希望通过哪种内容形式表达自己？",
      options: [
        "真人出镜、短视频口播",
        "Vlog、生活记录",
        "图文笔记、图片贴文",
        "文字卡片、观点金句",
        "公众号长文、深度写作",
        "播客、音频表达",
        "直播分享、实时互动",
        "访谈、人物对话",
        "不露脸的视频创作",
        "AI 辅助内容创作",
        "还在探索适合自己的形式"
      ],
      quote: "表达有很多种，找到最能释放你天赋的那一种。"
    },
    {
      id: "q12",
      num: "12",
      section: "发现你的原生风格",
      type: "multi",
      badge: "多选 · 必答",
      title: "你日常的穿搭更偏向哪种风格？",
      options: [
        "明艳时尚，有视觉冲击力",
        "干练利落，偏商务精英感",
        "温柔知性，优雅有女人味",
        "清冷极简，注重高级质感",
        "自然松弛，舒适有亲和力",
        "个性鲜明，有独特的审美表达",
        "风格多变，没有固定类型"
      ],
      quote: "审美，是一个人无声的自我介绍。"
    },
    {
      id: "q13",
      num: "13",
      section: "发现你的原生风格",
      type: "multi",
      badge: "多选 · 必答",
      title: "你认为自己最有潜力被放大的个人特质是什么？",
      options: [
        "外在形象与个人气质",
        "独特的审美和生活品位",
        "鲜明的个性和人格魅力",
        "多年的行业经验和专业能力",
        "丰富的人生经历和故事",
        "独特的思想、认知和判断力",
        "表达能力和情绪感染力",
        "已有的客户、人脉和圈层资源",
        "自己做出来的事业和商业成绩",
        "还没有发现自己的独特价值"
      ],
      quote: "你越是自己，越有风格。"
    },
    {
      id: "q14",
      num: "14",
      section: "2027，如何破局",
      type: "multi-detailed",
      maxSelect: 3,
      badge: "最多选 3 项 · 必答",
      title: "12 月 31 日的闭门分享，你最希望淳子重点讲到哪些内容？",
      items: [
        { value: "趋势判断：2027 年女性 IP 的新机会", title: "趋势判断", desc: "2027 年女性 IP 的新机会" },
        { value: "平台选择：小红书、视频号、抖音如何选择", title: "平台选择", desc: "小红书、视频号、抖音如何选择" },
        { value: "价值定位：找到自己的独特优势和商业价值", title: "价值定位", desc: "找到自己的独特优势和商业价值" },
        { value: "风格定位：面相气质、皮相质感、骨相叙事", title: "风格定位", desc: "面相气质、皮相质感、骨相叙事" },
        { value: "客群定位：如何吸引精准、高价值客户", title: "客群定位", desc: "如何吸引精准、高价值客户" },
        { value: "个人叙事：如何打造有辨识度的个人品牌", title: "个人叙事", desc: "如何打造有辨识度的个人品牌" },
        { value: "内容选题：如何持续创作高质量内容", title: "内容选题", desc: "如何持续创作高质量内容" },
        { value: "短视频拍摄：镜头表现力与画面高级感", title: "短视频拍摄", desc: "镜头表现力与画面高级感" },
        { value: "AI 赋能：如何用 AI 提升创作效率", title: "AI 赋能", desc: "如何用 AI 提升创作效率" },
        { value: "直播表达：如何建立直播间的吸引力和信任感", title: "直播表达", desc: "如何建立直播间的吸引力和信任感" },
        { value: "产品设计：如何把经验和能力产品化", title: "产品设计", desc: "如何把经验和能力产品化" },
        { value: "销售转化：如何实现高质量成交", title: "销售转化", desc: "如何实现高质量成交" },
        { value: "私域经营：朋友圈、社群与长期客户经营", title: "私域经营", desc: "朋友圈、社群与长期客户经营" },
        { value: "社交资本：如何通过 IP 链接优质人脉与资源", title: "社交资本", desc: "如何通过 IP 链接优质人脉与资源" }
      ],
      quote: "看清时代的方向，走出自己的路。"
    },
    {
      id: "q15",
      num: "15",
      section: "2027，如何破局",
      type: "final",
      badge: "填写 · 必答",
      title: "2027 年，如果你的个人 IP 真正做起来了，你最希望自己的生活发生什么变化？",
      prompt: "可以是收入、事业、生活方式，也可以是你一直渴望成为的那个自己。",
      quote: "别急着用今天的条件，去限制明天的想象。"
    }
  ];

  let state = {
    currentIndex: 0,
    answers: {},
    completed: false,
    submitted: false
  };

  let autoAdvanceTimer = null;

  // DOM
  const introView = document.getElementById("introView");
  const quizView = document.getElementById("quizView");
  const resultView = document.getElementById("resultView");

  const startBtn = document.getElementById("startBtn");
  const sectionTag = document.getElementById("sectionTag");
  const progressCount = document.getElementById("progressCount");
  const progressFill = document.getElementById("progressFill");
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
  const echoStage = document.getElementById("echoStage");
  const echoStyle = document.getElementById("echoStyle");
  const echoTrait = document.getElementById("echoTrait");
  const echoTopics = document.getElementById("echoTopics");
  const echoVision = document.getElementById("echoVision");
  const saveCardBtn = document.getElementById("saveCardBtn");
  const restartBtn = document.getElementById("restartBtn");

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
    toastEl._timer = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 2200);
  }

  function saveLocal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function clearLocal() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  function switchView(target) {
    [introView, quizView, resultView].forEach((v) => v.classList.remove("active"));
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function computeSegment() {
    const q04 = state.answers.q04 || "";
    if (q04 === "完全没有，最近开始感兴趣") return "未启动增量";
    return "已尝试主力";
  }

  function updateSelectedCounter(count, maxSelect) {
    if (typeof count === "number") {
      selectedCounter.textContent = maxSelect ? `已选 ${count} / ${maxSelect} 项` : `已选 ${count} 项`;
      selectedCounter.classList.remove("hidden");
    } else {
      selectedCounter.classList.add("hidden");
    }
  }

  function renderQuestion() {
    clearTimeout(autoAdvanceTimer);
    const q = QUESTIONS[state.currentIndex];
    const total = QUESTIONS.length;
    const stepStr = String(state.currentIndex + 1).padStart(2, "0");

    sectionTag.textContent = q.section;
    progressCount.textContent = `${stepStr} / ${total}`;
    progressFill.style.width = `${((state.currentIndex + 1) / total) * 100}%`;

    questionNumber.textContent = q.num;
    questionTypeBadge.textContent = q.badge;
    questionTitle.textContent = q.title;
    selectedCounter.classList.add("hidden");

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

    prevBtn.style.visibility = state.currentIndex === 0 ? "hidden" : "visible";
    questionBody.innerHTML = "";

    if (q.type === "text") {
      renderText(q);
    } else if (q.type === "single") {
      renderSingle(q);
    } else if (q.type === "multi") {
      renderMulti(q);
    } else if (q.type === "multi-grouped") {
      renderMultiGrouped(q);
    } else if (q.type === "multi-detailed") {
      renderMultiDetailed(q);
    } else if (q.type === "final") {
      renderFinal(q);
    }
  }

  function renderText(q) {
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = "下一题 →";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "editorial-input";
    input.maxLength = 60;
    input.placeholder = q.placeholder || "请填写";
    input.value = state.answers[q.id] || "";

    const sync = () => {
      const val = input.value.trim();
      state.answers[q.id] = val;
      nextBtn.disabled = val.length === 0;
      saveLocal();
    };

    sync();
    input.addEventListener("input", sync);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !nextBtn.disabled) {
        e.preventDefault();
        goNext();
      }
    });

    questionBody.appendChild(input);
  }

  function renderSingle(q) {
    const currentVal = state.answers[q.id];
    const hasAnswered = Boolean(currentVal);

    nextBtn.textContent = "下一题 →";
    if (hasAnswered) {
      nextBtn.classList.remove("hidden");
      nextBtn.disabled = false;
    } else {
      nextBtn.classList.add("hidden");
    }

    const wrap = document.createElement("div");
    wrap.className = "options-list";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn" + (currentVal === opt ? " selected" : "");
      btn.innerHTML = `<span class="option-marker">✓</span><span>${opt}</span>`;
      btn.addEventListener("click", () => {
        state.answers[q.id] = opt;
        saveLocal();
        wrap.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        clearTimeout(autoAdvanceTimer);
        autoAdvanceTimer = setTimeout(() => {
          goNext();
        }, 240);
      });
      wrap.appendChild(btn);
    });

    questionBody.appendChild(wrap);
  }

  function renderMulti(q) {
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = "下一题 →";

    let selected = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];
    const otherKey = `${q.id}_other`;

    const wrap = document.createElement("div");
    wrap.className = q.grid === 2 ? "options-grid-2" : "options-list";

    let otherWrap = null;
    let otherInput = null;

    const syncUI = () => {
      wrap.querySelectorAll(".option-btn").forEach((btn) => {
        const val = btn.dataset.val;
        btn.classList.toggle("selected", selected.includes(val));
      });
      state.answers[q.id] = selected;
      updateSelectedCounter(selected.length, q.maxSelect);

      const hasOther = q.allowOther && selected.includes("其他");
      if (otherWrap) {
        otherWrap.classList.toggle("hidden", !hasOther);
      }

      nextBtn.disabled = selected.length === 0;
      saveLocal();
    };

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn multi" + (selected.includes(opt) ? " selected" : "");
      btn.dataset.val = opt;
      btn.innerHTML = `<span class="option-marker">✓</span><span>${opt}</span>`;
      btn.addEventListener("click", () => {
        if (selected.includes(opt)) {
          selected = selected.filter((item) => item !== opt);
          syncUI();
          return;
        }
        if (q.maxSelect && selected.length >= q.maxSelect) {
          showToast(`这道题最多选择 ${q.maxSelect} 项哦`);
          return;
        }
        selected.push(opt);
        syncUI();
        if (opt === "其他" && otherInput) {
          setTimeout(() => otherInput.focus(), 60);
        }
      });
      wrap.appendChild(btn);
    });

    questionBody.appendChild(wrap);

    if (q.allowOther) {
      otherWrap = document.createElement("div");
      otherWrap.className = "other-input-wrap" + (selected.includes("其他") ? "" : " hidden");
      otherInput = document.createElement("input");
      otherInput.type = "text";
      otherInput.maxLength = 60;
      otherInput.className = "editorial-input";
      otherInput.placeholder = q.otherPlaceholder || "请补充具体内容";
      otherInput.value = state.answers[otherKey] || "";
      otherInput.addEventListener("input", () => {
        state.answers[otherKey] = otherInput.value.trim();
        saveLocal();
      });
      otherWrap.appendChild(otherInput);
      questionBody.appendChild(otherWrap);
    }

    syncUI();
  }

  function renderMultiGrouped(q) {
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = "下一题 →";

    let selected = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];

    const container = document.createElement("div");
    container.className = "option-group-wrap";

    const syncUI = () => {
      container.querySelectorAll(".option-btn").forEach((btn) => {
        const val = btn.dataset.val;
        btn.classList.toggle("selected", selected.includes(val));
      });
      state.answers[q.id] = selected;
      updateSelectedCounter(selected.length, q.maxSelect);
      nextBtn.disabled = selected.length === 0;
      saveLocal();
    };

    q.groups.forEach((grp) => {
      const grpEl = document.createElement("div");
      const titleEl = document.createElement("p");
      titleEl.className = "option-group-title";
      titleEl.textContent = grp.label;
      grpEl.appendChild(titleEl);

      const listEl = document.createElement("div");
      listEl.className = "options-list";

      grp.items.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn multi" + (selected.includes(item.value) ? " selected" : "");
        btn.dataset.val = item.value;
        btn.innerHTML = item.desc
          ? `<span class="option-marker">✓</span><span class="option-text-col"><span class="option-main">${item.title}</span><span class="option-desc">${item.desc}</span></span>`
          : `<span class="option-marker">✓</span><span class="option-main">${item.title}</span>`;
        btn.addEventListener("click", () => {
          if (selected.includes(item.value)) {
            selected = selected.filter((v) => v !== item.value);
          } else {
            selected.push(item.value);
          }
          syncUI();
        });
        listEl.appendChild(btn);
      });

      grpEl.appendChild(listEl);
      container.appendChild(grpEl);
    });

    questionBody.appendChild(container);
    syncUI();
  }

  function renderMultiDetailed(q) {
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = "下一题 →";

    let selected = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];

    const listEl = document.createElement("div");
    listEl.className = "options-list";

    const syncUI = () => {
      listEl.querySelectorAll(".option-btn").forEach((btn) => {
        const val = btn.dataset.val;
        btn.classList.toggle("selected", selected.includes(val));
      });
      state.answers[q.id] = selected;
      updateSelectedCounter(selected.length, q.maxSelect);
      nextBtn.disabled = selected.length === 0;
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
        if (q.maxSelect && selected.length >= q.maxSelect) {
          showToast(`这道题最多选择 ${q.maxSelect} 项哦`);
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
    nextBtn.textContent = "完成并生成定位卡 ◆";

    const stack = document.createElement("div");
    stack.className = "field-stack";

    const qGroup = document.createElement("div");
    qGroup.innerHTML = `<label class="field-label" for="finalVisionInput">写下你最希望发生的变化（必答）</label>`;
    const textarea = document.createElement("textarea");
    textarea.id = "finalVisionInput";
    textarea.className = "editorial-textarea";
    textarea.maxLength = 500;
    textarea.placeholder = "比如：拥有一份真正属于自己的体面事业、稳稳吸引到同频高价值客户、用自己的能力获得更大的时间与经济自由…";
    textarea.value = state.answers.q15 || "";

    const sync = () => {
      const val = textarea.value.trim();
      state.answers.q15 = val;
      nextBtn.disabled = val.length === 0;
      saveLocal();
    };

    sync();
    textarea.addEventListener("input", sync);
    qGroup.appendChild(textarea);

    const nickGroup = document.createElement("div");
    nickGroup.innerHTML = `<label class="field-label" for="nickInput">你的微信昵称 <span class="field-label-optional">（选填，方便闭门备课对应你的情况）</span></label>`;
    const nickInput = document.createElement("input");
    nickInput.id = "nickInput";
    nickInput.type = "text";
    nickInput.maxLength = 40;
    nickInput.className = "editorial-input";
    nickInput.placeholder = "例如：林夏（可留空匿名提交）";
    nickInput.value = state.answers.q15_nickname || "";
    nickInput.addEventListener("input", () => {
      state.answers.q15_nickname = nickInput.value.trim();
      saveLocal();
    });
    nickGroup.appendChild(nickInput);

    stack.appendChild(qGroup);
    stack.appendChild(nickGroup);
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
    }
  }

  function formatWithOther(arr, otherText) {
    if (!Array.isArray(arr) || arr.length === 0) return [];
    return arr.map((item) => (item === "其他" && otherText ? `其他（${otherText}）` : item));
  }

  function renderResultCard() {
    const segment = computeSegment();
    state.answers.segment = segment;

    const city = state.answers.q01 || "";
    const age = state.answers.q02 || "";
    const stage = state.answers.q04 || "准备开启个人 IP";
    const domains = formatWithOther(state.answers.q05, state.answers.q05_other);
    const styles = Array.isArray(state.answers.q12) ? state.answers.q12 : [];
    const traits = Array.isArray(state.answers.q13) ? state.answers.q13 : [];
    const topics = Array.isArray(state.answers.q14) ? state.answers.q14 : [];
    const vision = state.answers.q15 || "";

    echoStage.textContent = [city, age, stage].filter(Boolean).join(" · ");

    const domainPreview = domains.slice(0, 3).join(" / ");
    const stylePreview = styles.slice(0, 2).map((s) => s.split("，")[0]).join(" / ");
    echoStyle.textContent = [domainPreview, stylePreview].filter(Boolean).join(" ｜ ") || "待闭门一起定准";

    echoTrait.textContent = traits.slice(0, 3).join(" · ") || "待闭门一起发掘";
    echoTopics.textContent = topics.map((t) => t.split("：")[0]).join(" · ") || "12.31 闭门现场揭晓";
    echoVision.textContent = vision || "用自己的能力获得更大的自由";
  }

  async function doCloudSubmit() {
    retryRow.classList.add("hidden");
    syncStatusBar.className = "sync-status-bar syncing";
    syncStatusBar.textContent = "正在为你生成定位卡并提交给淳子团队…";
    syncStatusBar.classList.remove("hidden");

    const res = await window.SurveyBackend.submitResponse(state.answers);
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
      syncStatusBar.textContent = "你的自测结果已安全提交给淳子团队";
      syncStatusBar.classList.remove("hidden");
      return;
    }
    await doCloudSubmit();
  }

  async function saveCardAsImage() {
    const target = document.getElementById("captureCard");
    if (!window.html2canvas) {
      showToast("可直接手机截屏保存卡片哦");
      return;
    }
    saveCardBtn.disabled = true;
    saveCardBtn.textContent = "正在生成高定长图…";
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
        a.download = "风格型IP-1231定位自测卡.png";
        a.click();
        showToast("已为你保存专属定位卡长图");
      }
    } catch (e) {
      console.error(e);
      showToast("生成失败，可以直接手机截屏保存哦");
    } finally {
      saveCardBtn.disabled = false;
      saveCardBtn.textContent = "生成专属定位卡长图（长按可保存相册）";
    }
  }

  // 事件绑定
  startBtn.addEventListener("click", () => {
    const cached = loadLocal();
    if (cached && (cached.completed || cached.currentIndex > 0)) {
      resumeText.textContent = cached.completed
        ? "你之前已经完成过这份定位自测，可以直接查看定位卡或重新自测。"
        : `你上次停在第 ${cached.currentIndex + 1} 题，要接着填完吗？`;
      resumeContinueBtn.textContent = cached.completed ? "查看我的定位卡" : "接着上次继续填";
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
  closePreviewBtn.addEventListener("click", () => imagePreviewModal.classList.add("hidden"));

  restartBtn.addEventListener("click", () => {
    clearLocal();
    state = { currentIndex: 0, answers: {}, completed: false, submitted: false };
    syncStatusBar.classList.add("hidden");
    retryRow.classList.add("hidden");
    switchView(introView);
  });
})();
