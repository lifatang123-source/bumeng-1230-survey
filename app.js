(function () {
  const STORAGE_KEY = "bumeng_1230_pre_survey_v1";

  const QUESTIONS = [
    {
      id: "q01",
      num: "Q01",
      section: "一 · 先聊聊，你为什么想开始",
      type: "single",
      badge: "单选",
      title: "你现在走到了哪一步？",
      options: [
        "心里有点动念头，但还没开始发内容",
        "试着发过一些，总觉得不够像自己或不够好看，半途停下来了",
        "一直在发，有关注和点赞，但很少有人真正来咨询或链接我",
        "已经有自己的业务或客户，想让更多同频合适的人通过内容找到我",
        "其他，暂时说不清"
      ]
    },
    {
      id: "q02",
      num: "Q02",
      section: "一 · 先聊聊，你为什么想开始",
      type: "single",
      badge: "单选",
      title: "如果做个人 IP 能给你带来一个改变，你最盼望什么？",
      options: [
        "找回自己的节奏和主体性，拥有一份属于自己的表达和影响力",
        "让我的专业或生活积累被更多人看见、被认真对待",
        "给现有业务、门店或服务带来更同频、省心的客户",
        "尝试一份体面、不消耗自己的独立收入或第二曲线",
        "我还在探索，想先看清自己适合往哪走"
      ]
    },
    {
      id: "q03",
      num: "Q03",
      section: "一 · 先聊聊，你为什么想开始",
      type: "single",
      badge: "单选",
      title: "你在哪一步最容易停下来？",
      options: [
        "在熟人圈里很在意体面，怕拍出来显得土、用力过猛，迟迟不敢发",
        "经历和会的东西很多，但挑不出一个清晰的方向",
        "知道自己能讲什么，却想不到别人愿意停下来听的切口",
        "平时聊天很顺，一打开镜头就发僵，怎么看都别扭",
        "内容有人看，但不知道怎么让人信任并主动来问我能提供什么",
        "还没试过，想先看看重体面的女生怎么稳稳开始"
      ]
    },
    {
      id: "q04",
      num: "Q04",
      section: "二 · 找一件你可能低估了的小事",
      type: "multi",
      maxSelect: 2,
      exclusiveOption: "暂时想不到，可单选这一项",
      badge: "多选 · 最多两项",
      title: "最近有人来找你帮忙或聊心事，通常想让你做什么？",
      options: [
        "帮她拿主意、理清一团乱麻的事",
        "把一件复杂的事讲明白，或者教她避开弯路",
        "推荐信得过的好东西、方法或靠谱资源",
        "示范一个你很拿手的做法（如养生、下厨、穿搭、审美、带娃、专业技能等）",
        "听我讲一段自己走过来的相似经历",
        "暂时想不到，可单选这一项"
      ]
    },
    {
      id: "q05",
      num: "Q05",
      section: "二 · 找一件你可能低估了的小事",
      type: "text",
      optional: true,
      maxLength: 200,
      badge: "选填 · 一句话就好",
      title: "还记得她当时怎么开口问你的吗？",
      prompt:
        "如果暂时没人问过你，也可以写一句你自己走过弯路后特别想替别人回答的问题。例如：“孩子大了总觉得心里空空的，怎么找回自己的生活重心？”或者“同样做定制服务，怎么让客户一进门就信任我、不跟我硬砍价？”（请隐去真实姓名和私人信息）",
      placeholder: "写下一句原话或你想回答的问题（选填，也可直接点跳过）"
    },
    {
      id: "q06",
      num: "Q06",
      section: "二 · 找一件你可能低估了的小事",
      type: "single",
      badge: "单选",
      title: "如果把刚才这个问题讲给一个人听，你最想讲给谁？",
      options: [
        "几年前那个正在纠结的自己",
        "正在经历相似生活转折或角色变化的 35+ 女性",
        "刚入行、不想走弯路的新人",
        "平时会来问我、或我原本就想服务的同频客户",
        "心里已经有具体人选",
        "我还没想好"
      ],
      transitionNote: "先把你刚刚想到的那个人留在心里。接下来，想象她某天晚上滑手机，第一次刷到你的视频。"
    },
    {
      id: "q07",
      num: "Q07",
      section: "三 · 同样的话题，为什么她想听你讲？",
      type: "single",
      badge: "单选 · 面相",
      title: "刚认识你时，别人最常怎么形容你的第一印象？",
      options: [
        "温和、松弛，让人一见面就容易卸防亲近",
        "利落、大气，像个能压得住场、能拿主意的人",
        "安静、清醒，有分寸感，很沉得住气",
        "鲜活、有感染力，很容易让人把目光停在你身上",
        "经常有人说，第一眼的感觉和熟了之后很不一样",
        "没留意过，或者说不上来"
      ],
      insightHtml:
        "<strong>面相，原生气质。</strong> 想象把你的视频静音三秒。别人第一眼感受到的，和你希望她看见的，是同一面吗？"
    },
    {
      id: "q08",
      num: "Q08",
      section: "三 · 同样的话题，为什么她想听你讲？",
      type: "single",
      badge: "单选 · 皮相",
      title: "还是刚才那个话题，你更愿意以哪种画面让她看见你？",
      options: [
        "穿平时舒服又有质感的衣服，坐在窗边或书桌旁像朋友一样聊",
        "化好得体的妆、穿利落有轮廓的衣服，在干净空间里直接讲透判断",
        "把平时用的器物、作品或对比方案摆出来，边展示边讲取舍",
        "直接在日常真实的工作或生活现场拍给她看",
        "还没想好，很想先看同一个人换两种造型和画面，感受一下差别"
      ],
      insightHtml:
        "<strong>皮相，视觉美学。</strong> 妆发、衣服、配饰、色彩和场景都在替你说话。同一句建议，在杂乱背景里坐着讲，和在光线干净的画面里拿出一件实物来讲，你会注意到什么不同？"
    },
    {
      id: "q09",
      num: "Q09",
      section: "三 · 同样的话题，为什么她想听你讲？",
      type: "single",
      badge: "单选 · 骨相",
      title: "如果只能多讲一段自己的经历，让她记住你，你更想讲哪一段？",
      options: [
        "自己曾经走过的弯路，后来怎么清醒地改过来",
        "人生或事业两条路之间，我为什么偏偏选了这一条",
        "为了把一件事做到极致，私下钻研并真的做成了的过程",
        "一次帮身边人或客户解决具体难题的真实经历",
        "我眼下正在尝试和探索的一件新事",
        "还不确定自己身上哪段经历值得讲"
      ],
      insightHtml:
        "<strong>骨相，个人叙事。</strong> 比如同样讲“用心照顾家人”，一句是“我平时很注重饮食健康”，另一句是“孩子想吃外面卖的辣条和香干，我不放心添加剂，就自己买原料反复试了七次做出来”。哪一句让你更想听她往下讲？"
    },
    {
      id: "q10",
      num: "Q10",
      section: "四 · 这次闭门分享，你最想听懂什么？",
      type: "multi",
      maxSelect: 2,
      badge: "多选 · 最多两项",
      title: "如果 12 月 30—31 日这两晚，只挑两个问题让我彻底讲透，你会选哪两个？",
      options: [
        "35+ 重体面的女生，怎么既不打碎自己博眼球，又能被真正同频的人看见",
        "我怎么判断自己的原生风格，在镜头前既体面好看、又自然像自己",
        "我积累了很多生活或专业经验，怎么挑出一个别人爱听、能记住的标签",
        "我怎么开口讲故事、立观点，才能让人一听就信任，而不是像干巴巴念稿",
        "怎么把「欣赏我的审美、信任我的专业、向往我的人生」落成可持续的个人影响力",
        "还有别的具体问题（可在下一题写给我）"
      ]
    },
    {
      id: "q11",
      num: "Q11",
      section: "四 · 这次闭门分享，你最想听懂什么？",
      type: "text",
      optional: true,
      maxLength: 300,
      badge: "选填 · 直接问淳子",
      title: "如果我现在就坐在你对面，你最想拿自己的哪件事来问我？",
      prompt: "可以这样写——“我平时擅长／做的是＿＿＿，想影响／帮到＿＿＿，眼下最想弄明白的是＿＿＿。”",
      placeholder: "写下你最想听淳子在闭门里讲透的问题（选填，也可跳过）"
    },
    {
      id: "q12",
      num: "Q12",
      section: "四 · 这次闭门分享，你最想听懂什么？",
      type: "contact",
      optional: true,
      badge: "可选 · 优先连麦登记",
      title: "闭门分享中有现场连麦与问题拆解环节，如需优先对接可留称呼",
      prompt: "如果只希望匿名参与备课统计，这一页两项都可以直接留空，点下方提交即可。"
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
  const transitionNote = document.getElementById("transitionNote");
  const prevBtn = document.getElementById("prevBtn");
  const skipBtn = document.getElementById("skipBtn");
  const nextBtn = document.getElementById("nextBtn");

  const syncStatusBar = document.getElementById("syncStatusBar");
  const echoAudience = document.getElementById("echoAudience");
  const echoQuestionRow = document.getElementById("echoQuestionRow");
  const echoQuestion = document.getElementById("echoQuestion");
  const echoImpression = document.getElementById("echoImpression");
  const blankTopic = document.getElementById("blankTopic");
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

    if (q.transitionNote) {
      transitionNote.textContent = q.transitionNote;
      transitionNote.classList.remove("hidden");
    } else {
      transitionNote.classList.add("hidden");
    }

    prevBtn.style.visibility = state.currentIndex === 0 ? "hidden" : "visible";
    questionBody.innerHTML = "";

    if (q.type === "single") {
      renderSingle(q);
    } else if (q.type === "multi") {
      renderMulti(q);
    } else if (q.type === "text") {
      renderText(q);
    } else if (q.type === "contact") {
      renderContact(q);
    }
  }

  function renderSingle(q) {
    skipBtn.classList.add("hidden");
    const currentVal = state.answers[q.id];
    const hasAnswered = Boolean(currentVal);

    // 若已答过允许直接点下一题，否则选中后自动跳
    nextBtn.textContent = state.currentIndex === QUESTIONS.length - 1 ? "完成提交 ✦" : "下一题 →";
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
        if (q.exclusiveOption && opt === q.exclusiveOption) {
          selected = [opt];
          syncUI();
          return;
        }
        if (q.exclusiveOption && selected.includes(q.exclusiveOption)) {
          selected = selected.filter((item) => item !== q.exclusiveOption);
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

  function renderText(q) {
    skipBtn.classList.remove("hidden");
    skipBtn.textContent = "跳过此题";
    nextBtn.classList.remove("hidden");
    nextBtn.disabled = false;
    nextBtn.textContent = "下一题 →";

    const val = state.answers[q.id] || "";
    const stack = document.createElement("div");
    stack.className = "field-stack";

    const textarea = document.createElement("textarea");
    textarea.className = "editorial-textarea";
    textarea.maxLength = q.maxLength || 300;
    textarea.placeholder = q.placeholder || "";
    textarea.value = val;

    const counter = document.createElement("div");
    counter.className = "char-counter";
    counter.textContent = `${val.length} / ${q.maxLength || 300}`;

    textarea.addEventListener("input", () => {
      state.answers[q.id] = textarea.value.trim();
      counter.textContent = `${textarea.value.length} / ${q.maxLength || 300}`;
      saveLocal();
    });

    stack.appendChild(textarea);
    stack.appendChild(counter);
    questionBody.appendChild(stack);
  }

  function renderContact(q) {
    skipBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
    nextBtn.disabled = false;
    nextBtn.textContent = "完成并生成预备卡 ✦";

    const stack = document.createElement("div");
    stack.className = "field-stack";

    const group1 = document.createElement("div");
    group1.innerHTML = `<label class="field-label" for="nickInput">你的微信昵称（选填）</label>`;
    const nickInput = document.createElement("input");
    nickInput.id = "nickInput";
    nickInput.type = "text";
    nickInput.maxLength = 40;
    nickInput.className = "editorial-input";
    nickInput.placeholder = "例如：林夏（方便连麦前班主任在群里联系你）";
    nickInput.value = state.answers.q12_nickname || "";
    nickInput.addEventListener("input", () => {
      state.answers.q12_nickname = nickInput.value.trim();
      saveLocal();
    });
    group1.appendChild(nickInput);

    const group2 = document.createElement("div");
    group2.innerHTML = `<label class="field-label" for="accInput">视频号／抖音昵称（选填，没有可留空）</label>`;
    const accInput = document.createElement("input");
    accInput.id = "accInput";
    accInput.type = "text";
    accInput.maxLength = 60;
    accInput.className = "editorial-input";
    accInput.placeholder = "例如：视频号「林夏生活志」";
    accInput.value = state.answers.q12_account || "";
    accInput.addEventListener("input", () => {
      state.answers.q12_account = accInput.value.trim();
      saveLocal();
    });
    group2.appendChild(accInput);

    stack.appendChild(group1);
    stack.appendChild(group2);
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
    echoAudience.textContent = state.answers.q06 || "心里正在浮现的那个人";
    echoImpression.textContent = state.answers.q07 || "待 12.30 闭门一起看清";

    const quote = (state.answers.q05 || "").trim();
    if (quote) {
      echoQuestion.textContent = `“${quote}”`;
      echoQuestionRow.classList.remove("hidden");
      blankTopic.textContent = quote.length > 18 ? quote.slice(0, 18) + "…" : quote;
    } else {
      echoQuestionRow.classList.add("hidden");
      blankTopic.textContent = "＿＿＿＿＿＿";
    }
  }

  async function finishSurvey() {
    state.completed = true;
    saveLocal();
    renderResultCard();
    switchView(resultView);

    if (state.submitted) {
      syncStatusBar.className = "sync-status-bar success";
      syncStatusBar.textContent = "你的回答已提交给淳子团队";
      syncStatusBar.classList.remove("hidden");
      return;
    }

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
    }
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
        a.download = "捕梦商学-1230闭门听课预备卡.png";
        a.click();
        showToast("已为你保存预备卡长图");
      }
    } catch (e) {
      console.error(e);
      showToast("生成失败，可以直接手机截屏保存哦");
    } finally {
      saveCardBtn.disabled = false;
      saveCardBtn.textContent = "保存我的闭门听课预备卡（长图）";
    }
  }

  // 事件绑定
  startBtn.addEventListener("click", () => {
    const cached = loadLocal();
    if (cached && (cached.completed || cached.currentIndex > 0)) {
      resumeText.textContent = cached.completed
        ? "你之前已经完成过这份问卷，可以直接查看预备卡或重新填写。"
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
  skipBtn.addEventListener("click", () => {
    const q = QUESTIONS[state.currentIndex];
    state.answers[q.id] = "";
    saveLocal();
    goNext();
  });
  nextBtn.addEventListener("click", goNext);
  saveCardBtn.addEventListener("click", saveCardAsImage);
  closePreviewBtn.addEventListener("click", () => imagePreviewModal.classList.add("hidden"));

  restartBtn.addEventListener("click", () => {
    clearLocal();
    state = { currentIndex: 0, answers: {}, completed: false, submitted: false };
    syncStatusBar.classList.add("hidden");
    switchView(introView);
  });
})();
