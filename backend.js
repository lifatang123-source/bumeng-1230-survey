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

      const row = {
        campaign_name: cfg.campaignName || "2026-12-30-高质感风格IP闭门分享",
        form_version: cfg.formVersion || "v1.0",
        source_url: window.location.href.slice(0, 500),
        q01_stage: payload.q01 || null,
        q02_hope: payload.q02 || null,
        q03_blocker: payload.q03 || null,
        q04_help_types: Array.isArray(payload.q04) ? payload.q04 : [],
        q05_asked_quote: payload.q05 || null,
        q06_target_person: payload.q06 || null,
        q07_first_impression: payload.q07 || null,
        q08_visual_scene: payload.q08 || null,
        q09_story_angle: payload.q09 || null,
        q10_session_topics: Array.isArray(payload.q10) ? payload.q10 : [],
        q11_question_to_chunzi: payload.q11 || null,
        wechat_nickname: payload.q12_nickname || null,
        account_handle: payload.q12_account || null,
        raw_answers: payload
      };

      const { error } = await client.from("pre_session_responses").insert(row);
      if (error) {
        console.error("Supabase insert error:", error);
        return { ok: false, mode: "error", message: "云端同步稍有延迟，你的预备卡已在本地保留" };
      }

      return { ok: true, mode: "cloud", message: "你的回答已安全提交给淳子团队" };
    }
  };
})();
