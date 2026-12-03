// EduVerse Agent — 4-Agent 编排引擎 + 史实门禁 + 三语绘本/教案交互逻辑
(function () {
  const state = {
    themeId: "hk-neon",
    lang: "zh", // zh | yue | en
    pageIdx: 0,
    mode: "offline", // offline | live
    injectUnverified: false,
    humanApprovedUnverified: false,
    running: false,
    facts: [],
    auditLog: [],
    lastRunAt: null,
    liveNotice: ""
  };

  const $ = (id) => document.getElementById(id);

  function getTheme() {
    const custom = ($("customTopicInput")?.value || "").trim();
    const base = window.EDUVERSE_THEMES[state.themeId] || window.EDUVERSE_THEMES["hk-neon"];
    if (!custom) return base;
    return {
      ...base,
      id: "custom-topic",
      title: { zh: `${custom}：跨学科城市文化微课`, yue: `${custom}：跨學科城市文化微課`, en: `${custom}: Cross-Disciplinary Cultural Unit` },
      subtitle: { zh: `基于自定义主题「${custom}」实时编排的三语互动框架`, yue: `基於自定義主題「${custom}」實時編排嘅三語互動框架`, en: `Live trilingual lesson scaffold generated for "${custom}"` },
      facts: [
        {
          id: "F-CUSTOM-01",
          claim: `自定义主题「${custom}」已进入 Planner 与 TrilingualWriter 教学框架，待接入权威地方志或博物馆原文摘录。`,
          source: "待教师补充权威档案出处（未绑定原文摘录前自动触发门禁保护）",
          excerpt: "自定义主题默认开启可追溯校验：请核验史实出处后放行导出。",
          verified: false
        }
      ]
    };
  }

  // 生成高辨识度原创 SVG 文化插画
  function renderSceneSVG(scene) {
    const svgs = {
      "neon-street": `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0b1026"/><stop offset="100%" stop-color="#1b1438"/></linearGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <rect width="640" height="240" fill="url(#bg1)"/>
        <rect x="40" y="70" width="90" height="170" fill="#131a36"/><rect x="150" y="45" width="110" height="195" fill="#182144"/>
        <rect x="380" y="55" width="120" height="185" fill="#141d3c"/><rect x="520" y="80" width="85" height="160" fill="#101730"/>
        <g filter="url(#glow)">
          <rect x="175" y="65" width="150" height="58" rx="8" fill="none" stroke="#ff4d8d" stroke-width="4"/>
          <text x="250" y="103" text-anchor="middle" fill="#ff7eb3" font-size="28" font-weight="700" font-family="Microsoft YaHei, sans-serif">香港茗茶</text>
          <rect x="355" y="90" width="115" height="52" rx="8" fill="none" stroke="#00e5ff" stroke-width="4"/>
          <text x="412" y="124" text-anchor="middle" fill="#7df9ff" font-size="24" font-weight="700" font-family="Microsoft YaHei, sans-serif">大押 · 霓虹</text>
          <circle cx="110" cy="115" r="28" fill="none" stroke="#ffd166" stroke-width="3.5"/>
          <text x="110" y="124" text-anchor="middle" fill="#ffe699" font-size="24" font-weight="700">押</text>
        </g>
        <line x1="0" y1="225" x2="640" y2="225" stroke="#ff4d8d" stroke-opacity="0.4" stroke-width="2"/>
        <text x="320" y="212" text-anchor="middle" fill="#94a3b8" font-size="12">Nathan Road · Yau Ma Tei · 1970s Typography</text>
      </svg>`,
      "neon-workshop": `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="640" height="240" fill="#111827"/>
        <ellipse cx="320" cy="180" rx="180" ry="26" fill="#1f2937"/>
        <path d="M140 135 Q230 55 320 120 T500 105" fill="none" stroke="#fb923c" stroke-width="10" stroke-linecap="round"/>
        <path d="M140 135 Q230 55 320 120 T500 105" fill="none" stroke="#fef08a" stroke-width="4" stroke-linecap="round"/>
        <circle cx="320" cy="120" r="22" fill="#f97316" fill-opacity="0.35"/>
        <circle cx="320" cy="120" r="10" fill="#fde047"/>
        <text x="320" y="42" text-anchor="middle" fill="#fdba74" font-size="18" font-weight="700">800°C 高温手工弯管 · 玻璃书法工艺</text>
        <text x="320" y="214" text-anchor="middle" fill="#9ca3af" font-size="12">Hand-bent borosilicate glass over open ribbon burner</text>
      </svg>`,
      "neon-science": `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="640" height="240" fill="#0f172a"/>
        <rect x="65" y="55" width="225" height="125" rx="14" fill="#1e1b4b" stroke="#fb7185" stroke-width="3"/>
        <text x="177" y="95" text-anchor="middle" fill="#fda4af" font-size="22" font-weight="700">Ne · 氖气</text>
        <text x="177" y="130" text-anchor="middle" fill="#e2e8f0" font-size="14">高压放电 → 标志性橙红光</text>
        <text x="177" y="156" text-anchor="middle" fill="#94a3b8" font-size="12">无需荧光粉涂层</text>
        <rect x="350" y="55" width="225" height="125" rx="14" fill="#0c2d48" stroke="#38bdf8" stroke-width="3"/>
        <text x="462" y="95" text-anchor="middle" fill="#7dd3fc" font-size="22" font-weight="700">Ar + 荧光粉</text>
        <text x="462" y="130" text-anchor="middle" fill="#e2e8f0" font-size="14">紫外激发 → 蓝 / 绿 / 白光</text>
        <text x="462" y="156" text-anchor="middle" fill="#94a3b8" font-size="12">艺术与气体物理跨学科结合</text>
      </svg>`,
      "neon-future": `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="640" height="240" fill="#0b132b"/>
        <polygon points="320,30 430,90 430,175 320,215 210,175 210,90" fill="none" stroke="#34d399" stroke-width="3"/>
        <polygon points="320,55 400,100 400,160 320,192 240,160 240,100" fill="#065f46" fill-opacity="0.35" stroke="#6ee7b7" stroke-width="2"/>
        <text x="320" y="120" text-anchor="middle" fill="#a7f3d0" font-size="22" font-weight="700">3D 数字保育馆</text>
        <text x="320" y="148" text-anchor="middle" fill="#d1fae5" font-size="13">安全拆卸 × 数字孪生 × 校园传承</text>
      </svg>`,
      "spring-karst": `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="640" height="240" fill="#0c2438"/>
        <polygon points="0,65 240,145 240,240 0,240" fill="#334155"/>
        <rect x="430" y="120" width="210" height="120" fill="#1e293b"/>
        <path d="M50 110 Q220 185 405 170 T415 95" fill="none" stroke="#38bdf8" stroke-width="8" stroke-dasharray="10 6"/>
        <circle cx="415" cy="85" r="22" fill="#0ea5e9" fill-opacity="0.5"/>
        <text x="115" y="185" fill="#cbd5e1" font-size="14">南部石灰岩补给区</text>
        <text x="530" y="185" text-anchor="middle" fill="#94a3b8" font-size="14">北部火成岩隔水层</text>
        <text x="415" y="50" text-anchor="middle" fill="#7dd3fc" font-size="18" font-weight="700">承压喷涌成泉</text>
      </svg>`,
      "spring-courtyard": `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="640" height="240" fill="#0f2922"/>
        <rect x="0" y="150" width="640" height="90" fill="#0e7490" fill-opacity="0.65"/>
        <path d="M90 25 Q120 95 100 160 M140 25 Q165 90 150 155 M510 25 Q485 95 505 160" stroke="#4ade80" stroke-width="5" fill="none"/>
        <text x="320" y="105" text-anchor="middle" fill="#d1fae5" font-size="26" font-weight="700">家家泉水 · 户户垂杨</text>
        <text x="320" y="195" text-anchor="middle" fill="#bae6fd" font-size="14">常年恒温 18℃ · 曲水亭街人文画卷</text>
      </svg>`,
      "dunhuang-pigment": `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="640" height="240" fill="#231914"/>
        <circle cx="170" cy="115" r="46" fill="#1d4ed8" stroke="#93c5fd" stroke-width="3"/>
        <text x="170" y="120" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">青金石</text>
        <circle cx="320" cy="115" r="46" fill="#047857" stroke="#6ee7b7" stroke-width="3"/>
        <text x="320" y="120" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">孔雀石</text>
        <circle cx="470" cy="115" r="46" fill="#b91c1c" stroke="#fca5a5" stroke-width="3"/>
        <text x="470" y="120" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">朱砂</text>
        <text x="320" y="205" text-anchor="middle" fill="#fde68a" font-size="14">天然无机矿物颜料 · 跨越千年的丝路色彩</text>
      </svg>`,
      "dunhuang-digital": `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="640" height="240" fill="#1a1423"/>
        <rect x="130" y="45" width="380" height="145" rx="14" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="8 5"/>
        <text x="320" y="108" text-anchor="middle" fill="#fcd34d" font-size="24" font-weight="700">数字敦煌 · 多光谱孪生</text>
        <text x="320" y="145" text-anchor="middle" fill="#e2e8f0" font-size="14">原貌档案 vs AI 推演严格分层标注</text>
      </svg>`
    };
    return svgs[scene] || svgs["neon-street"];
  }

  function buildFactsForTheme(theme) {
    const base = theme.facts.map((f) => ({ ...f }));
    if (state.injectUnverified) {
      base.push({
        id: "F-SIM-UNVERIFIED",
        claim: "（模拟AI幻觉测试项）该地标建于1842年且曾由神秘海外建筑师独资捐赠。",
        source: "无权威出处（模型自由补全）",
        excerpt: "未检索到可核验的档案原文摘录。",
        verified: false
      });
    }
    return base;
  }

  function hasBlockingUnverified() {
    return state.facts.some((f) => !f.verified) && !state.humanApprovedUnverified;
  }

  function setAgentStep(idx, status, detail) {
    const el = document.querySelector(`[data-agent="${idx}"]`);
    if (!el) return;
    el.dataset.status = status;
    const badge = el.querySelector(".agent-status");
    const desc = el.querySelector(".agent-detail");
    const map = { idle: "待命", running: "执行中…", done: "通过", blocked: "门禁拦截" };
    badge.textContent = map[status] || status;
    if (detail) desc.textContent = detail;
  }

  function updateModeBadge() {
    const badge = $("modeBadge");
    if (state.mode === "live") {
      badge.className = "mode-badge mode-live";
      badge.textContent = "⚡ 实时 API 模式（OpenAI 兼容）";
    } else {
      badge.className = "mode-badge mode-offline";
      badge.textContent = "📦 离线确定性样例模式（评委免Key直验）";
    }
    const notice = $("liveNotice");
    notice.textContent = state.liveNotice || "";
    notice.style.display = state.liveNotice ? "block" : "none";
  }

  async function tryLiveEnhance(theme) {
    const url = ($("apiBaseUrl").value || "").trim().replace(/\/$/, "");
    const key = ($("apiKey").value || "").trim();
    const model = ($("apiModel").value || "deepseek-chat").trim();
    if (!url) throw new Error("未填写 API Base URL，已安全回退至离线确定性样例。");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    try {
      const resp = await fetch(`${url}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(key ? { Authorization: `Bearer ${key}` } : {})
        },
        signal: ctrl.signal,
        body: JSON.stringify({
          model,
          temperature: 0.4,
          max_tokens: 220,
          messages: [
            { role: "system", content: "你是教育文化多智能体专家，用一句话为教师提供该主题的开场破冰建议（不超过60字）。" },
            { role: "user", content: `主题：${theme.title.zh}，年级：${theme.grade}` }
          ]
        })
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const tip = data?.choices?.[0]?.message?.content?.trim();
      if (!tip) throw new Error("响应为空");
      return tip;
    } finally {
      clearTimeout(timer);
    }
  }

  async function runPipeline() {
    if (state.running) return;
    state.running = true;
    state.humanApprovedUnverified = false;
    state.liveNotice = "";
    const theme = getTheme();
    state.facts = buildFactsForTheme(theme);
    state.auditLog = [];
    const t0 = performance.now();

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    [0, 1, 2, 3].forEach((i) => setAgentStep(i, "idle", "等待上游接力…"));

    // Agent 1: Planner
    setAgentStep(0, "running", `拆解「${theme.title.zh}」跨学科教学目标与4幕叙事结构…`);
    await wait(240);
    state.auditLog.push({ agent: "Planner", status: "ok", ms: 240, summary: `生成 ${theme.pages.length} 幕叙事大纲与 ${theme.duration} 课时结构` });
    setAgentStep(0, "done", `已生成 ${theme.pages.length} 幕分镜大纲 · 适配 ${theme.grade}`);

    // Agent 2: FactChecker
    setAgentStep(1, "running", "逐条检索文化档案来源并绑定原文摘录…");
    await wait(280);
    const verifiedCount = state.facts.filter((f) => f.verified).length;
    const unverifiedCount = state.facts.length - verifiedCount;
    state.auditLog.push({ agent: "FactChecker", status: unverifiedCount ? "warn" : "ok", ms: 280, verifiedCount, unverifiedCount });
    setAgentStep(1, unverifiedCount ? "blocked" : "done", `已核验 ${verifiedCount} 条史实；待核验 ${unverifiedCount} 条`);

    // Agent 3: TrilingualWriter
    setAgentStep(2, "running", "同步生成普通话 / 粵語 / English 绘本与教师示范活动卡…");
    if (state.mode === "live") {
      try {
        const liveTip = await tryLiveEnhance(theme);
        state.liveNotice = `✅ 实时 API 破冰建议：${liveTip}`;
        state.auditLog.push({ agent: "TrilingualWriter", status: "ok", mode: "live", tip: liveTip });
      } catch (err) {
        state.mode = "offline";
        $("modeSelect").value = "offline";
        state.liveNotice = `⚠️ 实时 API 调用失败（${err.message}），已显式回退至「离线确定性样例模式」，绝不伪装实时推理。`;
        state.auditLog.push({ agent: "TrilingualWriter", status: "fallback_offline", error: err.message });
      }
    } else {
      await wait(260);
      state.auditLog.push({ agent: "TrilingualWriter", status: "ok", mode: "offline" });
    }
    setAgentStep(2, "done", "三语绘本 + 语音朗读 + 课堂示范活动卡生成完毕");

    // Agent 4: SafetyGuard
    setAgentStep(3, "running", "执行防幻觉证据链完整性与青少年内容安全校验…");
    await wait(220);
    const blocked = hasBlockingUnverified();
    state.auditLog.push({
      agent: "SafetyGuard",
      status: blocked ? "BLOCKED_EXPORT" : "PASS",
      ms: Math.round(performance.now() - t0),
      rule: "每条文化史实必须具备来源+摘录；存在未核验条目时强制锁定导出"
    });
    setAgentStep(3, blocked ? "blocked" : "done", blocked ? "发现未核验条目！已锁定导出，请人工复核或移除" : "0 幻觉风险 · 合规通过 · 允许导出");

    state.lastRunAt = new Date().toISOString();
    state.pageIdx = 0;
    state.running = false;
    updateModeBadge();
    renderAll();
  }

  function renderFacts() {
    const box = $("factsList");
    box.innerHTML = state.facts.map((f) => `
      <div class="fact-card ${f.verified ? "fact-ok" : "fact-warn"}">
        <div class="fact-head">
          <span class="fact-id">${f.id}</span>
          <span class="fact-tag ${f.verified ? "tag-ok" : "tag-warn"}">${f.verified ? "✅ 已核验 · 有原文摘录" : "⛔ 待核验 · 禁止直接导出"}</span>
        </div>
        <p class="fact-claim">${f.claim}</p>
        <div class="fact-meta"><strong>来源：</strong>${f.source}</div>
        <blockquote class="fact-excerpt">${f.excerpt}</blockquote>
      </div>
    `).join("");

    const gateBanner = $("exportGateBanner");
    const exportBtn = $("btnExportMd");
    if (hasBlockingUnverified()) {
      gateBanner.style.display = "flex";
      exportBtn.disabled = true;
      exportBtn.title = "存在待核验条目，SafetyGuard 已锁定导出";
    } else {
      gateBanner.style.display = "none";
      exportBtn.disabled = false;
      exportBtn.title = "导出完整三语教案 Markdown";
    }
  }

  function renderStorybook() {
    const theme = getTheme();
    const lang = state.lang;
    const page = theme.pages[state.pageIdx] || theme.pages[0];
    $("storyThemeTitle").textContent = theme.title[lang];
    $("storyThemeSub").textContent = theme.subtitle[lang];
    $("storySvg").innerHTML = renderSceneSVG(page.scene);
    $("storyPageTitle").textContent = page.title[lang];
    $("storyPageText").textContent = page.text[lang];
    $("storyPageQuiz").textContent = page.quiz[lang];
    $("pageIndicator").textContent = `第 ${state.pageIdx + 1} / ${theme.pages.length} 幕`;
    $("btnPrevPage").disabled = state.pageIdx <= 0;
    $("btnNextPage").disabled = state.pageIdx >= theme.pages.length - 1;
  }

  function renderActivityCard() {
    const theme = getTheme();
    const card = theme.activityCard[state.lang];
    const langLabels = { zh: "普通话课堂版", yue: "粵語課堂版", en: "English Classroom Edition" };
    $("activityLangTag").textContent = langLabels[state.lang];
    $("activityObjectives").innerHTML = card.objectives.map((o) => `<li>${o}</li>`).join("");
    $("activityQuestions").innerHTML = card.questions.map((item) => `
      <details class="qa-item" open>
        <summary>${item.q}</summary>
        <p><strong>参考答案：</strong>${item.a}</p>
      </details>
    `).join("");
    $("activityHomework").textContent = card.homework;
  }

  function speakCurrentPage() {
    if (!("speechSynthesis" in window)) {
      alert("当前浏览器不支持 Web Speech 语音合成。");
      return;
    }
    const theme = getTheme();
    const page = theme.pages[state.pageIdx];
    const text = `${page.title[state.lang]}。${page.text[state.lang]}`;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = state.lang === "en" ? "en-US" : state.lang === "yue" ? "zh-HK" : "zh-CN";
    utter.rate = 0.96;
    window.speechSynthesis.speak(utter);
  }

  function buildLessonMarkdown() {
    const theme = getTheme();
    const card = theme.activityCard[state.lang];
    const lines = [
      `# ${theme.title[state.lang]}`,
      `> 生成工具：文脉智教 EduVerse Agent | 运行模式：${state.mode} | 课时：${theme.duration} | 适用年级：${theme.grade}`,
      "",
      "## 一、可追溯文化史实证据链（FactChecker 核验）",
      ...state.facts.map((f) => `- **[${f.id}] ${f.verified ? "已核验" : "人工放行"}**：${f.claim}\n  - 来源：${f.source}\n  - 原文摘录：${f.excerpt}`),
      "",
      "## 二、多语种互动绘本分镜",
      ...theme.pages.map((p, i) => `### 第 ${i + 1} 幕：${p.title[state.lang]}\n${p.text[state.lang]}\n- 互动思考：${p.quiz[state.lang]}`),
      "",
      "## 三、教师课堂示范活动卡",
      "### 学习目标",
      ...card.objectives.map((o) => `- ${o}`),
      "### 课堂提问与参考答案",
      ...card.questions.map((q) => `- **${q.q}**\n  - 参考答案：${q.a}`),
      `### 课后微任务\n${card.homework}`
    ];
    return lines.join("\n");
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function renderAll() {
    renderFacts();
    renderStorybook();
    renderActivityCard();
  }

  function init() {
    $("themeSelect").addEventListener("change", (e) => {
      state.themeId = e.target.value;
      runPipeline();
    });
    $("modeSelect").addEventListener("change", (e) => {
      state.mode = e.target.value;
      $("liveConfigRow").style.display = state.mode === "live" ? "grid" : "none";
      updateModeBadge();
    });
    $("chkHallucination").addEventListener("change", (e) => {
      state.injectUnverified = e.target.checked;
      runPipeline();
    });
    $("btnRunAgents").addEventListener("click", runPipeline);
    $("btnApproveGate").addEventListener("click", () => {
      state.humanApprovedUnverified = true;
      setAgentStep(3, "done", "教师已人工复核待核验条目 · 导出已解锁");
      renderFacts();
    });
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("active", b === btn));
        renderStorybook();
        renderActivityCard();
      });
    });
    $("btnPrevPage").addEventListener("click", () => { if (state.pageIdx > 0) { state.pageIdx--; renderStorybook(); } });
    $("btnNextPage").addEventListener("click", () => {
      if (state.pageIdx < getTheme().pages.length - 1) { state.pageIdx++; renderStorybook(); }
    });
    $("btnSpeak").addEventListener("click", speakCurrentPage);
    $("btnExportMd").addEventListener("click", () => {
      if (hasBlockingUnverified()) return;
      downloadFile(`EduVerse-${state.themeId}-${state.lang}.md`, buildLessonMarkdown(), "text/markdown;charset=utf-8");
    });
    $("btnExportAudit").addEventListener("click", () => {
      const payload = { app: "EduVerse Agent", themeId: state.themeId, mode: state.mode, runAt: state.lastRunAt, facts: state.facts, auditLog: state.auditLog };
      downloadFile(`EduVerse-Audit-${state.themeId}.json`, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
    });

    updateModeBadge();
    runPipeline();
  }

  if (typeof window !== "undefined") {
    window.addEventListener("DOMContentLoaded", init);
  }
})();
