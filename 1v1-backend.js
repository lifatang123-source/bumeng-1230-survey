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

  function joinArr(v) {
    return Array.isArray(v) ? v.join("；") : (v || "");
  }

  window.Survey1v1Backend = {
    configured: hasConfig && Boolean(client),
    previewMode: isLocalhost || !hasConfig,
    async submitResponse(answers) {
      if (!hasConfig || !client) {
        return { ok: true, mode: "preview", message: "当前为本地预览模式（暂未连接云端数据库）" };
      }
      if (isLocalhost) {
        return { ok: true, mode: "preview", message: "本地预览模式：已模拟提交，未写入正式库" };
      }

      // 复用现有 pre_session_responses 表，通过独立 campaign_name 与 form_version 彻底隔离
      const row = {
        campaign_name: "捕梦商学-1v1定位咨询前问卷",
        form_version: "v1.0-1v1-20q",
        source_url: window.location.href.slice(0, 500),
        q01_stage: answers.q09 || null,
        q02_hope: joinArr(answers.q02) || null,
        q03_blocker: joinArr(answers.q17) || null,
        q04_help_types: Array.isArray(answers.q14) ? answers.q14 : [],
        q05_asked_quote: joinArr(answers.q01) || null,
        q06_target_person: answers.q16 || null,
        q07_first_impression: [joinArr(answers.q05), joinArr(answers.q06)].filter(Boolean).join("｜") || null,
        q08_visual_scene: joinArr(answers.q12) || null,
        q09_story_angle: joinArr(answers.q07) || null,
        q10_session_topics: Array.isArray(answers.q18) ? answers.q18 : [],
        q11_question_to_chunzi: answers.q20 || null,
        wechat_nickname: answers.wechat_nickname || null,
        account_handle: joinArr(answers.q04).slice(0, 120) || null,
        raw_answers: Object.assign({}, answers, { submitted_client_at: new Date().toISOString() })
      };

      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const { error } = await client.from("pre_session_responses").insert(row);
          if (!error) {
            return { ok: true, mode: "cloud", message: "你的 1v1 咨询前问卷已安全同步给淳子团队" };
          }
          console.error(`Supabase 1v1 insert attempt ${attempt} error:`, error);
        } catch (err) {
          console.error(`Supabase 1v1 network attempt ${attempt} error:`, err);
        }
        if (attempt < 2) await wait(1200);
      }

      return {
        ok: false,
        mode: "error",
        message: "云端同步稍有延迟，可点下方重试，或直接生成长图 / 复制文字发给 Mia"
      };
    }
  };
})();
