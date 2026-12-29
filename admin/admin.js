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
  let activeChartField = "q14";
  let currentDetailRow = null;

  const loginView = document.getElementById("loginView");
  const dashboardView = document.getElementById("dashboardView");
  const loginForm = document.getElementById("loginForm");
  const emailInput = document.getElementById("emailInput");
  const passwordInput = document.getElementById("passwordInput");
  const loginError = document.getElementById("loginError");
  const loginBtn = document.getElementById("loginBtn");
  const demoBanner = document.getElementById("demoBanner");

  const statTotal = document.getElementById("statTotal");
  const statV4 = document.getElementById("statV4");
  const statMain = document.getElementById("statMain");
  const statQuotes = document.getElementById("statQuotes");

  const chartTabs = document.getElementById("chartTabs");
  const chartBars = document.getElementById("chartBars");

  const searchInput = document.getElementById("searchInput");
  const segmentFilter = document.getElementById("segmentFilter");
  const statusFilter = document.getElementById("statusFilter");
  const onlyV4Check = document.getElementById("onlyV4Check");
  const onlyContactCheck = document.getElementById("onlyContactCheck");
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

  function isV4Row(row) {
    return (row.form_version || "").startsWith("v4");
  }

  function getSegment(row) {
    if (row.raw_answers && row.raw_answers.segment) return row.raw_answers.segment;
    if (row.q06_target_person === "已尝试主力" || row.q06_target_person === "未启动增量") {
      return row.q06_target_person;
    }
    const st = row.q01_stage || "";
    if (st.includes("完全没有") || st.includes("还没")) return "未启动增量";
    return "已尝试主力";
  }

  function getFieldValuesForChart(row, field) {
    const raw = row.raw_answers || {};
    if (isV4Row(row)) {
      const val = raw[field];
      if (Array.isArray(val)) return val;
      if (val) return [val];
      return [];
    }
    // 兼容旧版数据映射
    if (field === "q14") return Array.isArray(row.q10_session_topics) ? row.q10_session_topics : [];
    if (field === "q04") return row.q01_stage ? [row.q01_stage] : [];
    if (field === "q05") return Array.isArray(row.q04_help_types) ? row.q04_help_types : [];
    return [];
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
    statV4.textContent = allRows.filter((r) => isV4Row(r)).length;
    statMain.textContent = allRows.filter((r) => getSegment(r) === "已尝试主力").length;
    statQuotes.textContent = allRows.filter((r) => (r.q11_question_to_chunzi || "").trim() !== "").length;
  }

  function renderChart() {
    const counts = {};
    const v4Only = onlyV4Check.checked;
    const pool = v4Only ? allRows.filter(isV4Row) : allRows;
    const total = pool.length || 1;

    pool.forEach((row) => {
      const vals = getFieldValuesForChart(row, activeChartField);
      vals.forEach((item) => {
        if (item) counts[item] = (counts[item] || 0) + 1;
      });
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
    const onlyV4 = onlyV4Check.checked;
    const onlyContact = onlyContactCheck.checked;

    return allRows.filter((r) => {
      if (onlyV4 && !isV4Row(r)) return false;
      if (seg && getSegment(r) !== seg) return false;
      if (st && (r.follow_up_status || "未标记") !== st) return false;
      if (onlyContact && !(r.wechat_nickname || "").trim()) return false;
      if (kw) {
        const raw = r.raw_answers || {};
        const blob = [
          r.wechat_nickname,
          r.account_handle,
          r.q11_question_to_chunzi,
          r.internal_note,
          r.q03_blocker,
          r.q01_stage,
          r.q05_asked_quote,
          JSON.stringify(raw)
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
        const raw = r.raw_answers || {};
        const isV4 = isV4Row(r);
        const city = isV4 ? (raw.q01 || "") : "";
        const age = isV4 ? (raw.q02 || "") : "";
        const name = (r.wechat_nickname || "").trim() || (city ? `${city}姐妹` : "匿名姐妹");
        const seg = getSegment(r);
        const status = r.follow_up_status || "未标记";
        const isHigh = status !== "未标记";
        const quote = (r.q11_question_to_chunzi || "").trim();
        const subMeta = [formatDateTime(r.submitted_at), city, age, isV4 ? "v4" : (r.form_version || "旧版")]
          .filter(Boolean)
          .join(" · ");

        return `
          <article class="resp-card" data-id="${escapeHtml(r.id)}">
            <div class="resp-top">
              <span class="resp-name">${escapeHtml(name)}</span>
              <span class="status-badge ${isHigh ? "highlight" : ""}">${escapeHtml(status)}</span>
            </div>
            <div class="resp-time">${escapeHtml(subMeta)}</div>
            <div class="resp-tags">
              <span class="mini-tag ${seg === "已尝试主力" ? "seg-main" : ""}">${escapeHtml(seg)}</span>
              ${r.q01_stage ? `<span class="mini-tag">${escapeHtml(r.q01_stage.slice(0, 12))}</span>` : ""}
            </div>
            ${quote ? `<p class="resp-quote">“${escapeHtml(quote)}”</p>` : `<p class="resp-quote" style="color:var(--muted);">领域：${escapeHtml((r.q04_help_types || []).slice(0, 3).join(" / ") || "—")}</p>`}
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

  function joinVal(v) {
    if (Array.isArray(v)) return v.join("；");
    return v || "—";
  }

  function openDetail(row) {
    currentDetailRow = row;
    const raw = row.raw_answers || {};
    const isV4 = isV4Row(row);
    const isV2V3 = (row.form_version || "").startsWith("v2") || (row.form_version || "").startsWith("v3");

    const titleFallback = isV4 && raw.q01 ? `${raw.q01}姐妹` : "匿名姐妹";
    detailTitle.textContent = (row.wechat_nickname || "").trim() || titleFallback;
    detailSub.textContent = `${getSegment(row)} ｜ 提交于 ${formatDateTime(row.submitted_at)}${isV4 && raw.q01 ? " ｜ 城市：" + raw.q01 : ""}`;
    detailStatusSelect.value = row.follow_up_status || "未标记";
    detailNoteInput.value = row.internal_note || "";

    let fields = [];
    if (isV4) {
      fields = [
        ["01 所在城市", raw.q01],
        ["02 年龄段", raw.q02],
        ["03 行业及职业状态", joinVal(raw.q03)],
        ["04 个人 IP 经验", raw.q04],
        ["05 希望定位的领域", joinVal(raw.q05)],
        ["06 希望通过个人 IP 获得什么", joinVal(raw.q06)],
        ["07 希望吸引的核心客群", joinVal(raw.q07)],
        ["08 希望的变现方式", joinVal(raw.q08)],
        ["09 平时最熟悉常用的平台", joinVal(raw.q09)],
        ["10 希望打造个人 IP 的平台", joinVal(raw.q10)],
        ["11 希望的内容表达形式", joinVal(raw.q11)],
        ["12 日常穿搭风格", joinVal(raw.q12)],
        ["13 最有潜力被放大的个人特质", joinVal(raw.q13)],
        ["14 12.31 闭门最想听的内容（最多 3 项）", joinVal(raw.q14)],
        ["15 2027 希望生活发生什么变化", raw.q15 || row.q11_question_to_chunzi]
      ];
    } else if (isV2V3) {
      fields = [
        ["版本", row.form_version],
        ["Q01 自媒体当前阶段", raw.q01 || row.q01_stage],
        ["Q02 最戳中的真实处境", joinVal(raw.q02 || row.q04_help_types)],
        ["Q07 面相第一眼", raw.q07 || row.q07_first_impression],
        ["Q12 个人叙事壁垒", raw.q12 || row.q09_story_angle],
        ["Q13 商业变现期待", raw.q13 || row.q02_hope],
        ["Q14 闭门最想听懂", joinVal(raw.q14 || row.q10_session_topics)],
        ["Q15 具体提问", raw.q15_question || row.q11_question_to_chunzi || "（未填）"]
      ];
    } else {
      fields = [
        ["Q01 当前进度（旧版）", row.q01_stage],
        ["Q02 最盼望的改变", row.q02_hope],
        ["Q03 最大卡点", row.q03_blocker],
        ["Q07 面相第一眼", row.q07_first_impression],
        ["Q10 最想听懂", joinVal(row.q10_session_topics)],
        ["Q11 提问", row.q11_question_to_chunzi || "（未填）"]
      ];
    }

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
    const v4Rows = allRows.filter(isV4Row);
    const pool = v4Rows.length ? v4Rows : allRows;
    const total = pool.length || 1;

    const countField = (field) => {
      const m = {};
      pool.forEach((r) => {
        const vals = getFieldValuesForChart(r, field);
        vals.forEach((x) => {
          if (x) m[x] = (m[x] || 0) + 1;
        });
      });
      return Object.entries(m)
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => `- ${k}：${v} 人（${Math.round((v / total) * 100)}%）`)
        .join("\n");
    };

    const visions = pool
      .map((r) => (r.q11_question_to_chunzi || "").trim())
      .filter(Boolean)
      .map((t, i) => `${i + 1}. ${t}`)
      .join("\n");

    return `【Signature Style 风格型 IP｜12.31 闭门定位自测脱敏汇总】
统计样本：${pool.length} 份（已去除全部微信昵称）

一、Q02 年龄段分布：
${countField("q02") || "无"}

二、Q03 行业及职业状态分布：
${countField("q03") || "无"}

三、Q04 个人 IP 经验分布：
${countField("q04") || "无"}

四、Q05 希望定位的领域（多选）：
${countField("q05") || "无"}

五、Q07 希望吸引的核心客群（多选）：
${countField("q07") || "无"}

六、Q08 希望的变现方式（多选）：
${countField("q08") || "无"}

七、Q10 希望打造 IP 的平台（多选）：
${countField("q10") || "无"}

八、Q12 日常穿搭风格（多选）：
${countField("q12") || "无"}

九、Q13 最有潜力被放大的特质（多选）：
${countField("q13") || "无"}

十、Q14 12.31 闭门最想听的内容（最多 3 项）：
${countField("q14") || "无"}

十一、Q15 2027 希望生活发生的变化（匿名原话）：
${visions || "暂无填写"}`;
  }

  function exportCsv() {
    const headers = [
      "提交时间",
      "问卷版本",
      "跟进状态",
      "内部备注",
      "微信昵称",
      "01城市",
      "02年龄段",
      "03行业与职业状态",
      "04个人IP经验",
      "05希望定位领域",
      "06希望获得什么",
      "07目标核心客群",
      "08希望变现方式",
      "09常用平台",
      "10希望打造平台",
      "11内容表达形式",
      "12日常穿搭风格",
      "13最有潜力特质",
      "14闭门最想听(最多3项)",
      "15_2027生活变化愿景"
    ];

    const csvCell = (val) => {
      const s = Array.isArray(val) ? val.join(" / ") : String(val || "");
      return `"${s.replace(/"/g, '""')}"`;
    };

    const lines = [headers.map(csvCell).join(",")];
    allRows.forEach((r) => {
      const raw = r.raw_answers || {};
      const isV4 = isV4Row(r);
      lines.push(
        [
          formatDateTime(r.submitted_at),
          r.form_version || "v1",
          r.follow_up_status || "未标记",
          r.internal_note || "",
          r.wechat_nickname || "",
          isV4 ? raw.q01 : "",
          isV4 ? raw.q02 : "",
          isV4 ? raw.q03 : "",
          isV4 ? raw.q04 : r.q01_stage,
          isV4 ? raw.q05 : r.q04_help_types,
          isV4 ? raw.q06 : r.q02_hope,
          isV4 ? raw.q07 : "",
          isV4 ? raw.q08 : "",
          isV4 ? raw.q09 : "",
          isV4 ? raw.q10 : "",
          isV4 ? raw.q11 : "",
          isV4 ? raw.q12 : r.q07_first_impression,
          isV4 ? raw.q13 : r.q09_story_angle,
          isV4 ? raw.q14 : r.q10_session_topics,
          isV4 ? raw.q15 : r.q11_question_to_chunzi
        ]
          .map(csvCell)
          .join(",")
      );
    });

    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `风格型IP-1231定位自测回收-${new Date().toISOString().slice(0, 10)}.csv`;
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

  [searchInput, segmentFilter, statusFilter, onlyV4Check, onlyContactCheck].forEach((el) => {
    el.addEventListener("input", () => {
      renderChart();
      renderList();
    });
    el.addEventListener("change", () => {
      renderChart();
      renderList();
    });
  });

  refreshBtn.addEventListener("click", loadRows);
  copyAiBtn.addEventListener("click", async () => {
    const text = buildAnonymizedAiSummary();
    try {
      await navigator.clipboard.writeText(text);
      showToast("已复制新版 15 题脱敏汇总，可直接喂给 AI 备课！");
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
