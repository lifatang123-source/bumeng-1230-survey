(function () {
  const cfg = window.APP_CONFIG || {};
  const hasConfig = Boolean(
    cfg.supabaseUrl &&
    cfg.supabasePublishableKey &&
    !cfg.supabaseUrl.includes("YOUR_PROJECT") &&
    !cfg.supabasePublishableKey.includes("YOUR_KEY")
  );

  const isLocalhost =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.protocol === "file:";

  let client = null;
  if (hasConfig && window.supabase && typeof window.supabase.createClient === "function") {
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    });
  }

  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function expandOther(arr, otherText) {
    if (!Array.isArray(arr)) return [];
    return arr.map((item) => (item === "其他" && otherText ? `其他：${otherText}` : item));
  }

  window.SurveyBackend = {
    configured: hasConfig && Boolean(client),
    previewMode: isLocalhost || !hasConfig,
    async submitResponse(payload) {
      if (!hasConfig || !client) {
        return { ok: true, mode: "preview", message: "当前为本地预览模式（暂未连接云端数据库）" };
      }
      if (isLocalhost) {
        return { ok: true, mode: "preview", message: "本地预览模式：已模拟提交，未写入正式库" };
      }

      const q03Expanded = expandOther(payload.q03, payload.q03_other);
      const q05Expanded = expandOther(payload.q05, payload.q05_other);
      const q09Expanded = expandOther(payload.q09, payload.q09_other);

      const enrichedRaw = Object.assign({}, payload, {
        q03: q03Expanded,
        q05: q05Expanded,
        q09: q09Expanded
      });

      const row = {
        campaign_name: cfg.campaignName || "捕梦商学-1231风格型IP定位自测",
        form_version: "v4.0-15q-signature",
        source_url: window.location.href.slice(0, 500),
        q01_stage: payload.q04 || null,
        q02_hope: Array.isArray(payload.q06) ? payload.q06.join("；") : null,
        q03_blocker: [payload.q01, payload.q02].filter(Boolean).join("｜") || null,
        q04_help_types: q05Expanded,
        q05_asked_quote: q03Expanded.join("；") || null,
        q06_target_person: payload.segment || null,
        q07_first_impression: Array.isArray(payload.q12) ? payload.q12.join("；") : null,
        q08_visual_scene: Array.isArray(payload.q08) ? payload.q08.join("；") : null,
        q09_story_angle: Array.isArray(payload.q13) ? payload.q13.join("；") : null,
        q10_session_topics: Array.isArray(payload.q14) ? payload.q14 : [],
        q11_question_to_chunzi: payload.q15 || null,
        wechat_nickname: payload.q15_nickname || null,
        account_handle: payload.q01 || null,
        raw_answers: enrichedRaw
      };

      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const { error } = await client.from("pre_session_responses").insert(row);
          if (!error) {
            return { ok: true, mode: "cloud", message: "你的定位自测已安全提交给淳子团队" };
          }
          console.error(`Supabase insert attempt ${attempt} error:`, error);
        } catch (err) {
          console.error(`Supabase network attempt ${attempt} error:`, err);
        }
        if (attempt < 2) await wait(1200);
      }

      return { ok: false, mode: "error", message: "当前网络同步稍有延迟，可点下方重试，定位卡已在本地保留" };
    }
  };
})();
