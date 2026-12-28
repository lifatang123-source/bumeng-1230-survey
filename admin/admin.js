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
  let activeChartField = "q04_help_types";
  let currentDetailRow = null;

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
  const statMain = document.getElementById("statMain");
  const statContact = document.getElementById("statContact");
  const statQuotes = document.getElementById("statQuotes");

  const chartTabs = document.getElementById("chartTabs");
  const chartBars = document.getElementById("chartBars");

  const searchInput = document.getElementById("searchInput");
  const segmentFilter = document.getElementById("segmentFilter");
  const statusFilter = document.getElementById("statusFilter");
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

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getSegment(row) {
    if (row.raw_answers && row.raw_answers.segment) return row.raw_answers.segment;
    if (row.q06_target_person === "已尝试主力" || row.q06_target_person === "未启动增量") {
      return row.q06_target_person;
    }
    if ((row.q01_stage || "").includes("还没")) return "未启动增量";
    return "已尝试主力";
  }

  async function loadRows() {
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
    statMain.textContent = allRows.filter((r) => getSegment(r) === "已尝试主力").length;
    statContact.textContent = allRows.filter((r) => (r.wechat_nickname || "").trim() !== "").length;
    statQuotes.textContent = allRows.filter((r) => (r.q11_question_to_chunzi || "").trim() !== "").length;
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
    const seg = segmentFilter.value;
    const st = statusFilter.value;
    const onlyContact = onlyContactCheck.checked;
    const onlyQuote = onlyQuoteCheck.checked;

    return allRows.filter((r) => {
      if (seg && getSegment(r) !== seg) return false;
      if (st && (r.follow_up_status || "未标记") !== st) return false;
      if (onlyContact && !(r.wechat_nickname || "").trim()) return false;
      if (onlyQuote && !(r.q11_question_to_chunzi || "").trim()) return false;
      if (kw) {
        const blob = [
          r.wechat_nickname,
          r.account_handle,
          r.q11_question_to_chunzi,
          r.internal_note,
          r.q03_blocker,
          r.q01_stage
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
      responseGrid.innerHTML = `<div class="card" style="padding:28px;text-align:center;color:var(--muted);">暂无匹配的自测记录</div>`;
      return;
    }

    responseGrid.innerHTML = rows
      .map((r) => {
        const name = (r.wechat_nickname || "").trim() || "匿名姐妹";
        const seg = getSegment(r);
        const status = r.follow_up_status || "未标记";
        const isHigh = status !== "未标记";
        const quote = (r.q11_question_to_chunzi || "").trim();
        return `
          <article class="resp-card" data-id="${escapeHtml(r.id)}">
            <div class="resp-top">
              <span class="resp-name">${escapeHtml(name)}</span>
              <span class="status-badge ${isHigh ? "highlight" : ""}">${escapeHtml(status)}</span>
            </div>
            <div class="resp-time">${formatDateTime(r.submitted_at)}${r.account_handle ? " · " + escapeHtml(r.account_handle) : ""}</div>
            <div class="resp-tags">
              <span class="mini-tag" style="${seg === "已尝试主力" ? "background:#fbf2e2;color:#8f6b36;font-weight:500;" : ""}">${escapeHtml(seg)}</span>
              ${r.q07_first_impression ? `<span class="mini-tag">面相：${escapeHtml(r.q07_first_impression.slice(0, 8))}</span>` : ""}
            </div>
            ${quote ? `<p class="resp-quote">“${escapeHtml(quote)}”</p>` : `<p class="resp-quote" style="color:var(--muted);">卡点：${escapeHtml(r.q03_blocker || r.q01_stage || "—")}</p>`}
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
    const raw = row.raw_answers || {};
    const isV2 = row.form_version === "v2.0-15q" || Boolean(raw.q13 || raw.q14);

    detailTitle.textContent = (row.wechat_nickname || "").trim() || "匿名姐妹";
    detailSub.textContent = `${getSegment(row)} ｜ 提交于 ${formatDateTime(row.submitted_at)}${row.account_handle ? " ｜ 账号：" + row.account_handle : ""}`;
    detailStatusSelect.value = row.follow_up_status || "未标记";
    detailNoteInput.value = row.internal_note || "";

    const fields = isV2
      ? [
          ["人群分流", getSegment(row)],
          ["Q01 自媒体当前阶段", raw.q01 || row.q01_stage],
          ["Q02 最戳中的真实处境（多选）", (raw.q02 || row.q04_help_types || []).join("；")],
          ["Q03 最羡慕的账号状态", raw.q03],
          ["Q04 抄爆款模板的体验", raw.q04 || row.q05_asked_quote],
          ["Q05 拍视频最怕的画面", raw.q05],
          ["Q06 连发 3 个月最扛不住的做法", raw.q06],
          ["Q07 面相① · 静音 3 秒第一印象", raw.q07 || row.q07_first_impression],
          ["Q08 面相② · 自然聊天表达劲儿", raw.q08],
          ["Q09 皮相① · 衣橱与出镜统一度", raw.q09],
          ["Q10 皮相② · 理想镜头画面质感", raw.q10 || row.q08_visual_scene],
          ["Q11 骨相① · 别人怎么向朋友推荐你", raw.q11],
          ["Q12 骨相② · 最想沉淀的数字资产壁垒", raw.q12 || row.q09_story_angle],
          ["Q13 2027 最想拿到的结果", raw.q13 || row.q02_hope],
          ["Q14 闭门最想听懂的两件事（多选）", (raw.q14 || row.q10_session_topics || []).join("；")],
          ["Q15 直接问淳子的具体问题", raw.q15_question || row.q11_question_to_chunzi || "（未填）"]
        ]
      : [
          ["Q01 当前进度（旧版）", row.q01_stage],
          ["Q02 最盼望的改变", row.q02_hope],
          ["Q03 最大卡点", row.q03_blocker],
          ["Q07 面相第一眼", row.q07_first_impression],
          ["Q10 最想听懂", (row.q10_session_topics || []).join("；")],
          ["Q11 提问", row.q11_question_to_chunzi || "（未填）"]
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
    const countMap = (getter) => {
      const m = {};
      allRows.forEach((r) => {
        const v = getter(r);
        if (Array.isArray(v)) v.forEach((x) => { if (x) m[x] = (m[x] || 0) + 1; });
        else if (v) m[v] = (m[v] || 0) + 1;
      });
      return Object.entries(m)
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => `- ${k}：${v} 人（${Math.round((v / (allRows.length || 1)) * 100)}%）`)
        .join("\n");
    };

    const q15List = allRows
      .map((r) => (r.q11_question_to_chunzi || "").trim())
      .filter(Boolean)
      .map((t, i) => `${i + 1}. ${t}`)
      .join("\n");

    return `【12.30—31 捕梦商学闭门分享｜15 题风格定位自测脱敏汇总】
有效答卷总数：${allRows.length} 份（已去除全部微信昵称与账号信息）
其中「核心已尝试主力」：${allRows.filter((r) => getSegment(r) === "已尝试主力").length} 人，「未启动增量」：${allRows.filter((r) => getSegment(r) === "未启动增量").length} 人

一、Q01 自媒体阶段分布：
${countMap((r) => r.q01_stage) || "无"}

二、Q02 最戳中的真实处境／踩坑（多选）：
${countMap((r) => r.q04_help_types) || "无"}

三、Q04 抄爆款模板体验分布：
${countMap((r) => (r.raw_answers && r.raw_answers.q04) || r.q05_asked_quote) || "无"}

四、Q07 面相第一眼气场分布：
${countMap((r) => r.q07_first_impression) || "无"}

五、Q12 最想沉淀的数字资产壁垒分布：
${countMap((r) => r.q09_story_angle) || "无"}

六、Q13 2027 最想拿到的结果分布：
${countMap((r) => r.q02_hope) || "无"}

七、Q14 闭门最想听懂的问题（多选）：
${countMap((r) => r.q10_session_topics) || "无"}

八、Q15 匿名真实提问摘录：
${q15List || "暂无填写"}`;
  }

  function exportCsv() {
    const headers = [
      "提交时间",
      "人群分流",
      "跟进状态",
      "内部备注",
      "微信昵称",
      "账号昵称",
      "Q01阶段",
      "Q02真实处境与踩坑",
      "Q03羡慕的状态",
      "Q04抄爆款体验",
      "Q05最怕的画面",
      "Q06最扛不住的做法",
      "Q07面相第一眼",
      "Q08自然表达劲儿",
      "Q09衣橱出镜统一度",
      "Q10理想画面质感",
      "Q11推荐记忆点",
      "Q12数字资产壁垒",
      "Q13最想拿到结果",
      "Q14闭门最想听懂",
      "Q15问淳子的具体问题"
    ];

    const csvCell = (val) => {
      const s = Array.isArray(val) ? val.join(" / ") : String(val || "");
      return `"${s.replace(/"/g, '""')}"`;
    };

    const lines = [headers.map(csvCell).join(",")];
    allRows.forEach((r) => {
      const raw = r.raw_answers || {};
      lines.push(
        [
          formatDateTime(r.submitted_at),
          getSegment(r),
          r.follow_up_status || "未标记",
          r.internal_note || "",
          r.wechat_nickname || "",
          r.account_handle || "",
          raw.q01 || r.q01_stage,
          raw.q02 || r.q04_help_types,
          raw.q03,
          raw.q04 || r.q05_asked_quote,
          raw.q05,
          raw.q06,
          raw.q07 || r.q07_first_impression,
          raw.q08,
          raw.q09,
          raw.q10 || r.q08_visual_scene,
          raw.q11,
          raw.q12 || r.q09_story_angle,
          raw.q13 || r.q02_hope,
          raw.q14 || r.q10_session_topics,
          raw.q15_question || r.q11_question_to_chunzi
        ]
          .map(csvCell)
          .join(",")
      );
    });

    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `捕梦商学-1230风格自测回收-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("CSV 表格已导出");
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!client) {
      loginError.textContent = "请先配置 config.js 中的 Supabase 地址与 Key。";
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
      loginError.textContent = "登录失败：请核对邮箱、密码（注意拼写），或确认已加入 admin_users 白名单。";
      loginError.classList.remove("hidden");
      return;
    }

    isDemoMode = false;
    loginView.classList.add("hidden");
    dashboardView.classList.remove("hidden");
    await loadRows();
  });

  chartTabs.querySelectorAll(".tab-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      chartTabs.querySelectorAll(".tab-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeChartField = btn.dataset.field;
      renderChart();
    });
  });

  [searchInput, segmentFilter, statusFilter, onlyContactCheck, onlyQuoteCheck].forEach((el) => {
    el.addEventListener("input", renderList);
    el.addEventListener("change", renderList);
  });

  refreshBtn.addEventListener("click", loadRows);
  copyAiBtn.addEventListener("click", async () => {
    const text = buildAnonymizedAiSummary();
    try {
      await navigator.clipboard.writeText(text);
      showToast("已复制 15 题脱敏汇总，可直接发给 AI 写 Day 1 开场！");
    } catch (e) {
      showToast("复制失败，请检查浏览器剪贴板权限");
    }
  });
  exportCsvBtn.addEventListener("click", exportCsv);

  logoutBtn.addEventListener("click", async () => {
    if (client && !isDemoMode) await client.auth.signOut();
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
