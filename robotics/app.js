/* =====================================================================
   Robotics Study Hub — Pure Vanilla JS Interactive Engine
   Zero frameworks · Works via file:// double-click · Persists localStorage
   ===================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "robotics_study_hub_v1";

  const defaultState = {
    theme: "light",
    lang: "both", // 'both' | 'en' | 'ar'
    completed: {}, // { lessonId: true }
    quizAnswers: {}, // { lessonId: { qIdx: chosenIdx } }
    mcqBankAnswers: {}, // { mcqId: chosenIdx }
    route: "home",
    homeFilter: "all",
    homeSearch: "",
    qbank: {
      tab: "written", // 'written' | 'mcq'
      preset: "all", // 'all' | 'past-exams' | 'recording' | 'sensors' | 'labs' | 'sheets'
      search: "",
      lecture: "all",
      exam: "all",
      type: "all",
      openIds: {},
      mcq: {
        search: "",
        unit: "all",
        kind: "all",
        category: "all",
        status: "all",
        mockIds: null
      }
    }
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneFallback(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredCloneFallback(defaultState),
        ...parsed,
        completed: parsed.completed || {},
        quizAnswers: parsed.quizAnswers || {},
        mcqBankAnswers: parsed.mcqBankAnswers || {},
        qbank: {
          ...structuredCloneFallback(defaultState.qbank),
          ...(parsed.qbank || {}),
          openIds: {},
          mcq: { ...defaultState.qbank.mcq, ...((parsed.qbank && parsed.qbank.mcq) || {}), mockIds: null }
        }
      };
    } catch (e) {
      return structuredCloneFallback(defaultState);
    }
  }

  function structuredCloneFallback(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveState() {
    try {
      const toSave = {
        theme: state.theme,
        lang: state.lang,
        completed: state.completed,
        quizAnswers: state.quizAnswers,
        mcqBankAnswers: state.mcqBankAnswers
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  // Helpers
  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMatrix(rows) {
    if (!Array.isArray(rows)) return "";
    const trs = rows
      .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
      .join("");
    return `<table class="mat"><tbody>${trs}</tbody></table>`;
  }

  // Supports clean inline markup: [[mat: r1c1,r1c2; r2c1,r2c2]] or prebuilt HTML strings
  function formatRich(html) {
    return html || "";
  }

  function getCoreLessons() {
    const D = window.STUDY_DATA;
    return [...D.lectures, ...D.sections];
  }

  function getAllLessons() {
    const D = window.STUDY_DATA;
    return [...D.lectures, ...D.sections, ...(D.extras || [])];
  }

  function getAllInteractiveMcqs() {
    const D = window.STUDY_DATA;
    const extras = (D.extraMcqs || []).map((m) => ({
      ...m,
      backup: !!m.backup,
      sourceLabel: m.tag || "Exam Bank"
    }));
    const fromLessons = [];
    getAllLessons().forEach((lesson) => {
      const isBackup = !!lesson.backup || lesson.kind === "extra";
      const unitLabel = isBackup
        ? lesson.shortTitle
        : lesson.kind === "lecture"
        ? lesson.shortTitle
        : "Sections 1–9: Labs";
      const cat = isBackup
        ? "itr-backup"
        : lesson.kind === "section"
        ? "labs"
        : lesson.id === "lec5" || lesson.id === "lec6"
        ? "sensors"
        : "lesson";
      (lesson.quiz || []).forEach((q, idx) => {
        fromLessons.push({
          id: `lq-${lesson.id}-${idx}`,
          unit: unitLabel,
          category: cat,
          backup: isBackup,
          kind: (q.options || []).length === 2 ? "tf" : "mcq",
          tag: lesson.badge,
          sourceLabel: lesson.shortTitle,
          q: q.q,
          qAr: q.qAr || "",
          options: q.options || [],
          correct: q.correct,
          expEn: q.expEn || "",
          expAr: q.expAr || ""
        });
      });
    });
    return [...extras, ...fromLessons];
  }

  function getCoreInteractiveMcqs() {
    return getAllInteractiveMcqs().filter((m) => !m.backup);
  }

  function getLessonById(id) {
    return getAllLessons().find((l) => l.id === id) || null;
  }

  function getProgressStats() {
    const D = window.STUDY_DATA;
    const totalLec = D.lectures.length;
    const totalSec = D.sections.length;
    const total = totalLec + totalSec;
    const doneLec = D.lectures.filter((l) => state.completed[l.id]).length;
    const doneSec = D.sections.filter((s) => state.completed[s.id]).length;
    const done = doneLec + doneSec;
    const pct = total ? Math.round((done / total) * 100) : 0;

    let quizAnswered = 0;
    let quizCorrect = 0;
    getCoreLessons().forEach((lesson) => {
      const ansMap = state.quizAnswers[lesson.id] || {};
      (lesson.quiz || []).forEach((q, idx) => {
        if (ansMap[idx] !== undefined) {
          quizAnswered++;
          if (ansMap[idx] === q.correct) quizCorrect++;
        }
      });
    });

    return { total, done, pct, totalLec, doneLec, totalSec, doneSec, quizAnswered, quizCorrect };
  }

  // Theme & Language application
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function applyLang() {
    document.body.classList.remove("lang-both", "lang-en", "lang-ar");
    document.body.classList.add("lang-" + state.lang);
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
  }

  // Sidebar Rendering
  function renderSidebar() {
    const D = window.STUDY_DATA;
    const stats = getProgressStats();

    document.getElementById("sidebar-progress-pct").textContent = stats.pct + "%";
    document.getElementById("sidebar-progress-bar").style.width = stats.pct + "%";
    document.getElementById("sidebar-progress-count").textContent =
      `${stats.done} / ${stats.total} completed · تم إنجاز ${stats.done} من ${stats.total}`;
    const coreQbCount = D.questionBank.filter((q) => !q.backup).length;
    document.getElementById("nav-qbank-count").textContent =
      coreQbCount + getCoreInteractiveMcqs().length;

    const lecContainer = document.getElementById("nav-lectures");
    lecContainer.innerHTML = D.lectures
      .map((l) => {
        const done = !!state.completed[l.id];
        const active = state.route === "lesson:" + l.id;
        return `
          <button class="nav-item ${active ? "active" : ""}" data-route="lesson:${l.id}" type="button">
            <span class="nav-check ${done ? "done" : ""}">${done ? "✓" : ""}</span>
            <span class="nav-label">
              <span class="en-inline">${escapeHtml(l.shortTitle)}</span>
              <span class="ar-inline" dir="rtl">${escapeHtml(l.shortTitleAr)}</span>
            </span>
          </button>`;
      })
      .join("");

    const secContainer = document.getElementById("nav-sections");
    secContainer.innerHTML = D.sections
      .map((s) => {
        const done = !!state.completed[s.id];
        const active = state.route === "lesson:" + s.id;
        return `
          <button class="nav-item ${active ? "active" : ""}" data-route="lesson:${s.id}" type="button">
            <span class="nav-check ${done ? "done" : ""}">${done ? "✓" : ""}</span>
            <span class="nav-label">
              <span class="en-inline">${escapeHtml(s.shortTitle)}</span>
              <span class="ar-inline" dir="rtl">${escapeHtml(s.shortTitleAr)}</span>
            </span>
          </button>`;
      })
      .join("");

    const extraContainer = document.getElementById("nav-extras");
    if (extraContainer) {
      extraContainer.innerHTML = (D.extras || [])
        .map((x) => {
          const active = state.route === "lesson:" + x.id;
          return `
            <button class="nav-item ${active ? "active" : ""}" data-route="lesson:${x.id}" type="button">
              <span class="nav-emoji" style="font-size:0.82rem;opacity:0.8;">📦</span>
              <span class="nav-label">
                <span class="en-inline">${escapeHtml(x.shortTitle)}</span>
                <span class="ar-inline" dir="rtl">${escapeHtml(x.shortTitleAr)}</span>
              </span>
            </button>`;
        })
        .join("");
    }

    document.querySelectorAll(".sidebar-nav .nav-item[data-route]").forEach((btn) => {
      const r = btn.dataset.route;
      if (r === "home" || r === "exams" || r === "cheatsheet") {
        btn.classList.toggle("active", state.route === r);
      }
    });
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("show");
  }

  function navigate(route, scrollTop = true) {
    state.route = route;
    closeMobileSidebar();
    renderSidebar();
    renderMain();
    if (scrollTop) window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ==================== VIEW 1: HOME ====================
  function renderHome() {
    const D = window.STUDY_DATA;
    const stats = getProgressStats();
    const totalQuizCount = getCoreLessons().reduce((acc, l) => acc + (l.quiz ? l.quiz.length : 0), 0);
    const coreQbCount = D.questionBank.filter((q) => !q.backup).length;
    const coreMcqCount = getCoreInteractiveMcqs().length;
    const extrasList = D.extras || [];

    document.getElementById("topbar-title").textContent = "Home · Robotics ACE 322";

    const q = state.homeSearch.trim().toLowerCase();
    const filter = state.homeFilter;

    function matchLesson(item) {
      const isExtra = item.kind === "extra" || !!item.backup;
      if (filter === "backup") {
        if (!isExtra) return false;
      } else {
        if (isExtra && !q) return false;
        if (filter === "lectures" && item.kind !== "lecture") return false;
        if (filter === "sections" && item.kind !== "section") return false;
        if (filter === "completed" && !state.completed[item.id]) return false;
        if (filter === "remaining" && (isExtra || state.completed[item.id])) return false;
      }
      if (!q) return true;
      const hay = [
        item.title,
        item.titleAr,
        item.summary,
        item.summaryAr,
        ...(item.tags || []),
        ...(item.sources || []),
        ...(item.blocks || []).map((b) => (b.title || "") + " " + (b.titleAr || "") + " " + (b.en || "") + " " + (b.ar || ""))
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    }

    const filteredLectures = D.lectures.filter(matchLesson);
    const filteredSections = D.sections.filter(matchLesson);
    const filteredExtras = extrasList.filter(matchLesson);

    // Search hits in Question Bank & Cheatsheet when query is active
    let extraHitsHtml = "";
    if (q.length >= 2) {
      const qHits = D.questionBank
        .filter((item) =>
          (item.question + " " + (item.questionAr || "") + " " + item.source + " " + item.topic + " " + (item.answer || ""))
            .toLowerCase()
            .includes(q)
        )
        .slice(0, 6);
      const cHits = D.cheatsheet
        .filter((c) => (c.title + " " + c.titleAr + " " + c.en + " " + c.ar).toLowerCase().includes(q))
        .slice(0, 4);

      if (qHits.length || cHits.length) {
        extraHitsHtml = `<div class="search-hits">
          <div style="font-size:0.8rem;font-weight:700;color:var(--text-soft);margin-bottom:8px;">
            <span class="en-inline">Also matched in Exams &amp; Cheatsheet:</span>
            <span class="ar-inline" dir="rtl">نتائج إضافية في الامتحانات وملخص القوانين:</span>
          </div>
          ${qHits
            .map(
              (h) => `<button class="search-hit-item" data-jump-q="${escapeHtml(h.id)}" type="button">
                <span><strong>${escapeHtml(h.source)}</strong> — ${escapeHtml(h.shortLabel)}</span>
                <span class="badge badge-purple">Q-Bank</span>
              </button>`
            )
            .join("")}
          ${cHits
            .map(
              (c) => `<button class="search-hit-item" data-jump-cheat="${escapeHtml(c.id)}" type="button">
                <span><strong>${escapeHtml(c.title)}</strong></span>
                <span class="badge badge-teal">Cheatsheet</span>
              </button>`
            )
            .join("")}
        </div>`;
      }
    }

    function renderCard(item) {
      const isExtra = item.kind === "extra" || !!item.backup;
      const done = !isExtra && !!state.completed[item.id];
      const ansMap = state.quizAnswers[item.id] || {};
      const qTotal = (item.quiz || []).length;
      const qDone = Object.keys(ansMap).length;
      const badgeCls = isExtra ? "badge-warn" : item.kind === "lecture" ? "badge-blue" : "badge-teal";
      return `
        <article class="lesson-card ${done ? "completed" : ""}" data-open-lesson="${item.id}" tabindex="0" role="button" ${isExtra ? 'style="border-style:dashed;opacity:0.95;"' : ""}>
          <div class="card-top">
            <span class="badge ${badgeCls}">${escapeHtml(item.badge)}</span>
            ${
              isExtra
                ? `<span class="badge badge-purple">📦 <span class="en-inline">Optional Backup</span><span class="ar-inline">احتياطي فقط</span></span>`
                : done
                ? `<span class="badge badge-green">✓ <span class="en-inline">Completed</span><span class="ar-inline">مكتمل</span></span>`
                : `<span class="badge badge-warn"><span class="en-inline">To Study</span><span class="ar-inline">لم يُدرس بعد</span></span>`
            }
          </div>
          <h3 class="en-block">${escapeHtml(item.title)}</h3>
          <div class="ar-title ar-block">${escapeHtml(item.titleAr)}</div>
          <p class="en-block">${escapeHtml(item.summary)}</p>
          <p class="ar-block" style="font-size:0.84rem;color:var(--text-muted);">${escapeHtml(item.summaryAr)}</p>
          <div class="card-meta">
            <span>🎬 ${(item.videos || []).length} videos · ❓ ${qDone}/${qTotal} quiz</span>
            <span style="color:var(--primary);font-weight:700;">
              <span class="en-inline">Open →</span>
              <span class="ar-inline">افتح ←</span>
            </span>
          </div>
        </article>`;
    }

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <section class="hero-card">
        <div class="hero-eyebrow">🤖 Menoufia University · FEE · ACE 322 / ACE 351 / MEC 403</div>
        <h1 class="en-block">Industrial Robotics &amp; Embedded Labs — Interactive Study Hub</h1>
        <div class="ar-block" style="font-size:1.35rem;font-weight:800;">منصة مذاكرة مادة الروبوتات الصناعية والمعامل — شرح مبسط بالعربي والإنجليزي</div>
        <p class="hero-sub en-block">Complete bilingual explanations for Dr. Tarek Y. Khedr's ACE 322 lectures (1–8 + all 8 recordings), Raspberry Pi Labs 1–9 (enriched with <code>sec 1–6</code>, <code>PWM_Task</code> &amp; <code>Motor_Connections</code>), all 6 Past Exams (2022–2026), Official Quiz 1 (Ch. 1) &amp; 43 Sheet Solutions — with extra ITR modules cleanly separated under Optional Backup.</p>
        <p class="ar-block" style="opacity:0.93;font-size:0.93rem;">شرح شامل ومبسط لمنهج د. طارق خضر الأساسي (8 محاضرات + الريكوردات) ومعامل الراسبيري باي الـ 9 (بإضافات مجلد New العملية) مع جميع الامتحانات السابقة وكويز 1 وشيتات الكتاب — مع فصل موضوعات منهج ITR غير المشروحة في قسم احتياطي مستقل حتى لا تشتتك.</p>

        <div class="hero-progress-wrap">
          <div class="hero-progress-row">
            <span>
              <strong class="en-inline">Core Study Progress: ${stats.done} / ${stats.total} units (${stats.pct}%)</strong>
              <strong class="ar-inline" dir="rtl">التقدم في منهجك الأساسي: ${stats.done} من ${stats.total} (${stats.pct}%)</strong>
            </span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;" data-route-btn="exams" type="button">📝 Question Bank (${coreQbCount + coreMcqCount} Core)</button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;" data-route-btn="cheatsheet" type="button">⚡ Cheatsheet</button>
              <button class="btn btn-sm" id="reset-progress-btn" style="background:rgba(15,23,42,0.35);color:#fff;" type="button">↺ Reset</button>
            </div>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${stats.pct}%"></div>
          </div>
        </div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">${stats.doneLec} / ${stats.totalLec}</div>
          <div class="stat-label"><span class="en-block">Lectures Completed</span><span class="ar-block">المحاضرات المكتملة</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--teal);">${stats.doneSec} / ${stats.totalSec}</div>
          <div class="stat-label"><span class="en-block">Sections &amp; Labs Done</span><span class="ar-block">السكاشن المكتملة</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--purple);">${coreQbCount}</div>
          <div class="stat-label"><span class="en-block">Core Solved Exam Qs</span><span class="ar-block">مسائل الامتحانات والمنهج</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--success);">${stats.quizCorrect} / ${totalQuizCount}</div>
          <div class="stat-label"><span class="en-block">Core Quiz Correct</span><span class="ar-block">إجابات مراجعة المنهج</span></div>
        </div>
      </section>

      ${
        D.unimatePlaylist
          ? `<section class="unimate-strip">
              <div class="unimate-strip-head">
                <div>
                  <div class="en-block" style="font-weight:800;font-size:0.95rem;">🎬 ${escapeHtml(D.unimatePlaylist.titleEn)}</div>
                  <div class="ar-block" style="font-weight:700;font-size:0.92rem;color:var(--teal);">${escapeHtml(D.unimatePlaylist.titleAr)}</div>
                </div>
                <a class="btn btn-primary btn-sm" href="${escapeHtml(D.unimatePlaylist.url)}" target="_blank" rel="noopener noreferrer">▶ Full Playlist · القائمة كاملة</a>
              </div>
              <div class="unimate-chips">
                ${D.unimatePlaylist.items
                  .map(
                    (it) => `
                    <a class="unimate-chip" href="${escapeHtml(it.url)}" target="_blank" rel="noopener noreferrer">
                      <span class="unimate-chip-title">▶ ${escapeHtml(it.label)}</span>
                      <span class="unimate-chip-meta">${escapeHtml(it.lec)} · ⏱ ${escapeHtml(it.duration)}</span>
                    </a>`
                  )
                  .join("")}
              </div>
            </section>`
          : ""
      }

      <section class="search-panel">
        <div class="search-input-wrap">
          <span class="search-icon">🔍</span>
          <input id="home-search-input" class="search-input" type="search"
            value="${escapeHtml(state.homeSearch)}"
            placeholder="Search lectures, labs, formulas, D-H, PWM, L298N, exams... | ابحث في المحاضرات والسكاشن والقوانين..." />
          ${state.homeSearch ? `<button id="home-search-clear" class="search-clear" type="button" aria-label="Clear search">✕</button>` : ""}
        </div>
        <div class="filter-pills">
          ${[
            ["all", `All Core (${stats.total}) · منهجك الأساسي`],
            ["lectures", `📚 Lectures (${stats.totalLec}) · المحاضرات`],
            ["sections", `🔧 Sections & Labs (${stats.totalSec}) · السكاشن`],
            ["remaining", "⏳ Remaining · المتبقي"],
            ["completed", "✓ Completed · المكتمل"],
            ["backup", `📦 Backup / ITR (${extrasList.length}) · احتياطي`]
          ]
            .map(
              ([val, lbl]) =>
                `<button class="pill-btn ${filter === val ? "active" : ""}" data-home-filter="${val}" type="button">${lbl}</button>`
            )
            .join("")}
        </div>
        ${extraHitsHtml}
      </section>

      ${
        filteredLectures.length
          ? `<div class="section-heading">
              <h2><span class="en-inline">📚 Core Lectures (1–${stats.totalLec})</span> <span class="ar-inline" dir="rtl">محاضراتك الأساسية (د. طارق)</span></h2>
              <span style="font-size:0.84rem;color:var(--text-soft);">Dr. Tarek Y. Khedr · ACE 322 Kinematics, D-H, Ch. 9 Sensors &amp; Recordings</span>
            </div>
            <div class="cards-grid">${filteredLectures.map(renderCard).join("")}</div>`
          : ""
      }

      ${
        filteredSections.length
          ? `<div class="section-heading">
              <h2><span class="en-inline">🔧 Sections &amp; Labs (1–${stats.totalSec})</span> <span class="ar-inline" dir="rtl">السكاشن والمعامل (داخلة في الفاينال)</span></h2>
              <span style="font-size:0.84rem;color:var(--text-soft);">Eng. Heba &amp; Eng. Ahmed · Raspberry Pi, GPIO, Sensors, SPI, PWM &amp; Motors</span>
            </div>
            <div class="cards-grid">${filteredSections.map(renderCard).join("")}</div>`
          : ""
      }

      ${
        filteredExtras.length
          ? `<div class="callout callout-warn" style="margin-top:24px;">
              <div class="callout-title">📦 Optional Backup Modules (ITR — Dr. Emad) · قسم احتياطي غير مشروح عند د. طارق</div>
              <div class="bilingual-pair">
                <div class="en-block">These 4 modules from the <code>new</code> folder (Grübler DoF, Extended Sensors, Hydraulic/Pneumatic Actuators, Gears &amp; Sheet 5) are <strong>NOT part of Dr. Tarek's ACE 322 lectures</strong> and are <strong>excluded from your Core Study Progress (17) &amp; Mock Exam</strong>. Keep them purely as optional backup reference!</div>
                <div class="ar-block">هذه الوحدات الـ 4 من مجلد <code>new</code> (جروبلر، الحساسات المتقدمة، الهيدروليك/الهوائي، التروس وشيت 5) <strong>غير مشروحة في محاضرات د. طارق</strong> ومفصولة عن نسبة إنجازك (17) وعن الامتحان التجريبي — محفوظة هنا كمرجع احتياطي فقط لو احتجتها.</div>
              </div>
            </div>
            <div class="cards-grid">${filteredExtras.map(renderCard).join("")}</div>`
          : filter === "all" && !q && extrasList.length
          ? `<section class="content-section" style="margin-top:28px;border-style:dashed;opacity:0.92;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
                <div>
                  <div class="en-block" style="font-weight:700;font-size:0.95rem;">📦 Optional Backup Reference (${extrasList.length} ITR Modules + 72 Backup Qs)</div>
                  <div class="ar-block" style="font-size:0.88rem;color:var(--text-muted);">محتوى احتياطي من مجلد <code>new</code> (منهج د. عماد ITR — غير مشروح عند د. طارق، غير محسوب في نسبة الإنجاز أو الامتحان التجريبي).</div>
                </div>
                <button class="btn btn-outline btn-sm" data-home-filter="backup" type="button">📦 View Backup Modules · عرض الاحتياطي</button>
              </div>
            </section>`
          : ""
      }

      ${
        !filteredLectures.length && !filteredSections.length && !filteredExtras.length
          ? `<div class="empty-state">
              <div class="en-block">No matching lessons found for "${escapeHtml(state.homeSearch)}".</div>
              <div class="ar-block">لا توجد محاضرات أو سكاشن مطابقة لبحثك.</div>
            </div>`
          : ""
      }
    `;

    // Bind events
    const searchInput = document.getElementById("home-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.homeSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderHome();
        const fresh = document.getElementById("home-search-input");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      });
    }
    const clearBtn = document.getElementById("home-search-clear");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.homeSearch = "";
        renderHome();
      });
    }
    document.querySelectorAll("[data-home-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.homeFilter = btn.dataset.homeFilter;
        renderHome();
      });
    });
    document.querySelectorAll("[data-open-lesson]").forEach((card) => {
      const open = () => navigate("lesson:" + card.dataset.openLesson);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
    document.querySelectorAll("[data-route-btn]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.routeBtn));
    });
    document.querySelectorAll("[data-jump-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.jumpQ;
        const hitObj = D.questionBank.find((x) => x.id === qid);
        state.qbank.tab = "written";
        state.qbank.preset = hitObj && hitObj.backup ? "itr-backup" : "all";
        state.qbank.search = state.homeSearch;
        state.qbank.lecture = "all";
        state.qbank.exam = "all";
        state.qbank.type = "all";
        state.qbank.openIds[qid] = true;
        navigate("exams", false);
        setTimeout(() => {
          const el = document.getElementById("q-" + qid);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
    });
    document.querySelectorAll("[data-jump-cheat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.jumpCheat;
        navigate("cheatsheet", false);
        setTimeout(() => {
          const el = document.getElementById("cheat-" + targetId);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
    });
    const resetBtn = document.getElementById("reset-progress-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("Reset all completed lessons and quiz answers?\nهل تريد إعادة تعيين جميع المحاضرات المكتملة وإجابات الكويزات؟")) {
          state.completed = {};
          state.quizAnswers = {};
          state.mcqBankAnswers = {};
          saveState();
          renderSidebar();
          renderHome();
        }
      });
    }
  }

  // ==================== VIEW 2: LESSON / SECTION DETAIL ====================
  function renderLesson(lessonId) {
    const D = window.STUDY_DATA;
    const lesson = getLessonById(lessonId);
    if (!lesson) {
      navigate("home");
      return;
    }

    const isExtra = lesson.kind === "extra" || !!lesson.backup;
    const list = isExtra ? D.extras || [] : getCoreLessons();
    const idx = list.findIndex((l) => l.id === lessonId);
    const done = !isExtra && !!state.completed[lesson.id];
    const prevLesson = idx > 0 ? list[idx - 1] : null;
    const nextLesson = idx < list.length - 1 ? list[idx + 1] : null;

    document.getElementById("topbar-title").textContent = lesson.shortTitle;

    const blocksHtml = (lesson.blocks || [])
      .map((b) => {
        let extra = "";
        if (b.points && b.points.length) {
          extra += `<div class="bullet-list">${b.points
            .map(
              (p) => `
              <div class="bullet-card">
                ${p.head ? `<div class="bullet-card-title">${formatRich(p.head)}</div>` : ""}
                <div class="bilingual-pair">
                  <div class="en-block">${formatRich(p.en)}</div>
                  <div class="ar-block">${formatRich(p.ar)}</div>
                </div>
              </div>`
            )
            .join("")}</div>`;
        }
        if (b.formulas && b.formulas.length) {
          extra += b.formulas
            .map(
              (f) => `
              <div class="formula-box">
                ${f.label ? `<div class="formula-label">${escapeHtml(f.label)}</div>` : ""}
                <div class="math-line">${formatRich(f.html)}</div>
                ${f.ar ? `<div class="ar-block" style="margin-top:8px;font-size:0.88rem;color:var(--text-muted);">${formatRich(f.ar)}</div>` : ""}
              </div>`
            )
            .join("");
        }
        if (b.table) {
          extra += `<div class="table-wrap"><table class="study-table">
            <thead><tr>${b.table.headers.map((h) => `<th>${formatRich(h)}</th>`).join("")}</tr></thead>
            <tbody>${b.table.rows
              .map((r) => `<tr>${r.map((c) => `<td>${formatRich(c)}</td>`).join("")}</tr>`)
              .join("")}</tbody>
          </table></div>`;
        }
        if (b.diagram) {
          extra += `<div class="diagram-box">
            ${b.diagram.svg}
            ${b.diagram.caption ? `<div class="diagram-caption">${formatRich(b.diagram.caption)}</div>` : ""}
          </div>`;
        }
        if (b.code) {
          extra += `<div class="code-block-wrap">
            <div class="code-header">
              <span>${escapeHtml(b.code.title || "Python / Code")}</span>
              <button class="copy-btn" type="button">Copy</button>
            </div>
            <pre class="code-pre"><code>${escapeHtml(b.code.text)}</code></pre>
          </div>`;
        }
        if (b.callout) {
          const cls =
            b.callout.type === "warn"
              ? "callout-warn"
              : b.callout.type === "exam"
              ? "callout-exam"
              : "callout-tip";
          extra += `<div class="callout ${cls}">
            <div class="callout-title">${escapeHtml(b.callout.title)}</div>
            <div class="bilingual-pair">
              <div class="en-block">${formatRich(b.callout.en)}</div>
              <div class="ar-block">${formatRich(b.callout.ar)}</div>
            </div>
          </div>`;
        }

        return `
          <section class="content-section">
            <div class="content-section-head">
              <h2 class="en-block">${formatRich(b.title)}</h2>
              <div class="ar-block">${formatRich(b.titleAr)}</div>
            </div>
            ${
              b.en || b.ar
                ? `<div class="bilingual-pair">
                    ${b.en ? `<div class="en-block">${formatRich(b.en)}</div>` : ""}
                    ${b.ar ? `<div class="ar-block">${formatRich(b.ar)}</div>` : ""}
                  </div>`
                : ""
            }
            ${extra}
          </section>`;
      })
      .join("");

    // Recommended Videos
    const videosHtml =
      lesson.videos && lesson.videos.length
        ? `<section class="content-section">
            <div class="content-section-head">
              <h2 class="en-block">🎬 Recommended YouTube Videos</h2>
              <div class="ar-block">🎬 فيديوهات يوتيوب مقترحة للشرح (عربي + إنجليزي)</div>
            </div>
            <div class="videos-grid">
              ${lesson.videos
                .map(
                  (v) => `
                  <a class="video-card ${v.featured ? "featured" : ""}" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">
                    <div class="video-card-top">
                      <span class="yt-pill">${v.featured ? "⭐ Menoufia Unimate" : "▶ YouTube"}</span>
                      <span class="badge ${v.featured ? "badge-warn" : v.lang === "AR" ? "badge-teal" : "badge-blue"}">${
                        v.featured
                          ? `نفس منهج د. طارق${v.duration ? " · " + escapeHtml(v.duration) : ""}`
                          : v.lang === "AR"
                          ? "عربي · Arabic"
                          : "English"
                      }</span>
                    </div>
                    <div class="video-title" dir="${v.lang === "AR" ? "rtl" : "ltr"}">${escapeHtml(v.title)}</div>
                    <div class="video-note" dir="${v.lang === "AR" ? "rtl" : "ltr"}">${escapeHtml(v.note)}</div>
                  </a>`
                )
                .join("")}
            </div>
          </section>`
        : "";

    // Interactive Quick Review Quiz
    const quizList = lesson.quiz || [];
    const ansMap = state.quizAnswers[lesson.id] || {};
    const qCorrectCount = quizList.filter((q, i) => ansMap[i] === q.correct).length;
    const qAnsweredCount = Object.keys(ansMap).length;
    const letters = ["A", "B", "C", "D"];

    const quizHtml = quizList.length
      ? `<section class="quiz-section" id="lesson-quiz">
          <div class="quiz-header">
            <div>
              <h2 class="en-block" style="margin:0;font-size:1.2rem;">✅ Quick Review Quiz (${quizList.length} Questions)</h2>
              <div class="ar-block" style="font-size:1.02rem;font-weight:700;color:var(--teal);">✅ أسئلة مراجعة سريعة على الدرس (${quizList.length} أسئلة)</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="quiz-score-pill" id="quiz-score-pill">Score: ${qCorrectCount} / ${quizList.length} (${qAnsweredCount} answered)</span>
              <button class="btn btn-outline btn-sm" id="quiz-reset-btn" type="button">↺ Retry</button>
            </div>
          </div>

          ${quizList
            .map((q, qIdx) => {
              const chosen = ansMap[qIdx];
              const isAnswered = chosen !== undefined;
              const isRight = chosen === q.correct;
              return `
                <div class="quiz-card" data-qidx="${qIdx}">
                  <div class="quiz-q-num">Question ${qIdx + 1} of ${quizList.length}</div>
                  <div class="bilingual-pair">
                    <div class="en-block"><strong>${formatRich(q.q)}</strong></div>
                    ${q.qAr ? `<div class="ar-block">${formatRich(q.qAr)}</div>` : ""}
                  </div>
                  <div class="quiz-options">
                    ${q.options
                      .map((opt, oIdx) => {
                        let cls = "";
                        if (isAnswered) {
                          if (oIdx === q.correct) cls = "correct";
                          else if (oIdx === chosen) cls = "wrong";
                        }
                        return `
                          <button class="quiz-opt ${cls}" type="button" data-q="${qIdx}" data-opt="${oIdx}" ${
                            isAnswered ? "disabled" : ""
                          }>
                            <span class="quiz-opt-letter">${letters[oIdx] || oIdx + 1}</span>
                            <span>${formatRich(opt)}</span>
                          </button>`;
                      })
                      .join("")}
                  </div>
                  <div class="quiz-feedback ${isAnswered ? "show " + (isRight ? "is-correct" : "is-wrong") : ""}">
                    <div class="quiz-feedback-status">
                      ${
                        isRight
                          ? "✓ Correct! · إجابة صحيحة!"
                          : `✕ Not quite — Correct answer is (${letters[q.correct]}). · الإجابة الصحيحة هي (${letters[q.correct]}).`
                      }
                    </div>
                    <div class="bilingual-pair">
                      <div class="en-block">${formatRich(q.expEn)}</div>
                      <div class="ar-block">${formatRich(q.expAr)}</div>
                    </div>
                  </div>
                </div>`;
            })
            .join("")}
        </section>`
      : "";

    const main = document.getElementById("main-content");
    main.innerHTML = `
      ${
        isExtra
          ? `<div class="callout callout-warn" style="margin-bottom:16px;">
              <div class="callout-title">📦 Optional Backup Module (ITR — Dr. Emad) · وحدة احتياطية غير مشروحة عند د. طارق</div>
              <div class="bilingual-pair">
                <div class="en-block">This topic comes from the <code>new</code> folder (ITR syllabus) and was <strong>NOT covered in Dr. Tarek's ACE 322 lectures</strong>. It is kept here purely as optional backup reference and does NOT affect your 0/17 core progress.</div>
                <div class="ar-block">هذا الموضوع من مجلد <code>new</code> (منهج ITR) و<strong>لم يُشرح في محاضرات د. طارق</strong> — محفوظ هنا للاطلاع الاحتياطي فقط ولا يؤثر على نسبة إنجازك في المنهج الأساسي (17 وحدة).</div>
              </div>
            </div>`
          : ""
      }
      <header class="lesson-header">
        <div class="lesson-header-top">
          <div style="flex:1;min-width:240px;">
            <span class="badge ${isExtra ? "badge-warn" : lesson.kind === "lecture" ? "badge-blue" : "badge-teal"}">${escapeHtml(lesson.badge)}</span>
            <h1 class="en-block">${escapeHtml(lesson.title)}</h1>
            <div class="lesson-ar-title ar-block">${escapeHtml(lesson.titleAr)}</div>
            <div class="bilingual-pair" style="margin-top:8px;">
              <div class="en-block" style="color:var(--text-muted);">${escapeHtml(lesson.summary)}</div>
              <div class="ar-block">${escapeHtml(lesson.summaryAr)}</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end;">
            ${
              isExtra
                ? `<span class="badge badge-purple">📦 Backup Only · غير محسوب في الإنجاز</span>`
                : `<button id="toggle-complete-btn" class="btn btn-complete ${done ? "done" : ""}" type="button">
                    ${done ? "✓ Completed · تم المذاكرة" : "○ Mark as Completed · تحديد كمكتمل"}
                  </button>`
            }
            <button class="btn btn-outline btn-sm" id="jump-to-quiz-btn" type="button">❓ Jump to Review Quiz</button>
          </div>
        </div>
        ${
          lesson.sources && lesson.sources.length
            ? `<div class="source-files">
                <span style="font-size:0.75rem;color:var(--text-soft);align-self:center;">Sources:</span>
                ${lesson.sources.map((s) => `<span class="file-chip">${escapeHtml(s)}</span>`).join("")}
              </div>`
            : ""
        }
      </header>

      ${blocksHtml}
      ${videosHtml}
      ${quizHtml}

      <div class="lesson-pager">
        <div>
          ${
            prevLesson
              ? `<button class="btn btn-outline" data-goto="${prevLesson.id}" type="button">← ${escapeHtml(prevLesson.shortTitle)}</button>`
              : `<button class="btn btn-outline" data-goto-home="1" type="button">← Home</button>`
          }
        </div>
        ${
          isExtra
            ? `<button class="btn btn-outline" data-goto-home="1" type="button">🏠 Back to Core Hub</button>`
            : `<button id="toggle-complete-bottom" class="btn btn-complete ${done ? "done" : ""}" type="button">
                ${done ? "✓ Completed · تم المذاكرة" : "○ Mark as Completed · تحديد كمكتمل"}
              </button>`
        }
        <div>
          ${
            nextLesson
              ? `<button class="btn btn-primary" data-goto="${nextLesson.id}" type="button">${escapeHtml(nextLesson.shortTitle)} →</button>`
              : `<button class="btn btn-primary" data-goto-exams="1" type="button">Past Exams &amp; Q-Bank →</button>`
          }
        </div>
      </div>
    `;

    // Bind completion toggles
    const toggleDone = () => {
      if (state.completed[lesson.id]) delete state.completed[lesson.id];
      else state.completed[lesson.id] = true;
      saveState();
      renderSidebar();
      renderLesson(lesson.id);
    };
    document.getElementById("toggle-complete-btn")?.addEventListener("click", toggleDone);
    document.getElementById("toggle-complete-bottom")?.addEventListener("click", toggleDone);

    document.getElementById("jump-to-quiz-btn")?.addEventListener("click", () => {
      document.getElementById("lesson-quiz")?.scrollIntoView({ behavior: "smooth" });
    });

    // Copy buttons for code blocks
    document.querySelectorAll(".code-block-wrap .copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.closest(".code-block-wrap").querySelector("code").textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(() => {
            btn.textContent = "Copied ✓";
            setTimeout(() => (btn.textContent = "Copy"), 1500);
          });
        } else {
          const ta = document.createElement("textarea");
          ta.value = code;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          btn.textContent = "Copied ✓";
          setTimeout(() => (btn.textContent = "Copy"), 1500);
        }
      });
    });

    // Quiz option click
    document.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.dataset.q);
        const oIdx = Number(btn.dataset.opt);
        if (!state.quizAnswers[lesson.id]) state.quizAnswers[lesson.id] = {};
        if (state.quizAnswers[lesson.id][qIdx] !== undefined) return;
        state.quizAnswers[lesson.id][qIdx] = oIdx;
        saveState();
        // Update only this quiz card cleanly without losing scroll position
        const card = btn.closest(".quiz-card");
        const q = quizList[qIdx];
        const isRight = oIdx === q.correct;
        card.querySelectorAll(".quiz-opt").forEach((ob, idxOpt) => {
          ob.disabled = true;
          if (idxOpt === q.correct) ob.classList.add("correct");
          else if (idxOpt === oIdx) ob.classList.add("wrong");
        });
        const fb = card.querySelector(".quiz-feedback");
        fb.classList.add("show", isRight ? "is-correct" : "is-wrong");
        fb.querySelector(".quiz-feedback-status").textContent = isRight
          ? "✓ Correct! · إجابة صحيحة!"
          : `✕ Not quite — Correct answer is (${letters[q.correct]}). · الإجابة الصحيحة هي (${letters[q.correct]}).`;

        const curMap = state.quizAnswers[lesson.id];
        const newCorrect = quizList.filter((qq, i) => curMap[i] === qq.correct).length;
        const newAns = Object.keys(curMap).length;
        const pill = document.getElementById("quiz-score-pill");
        if (pill) pill.textContent = `Score: ${newCorrect} / ${quizList.length} (${newAns} answered)`;
      });
    });

    document.getElementById("quiz-reset-btn")?.addEventListener("click", () => {
      delete state.quizAnswers[lesson.id];
      saveState();
      renderLesson(lesson.id);
      setTimeout(() => document.getElementById("lesson-quiz")?.scrollIntoView({ behavior: "smooth" }), 40);
    });

    // Pager navigation
    document.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => navigate("lesson:" + btn.dataset.goto));
    });
    document.querySelectorAll("[data-goto-home]").forEach((btn) => {
      btn.addEventListener("click", () => navigate("home"));
    });
    document.querySelectorAll("[data-goto-exams]").forEach((btn) => {
      btn.addEventListener("click", () => navigate("exams"));
    });
  }

  // ==================== VIEW 3: PAST EXAMS & QUESTION BANK ====================
  function isPastExamItem(item) {
    const groups = Array.isArray(item.examGroups) ? item.examGroups : [item.examGroup || ""];
    return groups.some((g) => /Midterm|Final/i.test(g));
  }

  function renderExams() {
    const D = window.STUDY_DATA;
    const qb = state.qbank;
    const allMcqs = getAllInteractiveMcqs();
    const coreMcqs = allMcqs.filter((m) => !m.backup);
    const backupMcqs = allMcqs.filter((m) => m.backup);
    const coreQb = D.questionBank.filter((q) => !q.backup);
    const backupQb = D.questionBank.filter((q) => q.backup);
    const totalCore = coreQb.length + coreMcqs.length;
    const totalBackup = backupQb.length + backupMcqs.length;
    document.getElementById("topbar-title").textContent = "Past Exams & Question Bank";

    const main = document.getElementById("main-content");

    const modeTabsHtml = `
      <header class="lesson-header">
        <span class="badge badge-purple">📝 ACE 322 Core Question Bank + Past Exams (${totalCore} Core · +${totalBackup} Backup)</span>
        <h1 class="en-block">Past Exams &amp; Question Bank (${totalCore} Core Questions)</h1>
        <div class="lesson-ar-title ar-block">بنك الأسئلة لمنهجك الأساسي (${totalCore} سؤال) + ${totalBackup} سؤال احتياطي مفصول</div>
        <div class="bilingual-pair">
          <div class="en-block" style="color:var(--text-muted);">Focused 100% on <strong>Dr. Tarek's 8 Lectures + Recordings + Ch. 9 Sensors + Labs 1–9 + Past Exams (2022–2026) + Quiz 1 (Ch. 1)</strong>. Extra ITR questions (Grübler, Gears, LiDAR, IMU, Sheet 5) are cleanly separated under the <strong>📦 Backup / ITR</strong> filter and <strong>excluded from Random Mock Exams</strong>!</div>
          <div class="ar-block">مركّز 100% على <strong>محاضرات د. طارق الـ 8 + الريكوردات + حساسات شابتر 9 + السكاشن الـ 9 + امتحانات 2022–2026 + كويز 1 (شابتر 1)</strong>. والأسئلة الاحتياطية من منهج ITR مفصولة في زر <strong>📦 Backup / ITR</strong> ولا تدخل في الامتحان التجريبي!</div>
        </div>
      </header>

      <div class="qbank-mode-tabs" role="tablist" aria-label="Question Bank Mode">
        <button class="qbank-tab-btn ${qb.tab === "written" ? "active" : ""}" data-qb-tab="written" type="button" role="tab" aria-selected="${qb.tab === "written"}">
          <span class="en-inline">📝 Past Exams &amp; Solved (${coreQb.length} Core · +${backupQb.length} Backup)</span>
          <span class="ar-inline" dir="rtl">الامتحانات والمسائل المحلولة (${coreQb.length} أساسي)</span>
        </button>
        <button class="qbank-tab-btn ${qb.tab === "mcq" ? "active" : ""}" data-qb-tab="mcq" type="button" role="tab" aria-selected="${qb.tab === "mcq"}">
          <span class="en-inline">✅ Interactive MCQ &amp; T/F (${coreMcqs.length} Core · +${backupMcqs.length} Backup)</span>
          <span class="ar-inline" dir="rtl">بنك الاختياري والصح والغلط (${coreMcqs.length} أساسي)</span>
        </button>
      </div>
    `;

    // ---------- TAB A: INTERACTIVE MCQ & TRUE/FALSE PRACTICE BANK ----------
    if (qb.tab === "mcq") {
      const m = qb.mcq;
      const ans = state.mcqBankAnswers || {};
      const viewingBackup = m.category === "itr-backup";
      const activePool = viewingBackup ? backupMcqs : coreMcqs;
      const uniqueUnits = [...new Set(activePool.map((q) => q.unit))];
      const totalAnswered = coreMcqs.filter((q) => ans[q.id] !== undefined).length;
      const totalCorrect = coreMcqs.filter((q) => ans[q.id] === q.correct).length;
      const totalWrong = totalAnswered - totalCorrect;
      const accPct = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

      const sq = m.search.trim().toLowerCase();
      let filteredMcqs;

      if (Array.isArray(m.mockIds)) {
        const mapById = new Map(coreMcqs.map((q) => [q.id, q]));
        filteredMcqs = m.mockIds.map((id) => mapById.get(id)).filter(Boolean);
      } else {
        filteredMcqs = activePool.filter((item) => {
          if (m.unit !== "all" && item.unit !== m.unit) return false;
          if (m.kind !== "all" && item.kind !== m.kind) return false;
          if (!viewingBackup && m.category !== "all" && item.category !== m.category) return false;
          if (m.status === "unanswered" && ans[item.id] !== undefined) return false;
          if (m.status === "wrong" && !(ans[item.id] !== undefined && ans[item.id] !== item.correct)) return false;
          if (!sq) return true;
          const hay = [item.unit, item.tag, item.q, item.qAr, ...(item.options || []), item.expEn, item.expAr]
            .join(" ")
            .toLowerCase();
          return hay.includes(sq);
        });
      }

      const letters = ["A", "B", "C", "D"];
      const mockBannerHtml = Array.isArray(m.mockIds)
        ? `<div class="mock-banner">
            <div>
              <strong>🎲 Core ACE 322 Mock Exam (20 Random Questions — 100% Your Exam Syllabus) · امتحان تجريبي لمنهجك فقط</strong>
              <div style="font-size:0.83rem;color:var(--text-muted);">
                Mock Score: <strong>${filteredMcqs.filter((q) => ans[q.id] === q.correct).length} / ${filteredMcqs.length}</strong>
                (${filteredMcqs.filter((q) => ans[q.id] !== undefined).length} answered)
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button id="mcq-reshuffle-mock" class="btn btn-primary btn-sm" type="button">🎲 New 20 Questions · 20 سؤال جديد</button>
              <button id="mcq-exit-mock" class="btn btn-outline btn-sm" type="button">✕ Exit Mock · عرض الكل</button>
            </div>
          </div>`
        : "";

      main.innerHTML = `
        ${modeTabsHtml}

        <div class="mcq-scoreboard">
          <div class="mcq-score-stat">
            <strong id="mcq-stat-correct" style="color:var(--success);">${totalCorrect}</strong>
            <span><span class="en-inline">Core Correct</span> <span class="ar-inline">صحيح</span></span>
          </div>
          <div class="mcq-score-stat">
            <strong id="mcq-stat-wrong" style="color:var(--danger);">${totalWrong}</strong>
            <span><span class="en-inline">Wrong</span> <span class="ar-inline">خطأ</span></span>
          </div>
          <div class="mcq-score-stat">
            <strong id="mcq-stat-answered" style="color:var(--primary);">${totalAnswered} / ${coreMcqs.length}</strong>
            <span id="mcq-stat-pct"><span class="en-inline">Core (${accPct}%)</span> <span class="ar-inline">من منهجك</span></span>
          </div>
          <div style="margin-inline-start:auto;display:flex;gap:8px;flex-wrap:wrap;">
            <button id="mcq-start-mock" class="btn btn-primary btn-sm" type="button">🎲 Mock Exam (20 Core) · امتحان تجريبي لمنهجك</button>
            <button id="mcq-reset-all" class="btn btn-outline btn-sm" type="button">↺ Reset Bank · إعادة التعيين</button>
          </div>
        </div>

        ${mockBannerHtml}

        ${
          !Array.isArray(m.mockIds)
            ? `<section class="search-panel">
                <div class="search-input-wrap">
                  <span class="search-icon">🔍</span>
                  <input id="mcq-search-input" class="search-input" type="search"
                    value="${escapeHtml(m.search)}"
                    placeholder="Search MCQs & T/F (LVDT, SCARA, RPY, PUD_UP, Gray, 2d2, Wheatstone...) | ابحث في الاختياري..." />
                </div>
                <div class="filter-pills" style="margin-bottom:12px;">
                  ${[
                    ["all", `All Core (${coreMcqs.length}) · منهجك`],
                    ["recording", `🎙️ Doctor Traps (${coreMcqs.filter((x) => x.category === "recording").length})`],
                    ["sensors", `📡 Sensors Ch. 9 (${coreMcqs.filter((x) => x.category === "sensors").length})`],
                    ["labs", `🔧 Labs 1–9 (${coreMcqs.filter((x) => x.category === "labs").length})`],
                    ["past-exam", `📝 Past Exams & Quiz 1 (${coreMcqs.filter((x) => x.category === "past-exam").length})`],
                    ["lesson", `📚 Lesson Quizzes (${coreMcqs.filter((x) => x.category === "lesson").length})`],
                    ["itr-backup", `📦 Backup / ITR (${backupMcqs.length}) · احتياطي`]
                  ]
                    .map(
                      ([val, lbl]) =>
                        `<button class="pill-btn ${m.category === val ? "active" : ""}" data-mcq-cat="${val}" type="button">${lbl}</button>`
                    )
                    .join("")}
                </div>
                ${
                  viewingBackup
                    ? `<div class="callout callout-warn" style="margin-bottom:12px;">
                        <div class="callout-title">📦 Optional Backup MCQs (ITR — Dr. Emad) · أسئلة احتياطية غير مشروحة عند د. طارق</div>
                        <div class="bilingual-pair">
                          <div class="en-block">These ${backupMcqs.length} questions cover ITR topics not taught in Dr. Tarek's ACE 322 lectures (Grübler, Gears, LiDAR, IMU, Hydraulic/Pneumatic). They are <strong>excluded from your Core Score &amp; Mock Exam</strong>.</div>
                          <div class="ar-block">هذه الـ ${backupMcqs.length} سؤالاً تخص موضوعات ITR غير المشروحة عند د. طارق — محفوظة للاطلاع الاحتياطي فقط ولا تدخل في نتيجتك الأساسية أو الامتحان التجريبي.</div>
                        </div>
                      </div>`
                    : ""
                }
                <div class="qbank-filters">
                  <div class="filter-field">
                    <label for="mcq-filter-unit">Unit / Lecture · المحاضرة / السكشن</label>
                    <select id="mcq-filter-unit" class="filter-select">
                      <option value="all">All Units (${activePool.length})</option>
                      ${uniqueUnits
                        .map((u) => `<option value="${escapeHtml(u)}" ${m.unit === u ? "selected" : ""}>${escapeHtml(u)}</option>`)
                        .join("")}
                    </select>
                  </div>
                  <div class="filter-field">
                    <label for="mcq-filter-kind">Format · النوع</label>
                    <select id="mcq-filter-kind" class="filter-select">
                      <option value="all" ${m.kind === "all" ? "selected" : ""}>All Formats · الكل</option>
                      <option value="mcq" ${m.kind === "mcq" ? "selected" : ""}>Multiple Choice (MCQ) · اختياري</option>
                      <option value="tf" ${m.kind === "tf" ? "selected" : ""}>True / False · صح وخطأ</option>
                    </select>
                  </div>
                  <div class="filter-field">
                    <label for="mcq-filter-status">Progress · الحالة</label>
                    <select id="mcq-filter-status" class="filter-select">
                      <option value="all" ${m.status === "all" ? "selected" : ""}>All Questions · الكل</option>
                      <option value="unanswered" ${m.status === "unanswered" ? "selected" : ""}>Unanswered Only · لم يُحل بعد</option>
                      <option value="wrong" ${m.status === "wrong" ? "selected" : ""}>Wrong Answers Only (${totalWrong}) · أخطائي فقط</option>
                    </select>
                  </div>
                </div>
              </section>`
            : ""
        }

        <div class="qbank-toolbar">
          <div style="font-size:0.88rem;font-weight:700;color:var(--text-muted);">
            Showing <strong style="color:var(--primary);">${filteredMcqs.length}</strong> of ${activePool.length} ${viewingBackup ? "backup" : "core"} interactive questions
          </div>
          ${
            !Array.isArray(m.mockIds)
              ? `<button id="mcq-clear-filters" class="btn btn-outline btn-sm" type="button">↺ Clear Filters</button>`
              : ""
          }
        </div>

        ${
          filteredMcqs.length
            ? filteredMcqs
                .map((q, idx) => {
                  const chosen = ans[q.id];
                  const isAnswered = chosen !== undefined;
                  const isRight = chosen === q.correct;
                  return `
                    <article class="quiz-card" data-mcqid="${escapeHtml(q.id)}">
                      <div class="q-card-badges" style="margin-bottom:8px;">
                        <span class="badge badge-purple">#${idx + 1} · ${q.kind === "tf" ? "True / False" : "MCQ"}</span>
                        <span class="badge badge-blue">${escapeHtml(q.unit)}</span>
                        ${q.tag ? `<span class="badge badge-teal">${escapeHtml(q.tag)}</span>` : ""}
                      </div>
                      <div class="bilingual-pair">
                        <div class="en-block"><strong>${formatRich(q.q)}</strong></div>
                        ${q.qAr ? `<div class="ar-block">${formatRich(q.qAr)}</div>` : ""}
                      </div>
                      <div class="quiz-options">
                        ${q.options
                          .map((opt, oIdx) => {
                            let cls = "";
                            if (isAnswered) {
                              if (oIdx === q.correct) cls = "correct";
                              else if (oIdx === chosen) cls = "wrong";
                            }
                            return `
                              <button class="quiz-option ${cls}" data-mcqid="${escapeHtml(q.id)}" data-oidx="${oIdx}" type="button">
                                <span class="opt-letter">${letters[oIdx] || oIdx + 1}</span>
                                <span>${formatRich(opt)}</span>
                              </button>`;
                          })
                          .join("")}
                      </div>
                      <div class="quiz-feedback ${isAnswered ? `show ${isRight ? "ok" : "bad"}` : ""}">
                        <strong>${isRight ? "✅ Correct! · إجابة صحيحة" : "❌ Incorrect · إجابة خاطئة"}</strong>
                        <div class="bilingual-pair" style="margin-top:6px;">
                          <div class="en-block">${formatRich(q.expEn)}</div>
                          <div class="ar-block">${formatRich(q.expAr)}</div>
                        </div>
                      </div>
                    </article>`;
                })
                .join("")
            : `<div class="empty-state">
                <div class="en-block">No interactive questions match your filter.</div>
                <div class="ar-block">لا توجد أسئلة اختيارية مطابقة للتصفية الحالية.</div>
              </div>`
        }
      `;

      // Bind mode tabs
      document.querySelectorAll("[data-qb-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.qbank.tab = btn.dataset.qbTab;
          renderExams();
        });
      });

      const startMock = () => {
        const pool = coreMcqs.slice();
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        state.qbank.mcq.mockIds = pool.slice(0, Math.min(20, pool.length)).map((x) => x.id);
        renderExams();
      };

      document.getElementById("mcq-start-mock")?.addEventListener("click", startMock);
      document.getElementById("mcq-reshuffle-mock")?.addEventListener("click", startMock);
      document.getElementById("mcq-exit-mock")?.addEventListener("click", () => {
        state.qbank.mcq.mockIds = null;
        renderExams();
      });
      document.getElementById("mcq-reset-all")?.addEventListener("click", () => {
        if (confirm("Reset all Interactive Question Bank answers?\nهل تريد إعادة تعيين جميع إجابات بنك الأسئلة التفاعلي؟")) {
          state.mcqBankAnswers = {};
          saveState();
          renderExams();
        }
      });

      const mcqSearch = document.getElementById("mcq-search-input");
      if (mcqSearch) {
        mcqSearch.addEventListener("input", (e) => {
          state.qbank.mcq.search = e.target.value;
          const pos = e.target.selectionStart;
          renderExams();
          const fresh = document.getElementById("mcq-search-input");
          if (fresh) {
            fresh.focus();
            fresh.setSelectionRange(pos, pos);
          }
        });
      }
      document.querySelectorAll("[data-mcq-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.qbank.mcq.category = btn.dataset.mcqCat;
          state.qbank.mcq.unit = "all";
          renderExams();
        });
      });
      document.getElementById("mcq-filter-unit")?.addEventListener("change", (e) => {
        state.qbank.mcq.unit = e.target.value;
        renderExams();
      });
      document.getElementById("mcq-filter-kind")?.addEventListener("change", (e) => {
        state.qbank.mcq.kind = e.target.value;
        renderExams();
      });
      document.getElementById("mcq-filter-status")?.addEventListener("change", (e) => {
        state.qbank.mcq.status = e.target.value;
        renderExams();
      });
      document.getElementById("mcq-clear-filters")?.addEventListener("click", () => {
        state.qbank.mcq = { search: "", unit: "all", kind: "all", category: "all", status: "all", mockIds: null };
        renderExams();
      });

      const mcqById = new Map(allMcqs.map((q) => [q.id, q]));
      document.querySelectorAll(".quiz-option[data-mcqid]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.mcqid;
          const oIdx = Number(btn.dataset.oidx);
          const item = mcqById.get(id);
          if (!item) return;
          if (!state.mcqBankAnswers) state.mcqBankAnswers = {};
          state.mcqBankAnswers[id] = oIdx;
          saveState();

          const card = btn.closest(".quiz-card");
          card.querySelectorAll(".quiz-option").forEach((ob, idx) => {
            ob.classList.remove("correct", "wrong");
            if (idx === item.correct) ob.classList.add("correct");
            else if (idx === oIdx) ob.classList.add("wrong");
          });
          const fb = card.querySelector(".quiz-feedback");
          const ok = oIdx === item.correct;
          fb.className = `quiz-feedback show ${ok ? "ok" : "bad"}`;
          fb.innerHTML = `
            <strong>${ok ? "✅ Correct! · إجابة صحيحة" : "❌ Incorrect · إجابة خاطئة"}</strong>
            <div class="bilingual-pair" style="margin-top:6px;">
              <div class="en-block">${formatRich(item.expEn)}</div>
              <div class="ar-block">${formatRich(item.expAr)}</div>
            </div>`;

          // Live-update core scoreboard without re-rendering
          const curAns = state.mcqBankAnswers;
          const nAns = coreMcqs.filter((q) => curAns[q.id] !== undefined).length;
          const nCor = coreMcqs.filter((q) => curAns[q.id] === q.correct).length;
          const nWrg = nAns - nCor;
          const nPct = nAns ? Math.round((nCor / nAns) * 100) : 0;
          const elC = document.getElementById("mcq-stat-correct");
          const elW = document.getElementById("mcq-stat-wrong");
          const elA = document.getElementById("mcq-stat-answered");
          const elP = document.getElementById("mcq-stat-pct");
          if (elC) elC.textContent = String(nCor);
          if (elW) elW.textContent = String(nWrg);
          if (elA) elA.textContent = `${nAns} / ${coreMcqs.length}`;
          if (elP) elP.innerHTML = `<span class="en-inline">Core (${nPct}%)</span> <span class="ar-inline">من منهجك</span>`;
        });
      });
      return;
    }

    // ---------- TAB B: PAST EXAMS & SOLVED WRITTEN / PROBLEM BANK ----------
    const viewingBackupQb = qb.preset === "itr-backup";
    const activeQbPool = viewingBackupQb ? backupQb : coreQb;
    const uniqueLectures = [...new Set(activeQbPool.map((q) => q.lecture))];
    const uniqueExams = [
      ...new Set(activeQbPool.flatMap((q) => (Array.isArray(q.examGroups) ? q.examGroups : [q.examGroup])))
    ];
    const uniqueTypes = [...new Set(activeQbPool.map((q) => q.type))];

    const presetCounts = {
      all: coreQb.length,
      "past-exams": coreQb.filter(isPastExamItem).length,
      recording: coreQb.filter((q) => /Recording/i.test(q.examGroup || "")).length,
      sensors: coreQb.filter((q) => /Sensors/i.test(q.lecture || "")).length,
      labs: coreQb.filter((q) => /Labs|Sections/i.test(q.lecture || "")).length,
      sheets: coreQb.filter((q) => /^Sheet/i.test(q.source || "")).length,
      "itr-backup": backupQb.length
    };

    const sq = qb.search.trim().toLowerCase();
    const filtered = activeQbPool.filter((item) => {
      if (!viewingBackupQb) {
        if (qb.preset === "past-exams" && !isPastExamItem(item)) return false;
        if (qb.preset === "recording" && !/Recording/i.test(item.examGroup || "")) return false;
        if (qb.preset === "sensors" && !/Sensors/i.test(item.lecture || "")) return false;
        if (qb.preset === "labs" && !/Labs|Sections/i.test(item.lecture || "")) return false;
        if (qb.preset === "sheets" && !/^Sheet/i.test(item.source || "")) return false;
      }
      if (qb.lecture !== "all" && item.lecture !== qb.lecture) return false;
      const itemExams = Array.isArray(item.examGroups) ? item.examGroups : [item.examGroup];
      if (qb.exam !== "all" && !itemExams.includes(qb.exam)) return false;
      if (qb.type !== "all" && item.type !== qb.type) return false;
      if (!sq) return true;
      const hay = [
        item.source,
        ...itemExams,
        item.lecture,
        item.type,
        item.topic,
        item.shortLabel,
        item.question,
        item.questionAr,
        item.answer,
        item.answerAr
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(sq);
    });

    main.innerHTML = `
      ${modeTabsHtml}

      <section class="search-panel">
        <div class="search-input-wrap">
          <span class="search-icon">🔍</span>
          <input id="qb-search-input" class="search-input" type="search"
            value="${escapeHtml(qb.search)}"
            placeholder="Search questions, SCARA, Pr. 2.18, Pr. 2.20, LVDT, Strain Gage, MCP3208, Servo, camera... | ابحث في الأسئلة..." />
        </div>
        <div class="filter-pills" style="margin-bottom:12px;">
          ${[
            ["all", `All Core (${presetCounts.all}) · منهجك`],
            ["past-exams", `📚 Past Exams 2022–2026 (${presetCounts["past-exams"]})`],
            ["recording", `🎙️ Doctor's Recording Bank (${presetCounts.recording})`],
            ["sensors", `📡 Sensors Ch. 9 (${presetCounts.sensors})`],
            ["labs", `🔧 Sections & Labs 1–9 (${presetCounts.labs})`],
            ["sheets", `📄 Textbook Sheets (${presetCounts.sheets})`],
            ["itr-backup", `📦 Backup / ITR Sheets (${presetCounts["itr-backup"]}) · احتياطي`]
          ]
            .map(
              ([val, lbl]) =>
                `<button class="pill-btn ${qb.preset === val ? "active" : ""}" data-qb-preset="${val}" type="button">${lbl}</button>`
            )
            .join("")}
        </div>
        ${
          viewingBackupQb
            ? `<div class="callout callout-warn" style="margin-bottom:12px;">
                <div class="callout-title">📦 Optional Backup Problems (ITR Sheets 1, 3, 4, 5 &amp; Board) · مسائل احتياطية غير مشروحة عند د. طارق</div>
                <div class="bilingual-pair">
                  <div class="en-block">These ${backupQb.length} solved problems (Grübler DoF, Sheet 4 Sensor numericals, Gears, Hydraulic actuators, Sheet 5 Motor–Encoder math) come from Dr. Emad's ITR course and were <strong>NOT required in Dr. Tarek's ACE 322 lectures</strong>.</div>
                  <div class="ar-block">هذه الـ ${backupQb.length} مسألة محلولة من شيتات منهج ITR (جروبلر، مسائل شيت 4 و5، التروس، والمشغلات الهيدروليكية) غير مطلوبة في محاضرات د. طارق — محفوظة كاحتياطي فقط.</div>
                </div>
              </div>`
            : ""
        }
        <div class="qbank-filters">
          <div class="filter-field">
            <label for="qb-filter-exam">Exam / Source · المصدر</label>
            <select id="qb-filter-exam" class="filter-select">
              <option value="all">All Sources (${activeQbPool.length})</option>
              ${uniqueExams
                .map((e) => `<option value="${escapeHtml(e)}" ${qb.exam === e ? "selected" : ""}>${escapeHtml(e)}</option>`)
                .join("")}
            </select>
          </div>
          <div class="filter-field">
            <label for="qb-filter-lecture">Lecture / Topic · المحاضرة</label>
            <select id="qb-filter-lecture" class="filter-select">
              <option value="all">All Lectures &amp; Labs</option>
              ${uniqueLectures
                .map((l) => `<option value="${escapeHtml(l)}" ${qb.lecture === l ? "selected" : ""}>${escapeHtml(l)}</option>`)
                .join("")}
            </select>
          </div>
          <div class="filter-field">
            <label for="qb-filter-type">Question Type · نوع السؤال</label>
            <select id="qb-filter-type" class="filter-select">
              <option value="all">All Types</option>
              ${uniqueTypes
                .map((t) => `<option value="${escapeHtml(t)}" ${qb.type === t ? "selected" : ""}>${escapeHtml(t)}</option>`)
                .join("")}
            </select>
          </div>
        </div>
      </section>

      <div class="qbank-toolbar">
        <div style="font-size:0.88rem;font-weight:700;color:var(--text-muted);">
          Showing <strong style="color:var(--primary);">${filtered.length}</strong> of ${activeQbPool.length} ${viewingBackupQb ? "backup" : "core"} solved questions
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="qb-expand-all" class="btn btn-outline btn-sm" type="button">👁 Show All Answers</button>
          <button id="qb-collapse-all" class="btn btn-outline btn-sm" type="button">🙈 Hide All Answers</button>
          <button id="qb-clear-filters" class="btn btn-outline btn-sm" type="button">↺ Clear Filters</button>
        </div>
      </div>

      ${
        filtered.length
          ? filtered
              .map((q) => {
                const isOpen = !!qb.openIds[q.id];
                return `
                  <article class="q-card" id="q-${escapeHtml(q.id)}">
                    <div class="q-card-badges">
                      <span class="badge badge-purple">${escapeHtml(q.source)}</span>
                      <span class="badge badge-blue">${escapeHtml(q.lecture)}</span>
                      <span class="badge badge-teal">${escapeHtml(q.type)}</span>
                      ${q.marks ? `<span class="badge badge-warn">${escapeHtml(q.marks)}</span>` : ""}
                      ${q.freq ? `<span class="badge badge-red">🔥 ${escapeHtml(q.freq)}</span>` : ""}
                    </div>
                    <div class="q-card-prompt bilingual-pair">
                      <div class="en-block">${formatRich(q.question)}</div>
                      ${q.questionAr ? `<div class="ar-block">${formatRich(q.questionAr)}</div>` : ""}
                    </div>
                    <button class="btn btn-sm ${isOpen ? "btn-primary" : "btn-outline"} toggle-ans-btn" data-qid="${escapeHtml(q.id)}" type="button">
                      ${isOpen ? "▲ Hide Answer · إخفاء الإجابة" : "▼ Show Answer · إظهار الإجابة"}
                    </button>
                    <div class="q-answer-panel ${isOpen ? "open" : ""}" id="ans-${escapeHtml(q.id)}">
                      <div class="bilingual-pair">
                        <div class="en-block">${formatRich(q.answer)}</div>
                        <div class="ar-block">${formatRich(q.answerAr)}</div>
                      </div>
                      ${
                        q.note
                          ? `<div class="callout callout-warn" style="margin-top:12px;margin-bottom:0;">
                              <div class="callout-title">⚠️ Exam / Errata Alert · تنبيه هام للامتحان</div>
                              <div class="bilingual-pair">
                                <div class="en-block">${formatRich(q.note.en)}</div>
                                <div class="ar-block">${formatRich(q.note.ar)}</div>
                              </div>
                            </div>`
                          : ""
                      }
                    </div>
                  </article>`;
              })
              .join("")
          : `<div class="empty-state">
              <div class="en-block">No questions match the selected filters.</div>
              <div class="ar-block">لا توجد أسئلة مطابقة للتصفية الحالية.</div>
            </div>`
      }
    `;

    // Bind mode tabs
    document.querySelectorAll("[data-qb-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.qbank.tab = btn.dataset.qbTab;
        renderExams();
      });
    });

    // Bind preset pills
    document.querySelectorAll("[data-qb-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.qbank.preset = btn.dataset.qbPreset;
        state.qbank.exam = "all";
        state.qbank.lecture = "all";
        state.qbank.type = "all";
        renderExams();
      });
    });

    // Bind filter events
    const sInput = document.getElementById("qb-search-input");
    sInput.addEventListener("input", (e) => {
      state.qbank.search = e.target.value;
      const pos = e.target.selectionStart;
      renderExams();
      const fresh = document.getElementById("qb-search-input");
      if (fresh) {
        fresh.focus();
        fresh.setSelectionRange(pos, pos);
      }
    });
    document.getElementById("qb-filter-exam").addEventListener("change", (e) => {
      state.qbank.exam = e.target.value;
      renderExams();
    });
    document.getElementById("qb-filter-lecture").addEventListener("change", (e) => {
      state.qbank.lecture = e.target.value;
      renderExams();
    });
    document.getElementById("qb-filter-type").addEventListener("change", (e) => {
      state.qbank.type = e.target.value;
      renderExams();
    });
    document.getElementById("qb-clear-filters").addEventListener("click", () => {
      state.qbank.preset = "all";
      state.qbank.search = "";
      state.qbank.lecture = "all";
      state.qbank.exam = "all";
      state.qbank.type = "all";
      renderExams();
    });
    document.getElementById("qb-expand-all").addEventListener("click", () => {
      filtered.forEach((q) => (state.qbank.openIds[q.id] = true));
      renderExams();
    });
    document.getElementById("qb-collapse-all").addEventListener("click", () => {
      state.qbank.openIds = {};
      renderExams();
    });
    document.querySelectorAll(".toggle-ans-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.qid;
        const panel = document.getElementById("ans-" + qid);
        const nowOpen = !state.qbank.openIds[qid];
        if (nowOpen) state.qbank.openIds[qid] = true;
        else delete state.qbank.openIds[qid];
        panel.classList.toggle("open", nowOpen);
        btn.classList.toggle("btn-primary", nowOpen);
        btn.classList.toggle("btn-outline", !nowOpen);
        btn.textContent = nowOpen ? "▲ Hide Answer · إخفاء الإجابة" : "▼ Show Answer · إظهار الإجابة";
      });
    });
  }

  // ==================== VIEW 4: QUICK CHEATSHEET ====================
  function renderCheatsheet() {
    const D = window.STUDY_DATA;
    const coreCheats = D.cheatsheet.filter((c) => !c.backup);
    const backupCheats = D.cheatsheet.filter((c) => c.backup);
    document.getElementById("topbar-title").textContent = "Quick Cheatsheet · ملخص القوانين";

    const renderCardHtml = (c) => `
      <section class="content-section" id="cheat-${escapeHtml(c.id)}" ${c.backup ? 'style="border-style:dashed;opacity:0.94;"' : ""}>
        <div class="content-section-head">
          <h2 class="en-block">${formatRich(c.title)}</h2>
          <div class="ar-block">${formatRich(c.titleAr)}</div>
        </div>
        <div class="bilingual-pair">
          <div class="en-block">${formatRich(c.en)}</div>
          <div class="ar-block">${formatRich(c.ar)}</div>
        </div>
        ${c.extraHtml ? `<div style="margin-top:12px;">${c.extraHtml}</div>` : ""}
      </section>`;

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <header class="lesson-header">
        <div class="lesson-header-top">
          <div>
            <span class="badge badge-teal">⚡ Fast Revision Sheet</span>
            <h1 class="en-block">Quick Cheatsheet — Rules, Matrices, Formulas &amp; Pinouts</h1>
            <div class="lesson-ar-title ar-block">ملخص ليلة الامتحان — كل القوانين والمصفوفات والجداول في صفحة واحدة</div>
          </div>
          <button class="btn btn-primary no-print" id="print-cheat-btn" type="button">🖨 Print / Save PDF</button>
        </div>
      </header>

      <div class="cheat-jump-bar no-print">
        ${coreCheats
          .map(
            (c) => `<a class="pill-btn" style="text-decoration:none;" href="#cheat-${escapeHtml(c.id)}">${escapeHtml(c.short)}</a>`
          )
          .join("")}
        ${
          backupCheats.length
            ? `<a class="pill-btn" style="text-decoration:none;border-style:dashed;" href="#cheat-backup-divider">📦 Backup ITR (${backupCheats.length})</a>`
            : ""
        }
      </div>

      ${coreCheats.map(renderCardHtml).join("")}

      ${
        backupCheats.length
          ? `<div class="callout callout-warn" id="cheat-backup-divider" style="margin-top:28px;">
              <div class="callout-title">📦 Optional Backup Cheatsheet Cards (ITR — Dr. Emad) · ملخصات احتياطية غير مطلوبة في منهج د. طارق</div>
              <div class="bilingual-pair">
                <div class="en-block">The 4 reference cards below summarize extra ITR topics from the <code>new</code> folder (Grübler DoF, Extended Sensors, Hydraulic/Pneumatic Actuators, Gears &amp; Sheet 5). Focus on Cards 0–9 above first for Dr. Tarek's exam!</div>
                <div class="ar-block">الكروت الـ 4 التالية تلخص موضوعات ITR الإضافية (جروبلر، الحساسات المتقدمة، الهيدروليك/الهوائي، التروس وشيت 5) — ركّز أولاً على الكروت الأساسية أعلاه لامتحان د. طارق!</div>
              </div>
            </div>
            ${backupCheats.map(renderCardHtml).join("")}`
          : ""
      }
    `;

    document.getElementById("print-cheat-btn")?.addEventListener("click", () => window.print());
  }

  // Main Router
  function renderMain() {
    if (state.route === "home") renderHome();
    else if (state.route === "exams") renderExams();
    else if (state.route === "cheatsheet") renderCheatsheet();
    else if (state.route.startsWith("lesson:")) renderLesson(state.route.slice(7));
    else renderHome();
  }

  // Global Event Listeners
  function init() {
    if (!window.STUDY_DATA) {
      document.getElementById("main-content").innerHTML =
        `<div class="empty-state">Error: data.js did not load. Make sure data.js is in the same folder as index.html.</div>`;
      return;
    }

    applyTheme();
    applyLang();
    renderSidebar();
    renderMain();

    // Sidebar route delegation
    document.querySelector(".sidebar-nav").addEventListener("click", (e) => {
      const btn = e.target.closest(".nav-item[data-route]");
      if (btn) navigate(btn.dataset.route);
    });

    // Collapsible sidebar sections
    document.querySelectorAll(".nav-section-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.collapse);
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        target.classList.toggle("collapsed", expanded);
      });
    });

    document.getElementById("brand-home-btn").addEventListener("click", () => navigate("home"));

    // Language toggle
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        saveState();
        applyLang();
      });
    });

    // Theme toggle
    document.getElementById("theme-toggle-btn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    // Mobile drawer
    const openBtn = document.getElementById("sidebar-open-btn");
    const closeBtn = document.getElementById("sidebar-close-btn");
    const backdrop = document.getElementById("sidebar-backdrop");
    openBtn.addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
      backdrop.classList.add("show");
    });
    closeBtn.addEventListener("click", closeMobileSidebar);
    backdrop.addEventListener("click", closeMobileSidebar);

    // Scroll to top button
    const topBtn = document.getElementById("scroll-top-btn");
    window.addEventListener("scroll", () => {
      topBtn.classList.toggle("show", window.scrollY > 360);
    });
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  document.addEventListener("DOMContentLoaded", init);
})();
