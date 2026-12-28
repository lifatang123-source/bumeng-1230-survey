(function () {
  const STORAGE_KEY = "bumeng_1230_pre_survey_v2_15q";

  const UNSTARTED_OPTION = "还没正式开始，一直想做但不知道从哪下手";

  const QUESTIONS = [
    {
      id: "q01",
      num: "Q01",
      section: "一 · 现状与踩坑",
      type: "single",
      badge: "单选",
      title: "你和自媒体现在走到哪一步了？",
      options: [
        UNSTARTED_OPTION,
        "自己拍过／发过一些内容，但总觉得别扭、没起色",
        "学过不少自媒体课，道理听了一堆，落到自己身上还是做不起来",
        "花钱请人拍过／投过成本，或一直在坚持更新，但效果远不如预期"
      ]
    },
    {
      id: "q02",
      num: "Q02",
      section: "一 · 现状与踩坑",
      type: "multi",
      maxSelect: 2,
      badge: "多选 · 最多两项",
      title: "下面哪种情况最戳中你现在的真实处境？",
      options: [
        "学过不少课、买过资料，越学越乱，落到自己身上还是不会拍",
        "抄过别人的爆款文案／模板，人家 10 万+，我一讲就怪怪的、没流量",
        "花钱拍过视频或试过合作团队，结果拍出来不像自己、钱花了没效果",
        "一直老老实实讲干货，把自己做成了“免费工具人”，没人冲着我买单",
        "还没正式开拍，怕一上来瞎拍成土味视频、白费心力，想先找准方向再动"
      ]
    },
    {
      id: "q03",
      num: "Q03",
      section: "一 · 现状与踩坑",
      type: "single",
      badge: "单选",
      title: "你刷到的博主里，哪一种账号状态最让你羡慕？",
      options: [
        "不用夸张演戏、也不喊口号，淡淡聊几句就让人很信服",
        "画面干净高级、穿搭有审美，一眼看过去就觉得“她活得很通透、很值钱”",
        "观点犀利有态度，敢说真话，粉丝不是来凑热闹而是冲着她这个人来付费",
        "很有亲和力和生活质感，像身边最懂生活的厉害姐姐，让人忍不住一直追更"
      ]
    },
    {
      id: "q04",
      num: "Q04",
      section: "二 · 拆穿死穴：为什么需要风格定位",
      type: "single",
      badge: "单选",
      title: "你有没有过这种体验：学了大博主的爆款模板，结果拍出来连自己都看不下去？",
      options: [
        "太有了！照着别人拍，越拍越别扭、越不像自己",
        "还没拍，但刷到那些很火的模板就觉得太土太假，我实在下不去手",
        "照着拍过，明明讲得挺认真，但数据很差，不知道问题出在哪",
        "没抄过模板，但也不知道自己到底该怎么拍才对味"
      ],
      insightHtml:
        "很多账号起不来，不是内容不好，是「人」和「内容」没对上。内容是别人的，脸和气场是自己的——<strong>风格定位必须走在内容前面</strong>。"
    },
    {
      id: "q05",
      num: "Q05",
      section: "二 · 拆穿死穴：为什么需要风格定位",
      type: "single",
      badge: "单选",
      title: "你觉得自己拍视频，最怕出现哪种画面？",
      options: [
        "像在背稿子或念 PPT，干巴巴的，一点活人感都没有",
        "拍出来很土、用力过猛，被熟人或朋友刷到觉得怪尴尬的",
        "风格乱七八糟，今天讲这个、明天拍那个，像随手发的朋友圈",
        "明明线下挺有能力／有审美，一进镜头气质全掉了一半"
      ]
    },
    {
      id: "q06",
      num: "Q06",
      section: "二 · 拆穿死穴：为什么需要风格定位",
      type: "single",
      badge: "单选",
      title: "如果要你连续发 3 个月视频，下面哪种做法最让你扛不住？",
      options: [
        "每天追热点、找对标、改爆款标题，拼体力拼到怀疑人生",
        "为了博眼球去演夸张情绪、卖惨或制造焦虑，打心里抵触",
        "一直辛辛苦苦发干货，结果只招来同行点赞，没有精准信任",
        "拍了二三十条没正反馈，慢慢把心气耗光、直接停更"
      ],
      insightHtml:
        "追热点、做干货工具人迟早会耗干心力。只有找到属于你自己的<strong>风格定位</strong>，拍视频才不会变成演戏，每一条内容才会沉淀成越往后越值钱的<strong>数字资产</strong>。"
    },
    {
      id: "q07",
      num: "Q07",
      section: "三 · 三维风格自查：面相 · 皮相 · 骨相",
      type: "single",
      badge: "单选 · 面相①",
      title: "把你的视频静音看 3 秒，陌生人第一眼最容易觉得你是哪种人？",
      options: [
        "温和舒服，让人一见就放松，像很好聊的朋友",
        "大气利落，气场很稳，一看就像能拿主意的人",
        "清醒克制，有分寸感，自带一种高级的距离感",
        "鲜活抓眼，很有感染力，镜头前一眼就能记住",
        "总有人说，第一眼看我和熟了之后完全是两个人",
        "没注意过，也说不太清自己给人的第一印象"
      ]
    },
    {
      id: "q08",
      num: "Q08",
      section: "三 · 三维风格自查：面相 · 皮相 · 骨相",
      type: "single",
      badge: "单选 · 面相②",
      title: "如果让你讲一个话题，哪种表达最贴合你平时自然聊天的劲儿？",
      options: [
        "讲犀利判断、拆行业／人性真相，帮人点破迷糊",
        "讲审美、生活品质与个人成长，让人看着觉得高级、向往",
        "像朋友一样讲真实经历、细腻陪伴和避坑心得，让人卸下防备",
        "讲具体方法、专业经验和踩过的实战坑，帮人少走弯路"
      ],
      insightHtml:
        "<strong>面相决定你的内容。</strong> 面相大致分偏攻击型与偏呼吸型——淳子最早讲疗愈、心理学、育儿都不起号，因为自己是典型攻击型长相；一转商业、识人辨人和野心，流量完全不一样。顺着原生气场选方向，事半功倍。"
    },
    {
      id: "q09",
      num: "Q09",
      section: "三 · 三维风格自查：面相 · 皮相 · 骨相",
      type: "single",
      badge: "单选 · 皮相①",
      title: "看看你最近的衣橱或出镜照片，整体风格更接近哪种状态？",
      options: [
        "比较散，一会儿职场、一会儿温柔、一会儿居家，没有固定记忆点",
        "平时线下穿得还不错，但一上镜就被光线和背景拉低了质感",
        "总盯着自己的五官小瑕疵，越拍越焦虑，不知道怎么放大长板",
        "已经有一点个人穿衣风格，但不知道怎么和背景、妆造配成一套高级画面"
      ]
    },
    {
      id: "q10",
      num: "Q10",
      section: "三 · 三维风格自查：面相 · 皮相 · 骨相",
      type: "single",
      badge: "单选 · 皮相②",
      title: "你最希望别人在屏幕里看到的你，是哪种画面质感？",
      options: [
        "利落干净的工作室／书房场景，穿搭挺括有型，自带专业说服力",
        "自然光下的窗边、茶桌或客厅，松弛舒服又有品位，像杂志大片",
        "拿着自己的实物、作品或真实工作现场，边做边聊",
        "还没想清楚，很想先看懂自己的长板在哪、怎么穿怎么拍最出片"
      ],
      insightHtml:
        "<strong>皮相的核心是 less is more，把你的长板最大化。</strong> 眼睛好看就淡化唇色，嘴唇好看就淡化眼妆；衣橱不要今天御姐、明天少女、后天休闲——整体克制、统一、鲜明，才是真正的大美。"
    },
    {
      id: "q11",
      num: "Q11",
      section: "三 · 三维风格自查：面相 · 皮相 · 骨相",
      type: "single",
      badge: "单选 · 骨相①",
      title: "如果刷到你的人要向朋友推荐你，她现在能脱口说出什么？",
      options: [
        "说不太出来，好像只记得我的职业或身份，没什么鲜明标签",
        "只记得我发过一些干货或日常，记不住“我这个人到底有什么态度”",
        "我有很多真实经历和拿手本事，但不知道怎么讲才不啰嗦、有记忆点",
        "已经有一点个人特色，但还不够锋利，想再提纯成一眼记住的标签"
      ]
    },
    {
      id: "q12",
      num: "Q12",
      section: "三 · 三维风格自查：面相 · 皮相 · 骨相",
      type: "single",
      badge: "单选 · 骨相②",
      title: "如果要攒一份属于自己的数字资产，你最想把哪一块变成别人抄不走的壁垒？",
      options: [
        "我在专业领域或行业里攒下的真本事和判断力",
        "我在生活、审美、家庭或人生转折里沉淀下来的独特眼光与活法",
        "我自己踩过的坑、走过的弯路和真实蜕变的故事",
        "还没想明白自己最值钱的筹码在哪，很想让淳子帮我一眼拎出来"
      ],
      insightHtml:
        "<strong>骨相是最核心的维度，就是你的超强个人叙事。</strong> 鸡汤和情绪流哪怕有点赞也是没有灵魂的；只有你讲出的低谷、坚持、价值观和真实故事，才是别人拿不走、模仿不了的<strong>个人数字资产</strong>。"
    },
    {
      id: "q13",
      num: "Q13",
      section: "四 · 锁定闭门期待与连麦登记",
      type: "single",
      badge: "单选",
      title: "如果 2027 年把风格定位彻底定死了，你最想通过自媒体拿到什么结果？",
      options: [
        "做出一张拿得出手的「个人名片」，让同频对的人一眼认出我、信任我",
        "不再追热点拼体力，真正沉淀一份越往后越值钱的长期数字资产",
        "把我现有的专业、产品或业务，稳稳对接到认可我的精准客户",
        "用自己舒服又独特的表达，开辟一份体面自由的新收入"
      ]
    },
    {
      id: "q14",
      num: "Q14",
      section: "四 · 锁定闭门期待与连麦登记",
      type: "multi",
      maxSelect: 2,
      badge: "多选 · 最多两项",
      title: "12 月 30—31 日这两晚闭门分享，你最想让我彻底帮你讲透哪两件事？",
      options: [
        "怎么一眼看清自己的原生风格，不再盲目抄爆款、越拍越别扭",
        "怎么把妆造、穿搭、场景和气质统一起来，在镜头前既好看又高级",
        "怎么跳出“干货工具人”，把真实经历提炼成别人抄不走的独特标签",
        "风格定好之后，怎么用短视频和直播持续攒出属于自己的数字资产",
        "想直接看淳子现场连麦拆解真实案例，照着学底层思路"
      ]
    },
    {
      id: "q15",
      num: "Q15",
      section: "四 · 锁定闭门期待与连麦登记",
      type: "final",
      optional: true,
      badge: "选填 · 直接问淳子",
      title: "如果 30 号晚上我就坐在你对面，你最想问我哪一个具体问题？",
      prompt: "闭门现场有 1v1 连麦定位诊断名额，如果想优先被抽中拆解，可顺手留下称呼（全部选填，可直接点完成）。"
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
  const questionTitle = document.getElementById("questionTitle");
  const questionPrompt = document.getElementById("questionPrompt");
  const questionBody = document.getElementById("questionBody");
  const insightNote = document.getElementById("insightNote");
  const prevBtn = document.getElementById("prevBtn");
  const skipBtn = document.getElementById("skipBtn");
  const nextBtn = document.getElementById("nextBtn");

  const syncStatusBar = document.getElementById("syncStatusBar");
  const retryRow = document.getElementById("retryRow");
  const retrySubmitBtn = document.getElementById("retrySubmitBtn");
  const resultBadge = document.getElementById("resultBadge");
  const resultTitle = document.getElementById("resultTitle");
  const resultIntro = document.getElementById("resultIntro");
  const echoBlocker = document.getElementById("echoBlocker");
  const echoGoal = document.getElementById("echoGoal");
  const echoImpression = document.getElementById("echoImpression");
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
    const q01 = state.answers.q01 || "";
    const q02 = Array.isArray(state.answers.q02) ? state.answers.q02 : [];
    const hasTriedInQ02 = q02.some((item) => !item.startsWith("还没正式开拍"));
    if (q01 && q01 !== UNSTARTED_OPTION) return "已尝试主力";
    if (hasTriedInQ02) return "已尝试主力";
    return "未启动增量";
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

    if (q.prompt) {
      questionPrompt.textContent = q.prompt;
      questionPrompt.classList.remove("hidden");
    } else {
      questionPrompt.classList.add("hidden");
    }

    if (q.insightHtml) {
      insightNote.innerHTML = q.insightHtml;
      insightNote.classList.remove("hidden");
    } else {
      insightNote.classList.add("hidden");
    }

    prevBtn.style.visibility = state.currentIndex === 0 ? "hidden" : "visible";
    questionBody.innerHTML = "";

    if (q.type === "single") {
      renderSingle(q);
    } else if (q.type === "multi") {
      renderMulti(q);
    } else if (q.type === "final") {
      renderFinal(q);
    }
  }

  function renderSingle(q) {
    skipBtn.classList.add("hidden");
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
    skipBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = "下一题 →";

    let selected = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];
    nextBtn.disabled = selected.length === 0;

    const wrap = document.createElement("div");
    wrap.className = "options-list";

    const syncUI = () => {
      wrap.querySelectorAll(".option-btn").forEach((btn) => {
        const val = btn.dataset.val;
        btn.classList.toggle("selected", selected.includes(val));
      });
      state.answers[q.id] = selected;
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
        if (selected.length >= (q.maxSelect || 2)) {
          showToast(`这道题最多选择 ${q.maxSelect || 2} 项哦`);
          return;
        }
        selected.push(opt);
        syncUI();
      });
      wrap.appendChild(btn);
    });

    questionBody.appendChild(wrap);
  }

  function renderFinal() {
    skipBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
    nextBtn.disabled = false;
    nextBtn.textContent = "完成并生成预备卡 ✦";

    const stack = document.createElement("div");
    stack.className = "field-stack";

    const qGroup = document.createElement("div");
    qGroup.innerHTML = `<label class="field-label" for="finalQuestionInput">最想问淳子的具体问题（选填）</label>`;
    const textarea = document.createElement("textarea");
    textarea.id = "finalQuestionInput";
    textarea.className = "editorial-textarea";
    textarea.maxLength = 300;
    textarea.placeholder = "比如：我平时做的是 XX／擅长 XX，现在卡在 XX，想知道怎么定自己的风格？";
    textarea.value = state.answers.q15_question || "";
    textarea.addEventListener("input", () => {
      state.answers.q15_question = textarea.value.trim();
      saveLocal();
    });
    qGroup.appendChild(textarea);

    const nickGroup = document.createElement("div");
    nickGroup.innerHTML = `<label class="field-label" for="nickInput">你的微信昵称（选填，用于优先对接现场连麦）</label>`;
    const nickInput = document.createElement("input");
    nickInput.id = "nickInput";
    nickInput.type = "text";
    nickInput.maxLength = 40;
    nickInput.className = "editorial-input";
    nickInput.placeholder = "例如：林夏（只想匿名可直接留空）";
    nickInput.value = state.answers.q15_nickname || "";
    nickInput.addEventListener("input", () => {
      state.answers.q15_nickname = nickInput.value.trim();
      saveLocal();
    });
    nickGroup.appendChild(nickInput);

    const accGroup = document.createElement("div");
    accGroup.innerHTML = `<label class="field-label" for="accInput">视频号／抖音昵称（选填，没有可留空）</label>`;
    const accInput = document.createElement("input");
    accInput.id = "accInput";
    accInput.type = "text";
    accInput.maxLength = 60;
    accInput.className = "editorial-input";
    accInput.placeholder = "例如：视频号「林夏生活志」";
    accInput.value = state.answers.q15_account || "";
    accInput.addEventListener("input", () => {
      state.answers.q15_account = accInput.value.trim();
      saveLocal();
    });
    accGroup.appendChild(accInput);

    stack.appendChild(qGroup);
    stack.appendChild(nickGroup);
    stack.appendChild(accGroup);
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

  function renderResultCard() {
    const segment = computeSegment();
    state.answers.segment = segment;

    if (segment === "已尝试主力") {
      resultBadge.textContent = "✦ 风格定位自测完成 · 破局预备卡";
      resultTitle.textContent = "你不是没努力，是「风格定位」没找对";
      resultIntro.textContent =
        "你已经做过尝试、学过方法甚至花过钱，却始终没跑出想要的结果——你的卡点早就不在剪辑和技巧上，而在最底层的「风格定位」没立住。只要把面相、皮相、骨相一次调准，之前攒下的所有经验都会瞬间盘活，变成你的个人名片与数字资产。";
    } else {
      resultBadge.textContent = "✦ 风格定位自测完成 · 起跑预备卡";
      resultTitle.textContent = "先定对「风格定位」，跳过弯路更快起跑";
      resultIntro.textContent =
        "很多人没定好风格就盲目开拍，拍二三十条没反馈就把心力耗光了。你现在从零起步反而是好事——先把面相、皮相、骨相一次定准，不用硬演别人、不用拼体力追热点，第一条就能稳稳走出属于自己的独特路线，更快建立长期数字资产。";
    }

    const q02Arr = Array.isArray(state.answers.q02) ? state.answers.q02 : [];
    echoBlocker.textContent = q02Arr.length ? q02Arr.join("；") : "待 12.30 闭门现场拆解";
    echoGoal.textContent = state.answers.q13 || "建立独特的个人名片与长期数字资产";
    echoImpression.textContent = state.answers.q07 || "待 12.30 闭门一起看清";
  }

  async function doCloudSubmit() {
    retryRow.classList.add("hidden");
    syncStatusBar.className = "sync-status-bar syncing";
    syncStatusBar.textContent = "正在为你生成预备卡并提交给淳子团队…";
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
        backgroundColor: "#f8f5f0",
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
        a.download = "捕梦商学-1230闭门风格定位预备卡.png";
        a.click();
        showToast("已为你保存预备卡长图");
      }
    } catch (e) {
      console.error(e);
      showToast("生成失败，可以直接手机截屏保存哦");
    } finally {
      saveCardBtn.disabled = false;
      saveCardBtn.textContent = "生成预备卡长图（长按可保存相册）";
    }
  }

  // 事件绑定
  startBtn.addEventListener("click", () => {
    const cached = loadLocal();
    if (cached && (cached.completed || cached.currentIndex > 0)) {
      resumeText.textContent = cached.completed
        ? "你之前已经完成过这份自测，可以直接查看预备卡或重新自测。"
        : `你上次停在第 ${cached.currentIndex + 1} 题，要接着填完吗？`;
      resumeContinueBtn.textContent = cached.completed ? "查看我的预备卡" : "接着上次继续填";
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
