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

      const q02Arr = Array.isArray(payload.q02) ? payload.q02 : [];
      const row = {
        campaign_name: cfg.campaignName || "2026-12-30-高质感风格IP闭门分享",
        form_version: "v2.0-15q",
        source_url: window.location.href.slice(0, 500),
        q01_stage: payload.q01 || null,
        q02_hope: payload.q13 || null,
        q03_blocker: q02Arr.join("；") || null,
        q04_help_types: q02Arr,
        q05_asked_quote: payload.q04 || null,
        q06_target_person: payload.segment || null,
        q07_first_impression: payload.q07 || null,
        q08_visual_scene: payload.q10 || null,
        q09_story_angle: payload.q12 || null,
        q10_session_topics: Array.isArray(payload.q14) ? payload.q14 : [],
        q11_question_to_chunzi: payload.q15_question || null,
        wechat_nickname: payload.q15_nickname || null,
        account_handle: payload.q15_account || null,
        raw_answers: payload
      };

      // 网络偶发抖动时自动重试一次
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const { error } = await client.from("pre_session_responses").insert(row);
          if (!error) {
            return { ok: true, mode: "cloud", message: "你的自测结果已安全提交给淳子团队" };
          }
          console.error(`Supabase insert attempt ${attempt} error:`, error);
        } catch (err) {
          console.error(`Supabase network attempt ${attempt} error:`, err);
        }
        if (attempt < 2) await wait(1200);
      }

      return { ok: false, mode: "error", message: "当前网络同步稍有延迟，可点下方重试，预备卡已在本地保留" };
    }
  };
})();
