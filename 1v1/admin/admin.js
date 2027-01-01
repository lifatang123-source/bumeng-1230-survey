(function () {
  const cfg = window.APP_CONFIG || {};
  const client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, {
    auth: { persistSession: false, autoRefreshToken: true }
  });

  const Q_LABELS = [
    ["q01", "01 身份与状态"],
    ["q02", "02 做个人 IP 最想解决的问题"],
    ["q03", "03 三个月后期待的变化"],
    ["q04", "04 最能带来复利的能力"],
    ["q05", "05 面相气质"],
    ["q06", "06 皮相质感穿搭"],
    ["q07", "07 骨相叙事经历"],
    ["q08", "08 希望别人记住哪一面"],
    ["q09", "09 短视频当前阶段"],
    ["q10", "10 短视频最想先学的事"],
    ["q11", "11 想尝试的拍法"],
    ["q12", "12 直播心里没底的事"],
    ["q13", "13 朋友圈到私聊成交卡点"],
    ["q14", "14 想通过 IP 发展的业务"],
    ["q15", "15 最向往的工作状态"],
    ["q16", "16 这次 1v1 最想带走的答案"],
    ["q17", "17 个人 IP 定位困惑"],
    ["q18", "18 2 月课程最想带走的成果"],
    ["q19", "19 更有信心的发现"],
    ["q20", "20 最想问淳子的话"]
  ];

  let allRows = [];
  let currentRow = null;

  const loginView = document.getElementById("loginView");
  const dashboardView = document.getElementById("dashboardView");
  const loginForm = document.getElementById("loginForm");
  const emailInput = document.getElementById("emailInput");
  const passwordInput = document.getElementById("passwordInput");
  const loginError = document.getElementById("loginError");
  const loginBtn = document.getElementById("loginBtn");

  const statTotal = document.getElementById("statTotal");
  const statPending = document.getElementById("statPending");
  const statFollow = document.getElementById("statFollow");
  const statConverted = document.getElementById("statConverted");

  const searchInput = document.getElementById("searchInput");
  const statusFilter = document.getElementById("statusFilter");
  const filteredCount = document.getElementById("filteredCount");
  const responseGrid = document.getElementById("responseGrid");

  const refreshBtn = document.getElementById("refreshBtn");
  const exportCsvBtn = document.getElementById("exportCsvBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  const detailModal = document.getElementById("detailModal");
  const detailTitle = document.getElementById("detailTitle");
  const detailSub = document.getElementById("detailSub");
  const detailStatusSelect = document.getElementById("detailStatusSelect");
  const detailNoteInput = document.getElementById("detailNoteInput");
  const saveFollowBtn = document.getElementById("saveFollowBtn");
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const detailBody = document.getElementById("detailBody");
  const closeDetailBtn = document.getElementById("closeDetailBtn");
  const deleteRowBtn = document.getElementById("deleteRowBtn");
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => toastEl.classList.add("hidden"), 2400);
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtVal(v) {
    if (Array.isArray(v)) return v.join("；");
    return v || "—";
  }

  function fmtTime(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  async function loadRows() {
    const { data, error } = await client
      .from("pre_session_responses")
      .select("*")
      .eq("form_version", "v1.0-1v1-20q")
      .order("submitted_at", { ascending: false });

    if (error) {
      showToast("拉取数据失败：" + error.message);
      return;
    }
    allRows = data || [];
    render();
  }

  function render() {
    statTotal.textContent = allRows.length;
    statPending.textContent = allRows.filter((r) => !r.follow_up_status || r.follow_up_status === "未标记" || r.follow_up_status === "已排期").length;
    statFollow.textContent = allRows.filter((r) => r.follow_up_status === "已咨询-跟进中").length;
    statConverted.textContent = allRows.filter((r) => r.follow_up_status === "已报6980").length;

    const kw = (searchInput.value || "").trim().toLowerCase();
    const st = statusFilter.value;

    const rows = allRows.filter((r) => {
      if (st && (r.follow_up_status || "未标记") !== st) return false;
      if (kw) {
        const hay = JSON.stringify(r.raw_answers || {}).toLowerCase() + " " + (r.wechat_nickname || "").toLowerCase() + " " + (r.internal_note || "").toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    filteredCount.textContent = `共 ${rows.length} 份 1v1 档案`;
    if (rows.length === 0) {
      responseGrid.innerHTML = `<div class="card" style="padding:28px;color:var(--muted);text-align:center;">暂时还没有学员提交 1v1 咨询前问卷</div>`;
      return;
    }

    responseGrid.innerHTML = rows
      .map((r) => {
        const a = r.raw_answers || {};
        const nick = r.wechat_nickname || a.wechat_nickname || "未填昵称";
        const status = r.follow_up_status || "未标记";
        return `
          <article class="card response-card" data-id="${r.id}">
            <div class="rc-top">
              <strong class="rc-name">${esc(nick)}</strong>
              <span class="rc-badge">${esc(status)}</span>
            </div>
            <p class="rc-meta">${fmtTime(r.submitted_at)} ｜ ${esc(fmtVal(a.q01))}</p>
            <div class="rc-snippet"><strong>最想带走的答案：</strong>${esc(a.q16 || "—")}</div>
            <div class="rc-snippet"><strong>给淳子的话：</strong>${esc((a.q20 || "—").slice(0, 90))}</div>
            ${r.internal_note ? `<div class="rc-note">备注：${esc(r.internal_note)}</div>` : ""}
          </article>
        `;
      })
      .join("");

    responseGrid.querySelectorAll(".response-card").forEach((el) => {
      el.addEventListener("click", () => {
        const row = allRows.find((r) => r.id === el.dataset.id);
        if (row) openDetail(row);
      });
    });
  }

  function openDetail(row) {
    currentRow = row;
    const a = row.raw_answers || {};
    const nick = row.wechat_nickname || a.wechat_nickname || "未填昵称";
    detailTitle.textContent = `1v1 档案｜${nick}`;
    detailSub.textContent = `提交时间：${fmtTime(row.submitted_at)}`;
    detailStatusSelect.value = row.follow_up_status || "未标记";
    detailNoteInput.value = row.internal_note || "";

    detailBody.innerHTML = Q_LABELS.map(([k, label]) => {
      return `
        <div class="detail-item">
          <div class="detail-q">${esc(label)}</div>
          <div class="detail-a">${esc(fmtVal(a[k]))}</div>
        </div>
      `;
    }).join("");

    detailModal.classList.remove("hidden");
  }

  function buildChunziBrief(row) {
    const a = row.raw_answers || {};
    const nick = row.wechat_nickname || a.wechat_nickname || "未填昵称";
    const lines = [
      `【1v1 风格定位诊断 · 学员课前档案】`,
      `学员昵称：${nick}`,
      `提交时间：${fmtTime(row.submitted_at)}`,
      row.internal_note ? `排期/备注：${row.internal_note}` : "",
      `————————————`
    ].filter(Boolean);

    Q_LABELS.forEach(([k, label]) => {
      lines.push(`${label}：${fmtVal(a[k])}`);
    });
    return lines.join("\n");
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.classList.add("hidden");
    loginBtn.disabled = true;
    loginBtn.textContent = "登录中…";

    const { error } = await client.auth.signInWithPassword({
      email: emailInput.value.trim(),
      password: passwordInput.value
    });

    loginBtn.disabled = false;
    loginBtn.textContent = "登录 1v1 后台";

    if (error) {
      loginError.textContent = "登录失败：" + error.message;
      loginError.classList.remove("hidden");
      return;
    }

    loginView.classList.add("hidden");
    dashboardView.classList.remove("hidden");
    await loadRows();
  });

  saveFollowBtn.addEventListener("click", async () => {
    if (!currentRow) return;
    const { error } = await client
      .from("pre_session_responses")
      .update({
        follow_up_status: detailStatusSelect.value,
        internal_note: detailNoteInput.value.trim()
      })
      .eq("id", currentRow.id);

    if (error) {
      showToast("保存失败：" + error.message);
      return;
    }
    showToast("已保存跟进状态");
    await loadRows();
  });

  copyBriefBtn.addEventListener("click", async () => {
    if (!currentRow) return;
    const txt = buildChunziBrief(currentRow);
    try {
      await navigator.clipboard.writeText(txt);
      showToast("已复制单人 20 题完整档案，直接粘贴给淳子即可");
    } catch (_) {
      showToast("复制失败，请手动选中复制");
    }
  });

  deleteRowBtn.addEventListener("click", async () => {
    if (!currentRow || !confirm("确认删除这条测试记录？删除后不可恢复。")) return;
    const { error } = await client.from("pre_session_responses").delete().eq("id", currentRow.id);
    if (error) {
      showToast("删除失败：" + error.message);
      return;
    }
    detailModal.classList.add("hidden");
    showToast("已删除记录");
    await loadRows();
  });

  exportCsvBtn.addEventListener("click", () => {
    const headers = ["提交时间", "微信昵称", "跟进状态", "内部备注", ...Q_LABELS.map((x) => x[1])];
    const escapeCsv = (v) => `"${String(v || "").replace(/"/g, '""')}"`;
    const rows = allRows.map((r) => {
      const a = r.raw_answers || {};
      return [
        fmtTime(r.submitted_at),
        r.wechat_nickname || a.wechat_nickname || "",
        r.follow_up_status || "未标记",
        r.internal_note || "",
        ...Q_LABELS.map(([k]) => fmtVal(a[k]))
      ].map(escapeCsv).join(",");
    });
    const csv = "\uFEFF" + [headers.map(escapeCsv).join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `捕梦商学-1v1咨询前问卷档案-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  });

  refreshBtn.addEventListener("click", loadRows);
  searchInput.addEventListener("input", render);
  statusFilter.addEventListener("change", render);
  closeDetailBtn.addEventListener("click", () => detailModal.classList.add("hidden"));
  logoutBtn.addEventListener("click", async () => {
    await client.auth.signOut();
    dashboardView.classList.add("hidden");
    loginView.classList.remove("hidden");
  });
})();
