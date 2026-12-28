(function () {
  const cfg = window.APP_CONFIG || {};
  const hasConfig = Boolean(
    cfg.supabaseUrl &&
    cfg.supabasePublishableKey &&
    !cfg.supabaseUrl.includes("YOUR_PROJECT") &&
    !cfg.supabasePublishableKey.includes("YOUR_KEY")
  );

  let client = null;
  if (hasConfig && window.supabase) {
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, {
      auth: { persistSession: false, autoRefreshToken: true }
    });
  }

  let isDemoMode = false;
  let allRows = [];
  let activeChartField = "q03_blocker";
  let currentDetailRow = null;

  // DOM
  const loginView = document.getElementById("loginView");
  const dashboardView = document.getElementById("dashboardView");
  const loginForm = document.getElementById("loginForm");
  const emailInput = document.getElementById("emailInput");
  const passwordInput = document.getElementById("passwordInput");
  const loginError = document.getElementById("loginError");
  const loginBtn = document.getElementById("loginBtn");
  const demoBanner = document.getElementById("demoBanner");
  const enterDemoBtn = document.getElementById("enterDemoBtn");

  const statTotal = document.getElementById("statTotal");
  const statToday = document.getElementById("statToday");
  const statContact = document.getElementById("statContact");
  const statQuotes = document.getElementById("statQuotes");

  const chartTabs = document.getElementById("chartTabs");
  const chartBars = document.getElementById("chartBars");

  const searchInput = document.getElementById("searchInput");
  const statusFilter = document.getElementById("statusFilter");
  const stageFilter = document.getElementById("stageFilter");
  const onlyContactCheck = document.getElementById("onlyContactCheck");
  const onlyQuoteCheck = document.getElementById("onlyQuoteCheck");
  const filteredCount = document.getElementById("filteredCount");
  const responseGrid = document.getElementById("responseGrid");

  const refreshBtn = document.getElementById("refreshBtn");
  const copyAiBtn = document.getElementById("copyAiBtn");
  const exportCsvBtn = document.getElementById("exportCsvBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  const detailModal = document.getElementById("detailModal");
  const detailTitle = document.getElementById("detailTitle");
  const detailSub = document.getElementById("detailSub");
  const detailStatusSelect = document.getElementById("detailStatusSelect");
  const detailNoteInput = document.getElementById("detailNoteInput");
  const saveFollowBtn = document.getElementById("saveFollowBtn");
  const detailBody = document.getElementById("detailBody");
  const closeDetailBtn = document.getElementById("closeDetailBtn");
  const deleteRowBtn = document.getElementById("deleteRowBtn");
  const toastEl = document.getElementById("toast");

  if (!hasConfig) {
    demoBanner.classList.remove("hidden");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => toastEl.classList.add("hidden"), 2400);
  }

  function formatDateTime(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function isToday(iso) {
    if (!iso) return false;
    const d = new Date(iso);
    const now = new Date();
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const DEMO_ROWS = [
    {
      id: "demo-1",
      submitted_at: new Date().toISOString(),
      q01_stage: "心里有点动念头，但还没开始发内容",
      q02_hope: "找回自己的节奏和主体性，拥有一份属于自己的表达和影响力",
      q03_blocker: "在熟人圈里很在意体面，怕拍出来显得土、用力过猛，迟迟不敢发",
      q04_help_types: ["示范一个你很拿手的做法（如养生、下厨、穿搭、审美、带娃、专业技能等）", "推荐信得过的好东西、方法或靠谱资源"],
      q05_asked_quote: "孩子大了总觉得精力没处放，想做点自己的事又怕被熟人觉得掉价",
      q06_target_person: "正在经历相似生活转折或角色变化的 35+ 女性",
      q07_first_impression: "温和、松弛，让人一见面就容易卸防亲近",
      q08_visual_scene: "穿平时舒服又有质感的衣服，坐在窗边或书桌旁像朋友一样聊",
      q09_story_angle: "为了把一件事做到极致，私下钻研并真的做成了的过程",
      q10_session_topics: ["35+ 重体面的女生，怎么既不打碎自己博眼球，又能被真正同频的人看见", "我怎么判断自己的原生风格，在镜头前既体面好看、又自然像自己"],
      q11_question_to_chunzi: "我平时特别擅长生活美学和养生饮食，想影响同龄重品质的姐妹，但最怕一开镜头像硬演",
      wechat_nickname: "示例·林夏（演示数据）",
      account_handle: "",
      follow_up_status: "候选连麦",
      internal_note: "演示数据：配好 Supabase 后自动切换真实数据"
    },
    {
      id: "demo-2",
      submitted_at: new Date(Date.now() - 3600 * 1000 * 5).toISOString(),
      q01_stage: "已经有自己的业务或客户，想让更多同频合适的人通过内容找到我",
      q02_hope: "给现有业务、门店或服务带来更同频、省心的客户",
      q03_blocker: "平时聊天很顺，一打开镜头就发僵，怎么看都别扭",
      q04_help_types: ["帮她拿主意、理清一团乱麻的事", "把一件复杂的事讲明白，或者教她避开弯路"],
      q05_asked_quote: "做高客单服务，怎么在短视频里一眼让人信任我的专业和审美",
      q06_target_person: "平时会来问我、或我原本就想服务的同频客户",
      q07_first_impression: "利落、大气，像个能压得住场、能拿主意的人",
      q08_visual_scene: "化好得体的妆、穿利落有轮廓的衣服，在干净空间里直接讲透判断",
      q09_story_angle: "一次帮身边人或客户解决具体难题的真实经历",
      q10_session_topics: ["怎么把「欣赏我的审美、信任我的专业、向往我的人生」落成可持续的个人影响力", "我怎么判断自己的原生风格，在镜头前既体面好看、又自然像自己"],
      q11_question_to_chunzi: "我做高端美学定制 8 年，线下成交很稳，但线上发视频总像在念说明书",
      wechat_nickname: "示例·苏苏（演示数据）",
      account_handle: "视频号：苏苏美学",
      follow_up_status: "未标记",
      internal_note: ""
    }
  ];

  async function loadRows() {
    if (isDemoMode) {
      allRows = [...DEMO_ROWS];
      renderDashboard();
      return;
    }
    const { data, error } = await client
      .from("pre_session_responses")
      .select("*")
      .order("submitted_at", { ascending: false });

    if (error) {
      showToast("拉取数据失败：" + error.message);
      return;
    }
    allRows = data || [];
    renderDashboard();
  }

  function renderStats() {
    statTotal.textContent = allRows.length;
    statToday.textContent = allRows.filter((r) => isToday(r.submitted_at)).length;
    statContact.textContent = allRows.filter((r) => (r.wechat_nickname || "").trim() !== "").length;
    statQuotes.textContent = allRows.filter(
      (r) => (r.q05_asked_quote || "").trim() !== "" || (r.q11_question_to_chunzi || "").trim() !== ""
    ).length;
  }

  function renderChart() {
    const counts = {};
    const total = allRows.length || 1;
    allRows.forEach((row) => {
      const val = row[activeChartField];
      if (Array.isArray(val)) {
        val.forEach((item) => {
          if (item) counts[item] = (counts[item] || 0) + 1;
        });
      } else if (val) {
        counts[val] = (counts[val] || 0) + 1;
      }
    });

    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    if (sorted.length === 0) {
      chartBars.innerHTML = `<p style="color:var(--muted);font-size:13px;margin:0;">暂无该维度数据</p>`;
      return;
    }

    chartBars.innerHTML = sorted
      .map(([label, cnt]) => {
        const pct = Math.round((cnt / total) * 100);
        return `
          <div class="bar-row">
            <div class="bar-meta">
              <span>${escapeHtml(label)}</span>
              <span class="bar-count">${cnt} 人（${pct}%）</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${Math.min(pct, 100)}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function getFilteredRows() {
    const kw = (searchInput.value || "").trim().toLowerCase();
    const st = statusFilter.value;
    const stage = stageFilter.value;
    const onlyContact = onlyContactCheck.checked;
    const onlyQuote = onlyQuoteCheck.checked;

    return allRows.filter((r) => {
      if (st && (r.follow_up_status || "未标记") !== st) return false;
      if (stage && r.q01_stage !== stage) return false;
      if (onlyContact && !(r.wechat_nickname || "").trim()) return false;
      if (onlyQuote && !(r.q05_asked_quote || "").trim() && !(r.q11_question_to_chunzi || "").trim()) return false;
      if (kw) {
        const blob = [
          r.wechat_nickname,
          r.account_handle,
          r.q05_asked_quote,
          r.q11_question_to_chunzi,
          r.internal_note,
          r.q03_blocker
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!blob.includes(kw)) return false;
      }
      return true;
    });
  }

  function renderList() {
    const rows = getFilteredRows();
    filteredCount.textContent = `当前筛选 ${rows.length} 条 / 共 ${allRows.length} 条`;

    if (rows.length === 0) {
      responseGrid.innerHTML = `<div class="card" style="padding:28px;text-align:center;color:var(--muted);">暂无匹配的问卷记录</div>`;
      return;
    }

    responseGrid.innerHTML = rows
      .map((r) => {
        const name = (r.wechat_nickname || "").trim() || "匿名姐妹";
        const status = r.follow_up_status || "未标记";
        const isHigh = status !== "未标记";
        const quote = (r.q11_question_to_chunzi || "").trim() || (r.q05_asked_quote || "").trim();
        return `
          <article class="resp-card" data-id="${escapeHtml(r.id)}">
            <div class="resp-top">
              <span class="resp-name">${escapeHtml(name)}</span>
              <span class="status-badge ${isHigh ? "highlight" : ""}">${escapeHtml(status)}</span>
            </div>
            <div class="resp-time">${formatDateTime(r.submitted_at)}${r.account_handle ? " · " + escapeHtml(r.account_handle) : ""}</div>
            <div class="resp-tags">
              ${r.q01_stage ? `<span class="mini-tag">${escapeHtml(r.q01_stage.slice(0, 14))}…</span>` : ""}
              ${r.q07_first_impression ? `<span class="mini-tag">面相：${escapeHtml(r.q07_first_impression.slice(0, 8))}</span>` : ""}
            </div>
            ${quote ? `<p class="resp-quote">“${escapeHtml(quote)}”</p>` : `<p class="resp-quote" style="color:var(--muted);">未填开放提问（卡点：${escapeHtml(r.q03_blocker || "—")}）</p>`}
          </article>
        `;
      })
      .join("");

    responseGrid.querySelectorAll(".resp-card").forEach((card) => {
      card.addEventListener("click", () => {
        const row = allRows.find((r) => String(r.id) === card.dataset.id);
        if (row) openDetail(row);
      });
    });
  }

  function renderDashboard() {
    renderStats();
    renderChart();
    renderList();
  }

  function openDetail(row) {
    currentDetailRow = row;
    detailTitle.textContent = (row.wechat_nickname || "").trim() || "匿名姐妹";
    detailSub.textContent = `提交于 ${formatDateTime(row.submitted_at)}${row.account_handle ? " ｜ 账号：" + row.account_handle : ""}`;
    detailStatusSelect.value = row.follow_up_status || "未标记";
    detailNoteInput.value = row.internal_note || "";

    const fields = [
      ["Q01 当前进度", row.q01_stage],
      ["Q02 最盼望的改变", row.q02_hope],
      ["Q03 最容易停下来的地方", row.q03_blocker],
      ["Q04 别人常找她帮忙的事（多选）", (row.q04_help_types || []).join("；")],
      ["Q05 她当时怎么开口问的（原话）", row.q05_asked_quote || "（未填）"],
      ["Q06 最想讲给谁听", row.q06_target_person],
      ["Q07 面相 · 第一眼原生气质", row.q07_first_impression],
      ["Q08 皮相 · 偏好的出镜画面", row.q08_visual_scene],
      ["Q09 骨相 · 最想讲的个人叙事", row.q09_story_angle],
      ["Q10 闭门最想听懂的两个问题（多选）", (row.q10_session_topics || []).join("；")],
      ["Q11 直接问淳子的一句话", row.q11_question_to_chunzi || "（未填）"]
    ];

    detailBody.innerHTML = fields
      .map(
        ([label, val]) => `
        <div class="qa-item">
          <div class="qa-label">${escapeHtml(label)}</div>
          <div class="qa-val">${escapeHtml(val || "—")}</div>
        </div>
      `
      )
      .join("");

    detailModal.classList.remove("hidden");
  }

  async function saveFollow() {
    if (!currentDetailRow) return;
    const status = detailStatusSelect.value;
    const note = detailNoteInput.value.trim();

    if (isDemoMode) {
      currentDetailRow.follow_up_status = status;
      currentDetailRow.internal_note = note;
      renderDashboard();
      showToast("演示模式已更新标记");
      return;
    }

    const { error } = await client
      .from("pre_session_responses")
      .update({ follow_up_status: status, internal_note: note })
      .eq("id", currentDetailRow.id);

    if (error) {
      showToast("保存失败：" + error.message);
      return;
    }
    currentDetailRow.follow_up_status = status;
    currentDetailRow.internal_note = note;
    renderDashboard();
    showToast("已保存跟进标记与备注");
  }

  async function deleteRow() {
    if (!currentDetailRow) return;
    if (!window.confirm("确定要删除这条记录吗？删除后无法恢复。")) return;

    if (isDemoMode) {
      allRows = allRows.filter((r) => r.id !== currentDetailRow.id);
      detailModal.classList.add("hidden");
      renderDashboard();
      showToast("已删除演示记录");
      return;
    }

    const { error } = await client
      .from("pre_session_responses")
      .delete()
      .eq("id", currentDetailRow.id);

    if (error) {
      showToast("删除失败：" + error.message);
      return;
    }
    allRows = allRows.filter((r) => r.id !== currentDetailRow.id);
    detailModal.classList.add("hidden");
    renderDashboard();
    showToast("记录已删除");
  }

  function buildAnonymizedAiSummary() {
    const countMap = (field) => {
      const m = {};
      allRows.forEach((r) => {
        const v = r[field];
        if (Array.isArray(v)) v.forEach((x) => { if (x) m[x] = (m[x] || 0) + 1; });
        else if (v) m[v] = (m[v] || 0) + 1;
      });
      return Object.entries(m)
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => `- ${k}：${v} 人（${Math.round((v / (allRows.length || 1)) * 100)}%）`)
        .join("\n");
    };

    const q05List = allRows
      .map((r) => (r.q05_asked_quote || "").trim())
      .filter(Boolean)
      .map((t, i) => `${i + 1}. ${t}`)
      .join("\n");

    const q11List = allRows
      .map((r) => (r.q11_question_to_chunzi || "").trim())
      .filter(Boolean)
      .map((t, i) => `${i + 1}. ${t}`)
      .join("\n");

    return `【12.30—31 捕梦者闭门分享｜课前问卷脱敏回收数据】
有效答卷总数：${allRows.length} 份（已去除全部微信昵称与账号信息）

一、Q01 当前进度分布：
${countMap("q01_stage") || "无"}

二、Q02 最盼望的改变分布：
${countMap("q02_hope") || "无"}

三、Q03 最容易停下来的卡点分布：
${countMap("q03_blocker") || "无"}

四、Q07 面相第一眼感受分布：
${countMap("q07_first_impression") || "无"}

五、Q08 皮相画面偏好分布：
${countMap("q08_visual_scene") || "无"}

六、Q10 闭门最想听懂的问题（多选计数）：
${countMap("q10_session_topics") || "无"}

七、Q05 匿名原话摘录（别人怎么开口问她的）：
${q05List || "暂无填写"}

八、Q11 匿名原话摘录（最想拿来问淳子的事）：
${q11List || "暂无填写"}`;
  }

  function exportCsv() {
    const headers = [
      "提交时间",
      "跟进状态",
      "内部备注",
      "微信昵称",
      "账号昵称",
      "Q01当前进度",
      "Q02最盼望改变",
      "Q03最大卡点",
      "Q04别人常求助的事",
      "Q05原话摘录",
      "Q06最想讲给谁",
      "Q07面相第一眼",
      "Q08皮相画面",
      "Q09骨相叙事",
      "Q10闭门最想听懂",
      "Q11问淳子的话"
    ];

    const csvCell = (val) => {
      const s = Array.isArray(val) ? val.join(" / ") : String(val || "");
      return `"${s.replace(/"/g, '""')}"`;
    };

    const lines = [headers.map(csvCell).join(",")];
    allRows.forEach((r) => {
      lines.push(
        [
          formatDateTime(r.submitted_at),
          r.follow_up_status || "未标记",
          r.internal_note || "",
          r.wechat_nickname || "",
          r.account_handle || "",
          r.q01_stage,
          r.q02_hope,
          r.q03_blocker,
          r.q04_help_types,
          r.q05_asked_quote,
          r.q06_target_person,
          r.q07_first_impression,
          r.q08_visual_scene,
          r.q09_story_angle,
          r.q10_session_topics,
          r.q11_question_to_chunzi
        ]
          .map(csvCell)
          .join(",")
      );
    });

    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `捕梦商学-1230闭门问卷回收-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("CSV 表格已导出");
  }

  // 事件监听
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!client) {
      loginError.textContent = "请先在 config.js 中配置 Supabase URL 和 Key，或点击下方演示预览。";
      loginError.classList.remove("hidden");
      return;
    }
    loginError.classList.add("hidden");
    loginBtn.disabled = true;
    loginBtn.textContent = "登录中…";

    const { error } = await client.auth.signInWithPassword({
      email: emailInput.value.trim(),
      password: passwordInput.value
    });

    loginBtn.disabled = false;
    loginBtn.textContent = "登录后台";

    if (error) {
      loginError.textContent = "登录失败：请核对邮箱、密码，或确认该账号已加入 admin_users 白名单。";
      loginError.classList.remove("hidden");
      return;
    }

    isDemoMode = false;
    loginView.classList.add("hidden");
    dashboardView.classList.remove("hidden");
    await loadRows();
  });

  enterDemoBtn.addEventListener("click", () => {
    isDemoMode = true;
    loginView.classList.add("hidden");
    dashboardView.classList.remove("hidden");
    loadRows();
  });

  chartTabs.querySelectorAll(".tab-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      chartTabs.querySelectorAll(".tab-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeChartField = btn.dataset.field;
      renderChart();
    });
  });

  [searchInput, statusFilter, stageFilter, onlyContactCheck, onlyQuoteCheck].forEach((el) => {
    el.addEventListener("input", renderList);
    el.addEventListener("change", renderList);
  });

  refreshBtn.addEventListener("click", loadRows);
  copyAiBtn.addEventListener("click", async () => {
    const text = buildAnonymizedAiSummary();
    try {
      await navigator.clipboard.writeText(text);
      showToast("已复制脱敏汇总文本，可直接发给 AI 写 Day 1 开场！");
    } catch (e) {
      showToast("复制失败，请检查浏览器剪贴板权限");
    }
  });
  exportCsvBtn.addEventListener("click", exportCsv);

  logoutBtn.addEventListener("click", async () => {
    if (client && !isDemoMode) {
      await client.auth.signOut();
    }
    dashboardView.classList.add("hidden");
    loginView.classList.remove("hidden");
  });

  closeDetailBtn.addEventListener("click", () => detailModal.classList.add("hidden"));
  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) detailModal.classList.add("hidden");
  });
  saveFollowBtn.addEventListener("click", saveFollow);
  deleteRowBtn.addEventListener("click", deleteRow);
})();
