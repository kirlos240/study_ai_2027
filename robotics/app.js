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
    solvedProblems: {}, // { qid: true } — saved per device!
    route: "home",
    homeFilter: "all",
    homeSearch: "",
    exampack: {
      tab: "all", // 'all' | 'exams' | 'dh' | 'book'
      search: "",
      openIds: {}
    },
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
        level: "all",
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
      const validHomeFilters = ["all", "lectures", "sections", "remaining", "completed"];
      const validPresets = ["all", "past-exams", "dh", "recording", "sensors", "labs", "sheets"];
      const validMcqCats = ["all", "recording", "sensors", "labs", "past-exam", "lesson"];
      const validRoute =
        typeof parsed.route === "string" &&
        (parsed.route === "home" ||
          parsed.route === "exampack" ||
          parsed.route === "exams" ||
          parsed.route === "cheatsheet" ||
          /^lesson:(lec[1-8]|sec[1-9])$/.test(parsed.route))
          ? parsed.route
          : "home";
      return {
        ...structuredCloneFallback(defaultState),
        ...parsed,
        homeFilter: validHomeFilters.includes(parsed.homeFilter) ? parsed.homeFilter : "all",
        completed: parsed.completed || {},
        quizAnswers: parsed.quizAnswers || {},
        mcqBankAnswers: parsed.mcqBankAnswers || {},
        solvedProblems: parsed.solvedProblems || {},
        route: validRoute,
        exampack: {
          ...defaultState.exampack,
          tab: parsed.exampackTab || "all"
        },
        qbank: {
          ...structuredCloneFallback(defaultState.qbank),
          ...(parsed.qbank || {}),
          preset: parsed.qbank && validPresets.includes(parsed.qbank.preset) ? parsed.qbank.preset : "all",
          openIds: {},
          mcq: {
            ...defaultState.qbank.mcq,
            ...((parsed.qbank && parsed.qbank.mcq) || {}),
            category:
              parsed.qbank && parsed.qbank.mcq && validMcqCats.includes(parsed.qbank.mcq.category)
                ? parsed.qbank.mcq.category
                : "all",
            mockIds: null
          }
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
        mcqBankAnswers: state.mcqBankAnswers,
        solvedProblems: state.solvedProblems || {},
        route: state.route || "home",
        exampackTab: (state.exampack && state.exampack.tab) || "all",
        updatedAt: Date.now()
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
  function renderLevelBadge(level) {
    const map = {
      easy: { cls: "level-easy", text: "🟢 Easy · سهل" },
      medium: { cls: "level-medium", text: "🟡 Medium · متوسط" },
      hard: { cls: "level-hard", text: "🔴 Hard · صعب" },
      trap: { cls: "level-trap", text: "🔥 Exam Trap · فخ امتحان" }
    };
    const info = map[level] || map.medium;
    return `<span class="level-badge ${info.cls}">${info.text}</span>`;
  }

  function formatRich(html) {
    return html || "";
  }

  function getCoreLessons() {
    const D = window.STUDY_DATA;
    return [...D.lectures, ...D.sections];
  }

  function getAllLessons() {
    const D = window.STUDY_DATA;
    return [...D.lectures, ...D.sections];
  }

  function getAllInteractiveMcqs() {
    const D = window.STUDY_DATA;
    const extras = (D.extraMcqs || []).map((m) => ({
      ...m,
      sourceLabel: m.tag || "Exam Bank"
    }));
    const fromLessons = [];
    getAllLessons().forEach((lesson) => {
      const unitLabel = lesson.kind === "lecture" ? lesson.shortTitle : "Sections 1–9: Labs";
      const cat = lesson.kind === "section"
        ? "labs"
        : lesson.id === "lec5" || lesson.id === "lec6"
        ? "sensors"
        : "lesson";
      (lesson.quiz || []).forEach((q, idx) => {
        fromLessons.push({
          id: `lq-${lesson.id}-${idx}`,
          unit: unitLabel,
          category: cat,
          level: q.level || "medium",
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
    return getAllInteractiveMcqs();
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
    document.getElementById("sidebar-progress-count").innerHTML =
      `${stats.done} / ${stats.total} completed · تم إنجاز ${stats.done} من ${stats.total}` +
      `<div style="font-size:0.7rem;color:var(--success);margin-top:3px;font-weight:600;">💾 Saved on this device · محفوظ على جهازك</div>`;
    const coreQbCount = D.questionBank.filter((q) => !q.backup).length;
    document.getElementById("nav-qbank-count").textContent =
      coreQbCount + getCoreInteractiveMcqs().length;
    const packBadge = document.getElementById("nav-exampack-count");
    if (packBadge) packBadge.textContent = getExamPackSets().allUnique.length;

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

    document.querySelectorAll(".sidebar-nav .nav-item[data-route]").forEach((btn) => {
      const r = btn.dataset.route;
      if (r === "home" || r === "exampack" || r === "exams" || r === "cheatsheet") {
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
    saveState();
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
    const coreQbCount = D.questionBank.length;
    const coreMcqCount = getCoreInteractiveMcqs().length;

    document.getElementById("topbar-title").textContent = "Home · Robotics ACE 322";

    const q = state.homeSearch.trim().toLowerCase();
    const filter = state.homeFilter;

    function matchLesson(item) {
      if (filter === "lectures" && item.kind !== "lecture") return false;
      if (filter === "sections" && item.kind !== "section") return false;
      if (filter === "completed" && !state.completed[item.id]) return false;
      if (filter === "remaining" && state.completed[item.id]) return false;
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
      const done = !!state.completed[item.id];
      const ansMap = state.quizAnswers[item.id] || {};
      const qTotal = (item.quiz || []).length;
      const qDone = Object.keys(ansMap).length;
      const badgeCls = item.kind === "lecture" ? "badge-blue" : "badge-teal";
      return `
        <article class="lesson-card ${done ? "completed" : ""}" data-open-lesson="${item.id}" tabindex="0" role="button">
          <div class="card-top">
            <span class="badge ${badgeCls}">${escapeHtml(item.badge)}</span>
            ${
              done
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
        <p class="hero-sub en-block">Complete bilingual explanations for Dr. Tarek Y. Khedr's ACE 322 lectures (1–8 + all 8 recordings), Eng. Heba &amp; Eng. Ahmed's Raspberry Pi Labs 1–9, all 6 Past Exams (2022–2026), Complete D-H Exam Pack &amp; all 43 Textbook Sheet Solutions.</p>
        <p class="ar-block" style="opacity:0.93;font-size:0.93rem;">شرح شامل ومبسط لمنهج د. طارق خضر (8 محاضرات + جميع الريكوردات) ومعامل م. هبة وم. أحمد على الراسبيري باي (9 معامل)، مع تجميعة كل الامتحانات السابقة (2022–2026) ومسائل الـ D-H ومسائل الكتاب الـ 43 محلولة بالكامل.</p>

        <div class="hero-progress-wrap">
          <div class="hero-progress-row">
            <span>
              <strong class="en-inline">Overall Study Progress: ${stats.done} / ${stats.total} units (${stats.pct}%)</strong>
              <strong class="ar-inline" dir="rtl">التقدم الكلي في المذاكرة: ${stats.done} من ${stats.total} (${stats.pct}%)</strong>
            </span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-sm" style="background:#fff;color:var(--primary-dark);font-weight:800;" data-route-btn="exampack" type="button">📚 Exams + D-H + Book Pack · تجميعة الامتحانات وD-H والكتاب</button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;" data-route-btn="exams" type="button">📝 Question Bank (${coreQbCount + coreMcqCount})</button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;" data-route-btn="cheatsheet" type="button">⚡ Cheatsheet</button>
              <button class="btn btn-sm" id="export-progress-btn" style="background:rgba(15,23,42,0.3);color:#fff;" type="button" title="Save a backup file of this device's progress">💾 Export</button>
              <button class="btn btn-sm" id="import-progress-btn" style="background:rgba(15,23,42,0.3);color:#fff;" type="button" title="Restore progress from a saved JSON file">📥 Import</button>
              <input type="file" id="import-progress-file" accept=".json,application/json" style="display:none;" />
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

      <section class="exampack-home-strip">
        <div class="exampack-home-head">
          <div>
            <div class="en-block" style="font-weight:800;font-size:1rem;">📚 All Past Exams (2022–2026) + Complete D-H Pack + Textbook Sheet Solutions</div>
            <div class="ar-block" style="font-weight:800;font-size:0.95rem;color:var(--purple);">🔥 تجميعة المراجعة النهائية الشاملة في صفحة واحدة — كل الامتحانات السابقة + كل مسائل الـ D-H (مضمونة!) + كل مسائل الكتاب</div>
          </div>
          <button class="btn btn-primary btn-sm" data-route-btn="exampack" type="button">📚 Open Full Pack · افتح التجميعة الكاملة →</button>
        </div>
        <div class="exampack-home-pills">
          <button class="exampack-pill-card" data-open-pack="exams" type="button">
            <strong>📝 6 Past Exams (19 Qs)</strong>
            <span>امتحانات 2022–2026 مجمّعة بالترتيب</span>
          </button>
          <button class="exampack-pill-card exampack-dh-card" data-open-pack="dh" type="button">
            <strong>📐 Complete D-H Pack (16 Qs)</strong>
            <span>🔥 أول مرة هيجيب D-H — المحاضرات + الامتحانات + الكتاب</span>
          </button>
          <button class="exampack-pill-card" data-open-pack="book" type="button">
            <strong>📖 Textbook / Sheet (43 Book Prs)</strong>
            <span>كل مسائل شابتر 1 وشابتر 2 محلولة بالكامل</span>
          </button>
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
            ["all", `All (${stats.total}) · الكل`],
            ["lectures", `📚 Lectures (${stats.totalLec}) · المحاضرات`],
            ["sections", `🔧 Sections & Labs (${stats.totalSec}) · السكاشن`],
            ["remaining", "⏳ Remaining · المتبقي"],
            ["completed", "✓ Completed · المكتمل"]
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
              <h2><span class="en-inline">📚 Lectures (1–${stats.totalLec})</span> <span class="ar-inline" dir="rtl">المحاضرات</span></h2>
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
        !filteredLectures.length && !filteredSections.length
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
    document.querySelectorAll("[data-open-pack]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.exampack.tab = btn.dataset.openPack;
        state.exampack.search = "";
        navigate("exampack");
      });
    });
    document.querySelectorAll("[data-jump-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.jumpQ;
        state.qbank.tab = "written";
        state.qbank.preset = "all";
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
    const exportBtn = document.getElementById("export-progress-btn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        try {
          const payload = JSON.stringify(
            {
              app: "robotics_study_hub_v1",
              exportedAt: new Date().toISOString(),
              theme: state.theme,
              lang: state.lang,
              completed: state.completed,
              quizAnswers: state.quizAnswers,
              mcqBankAnswers: state.mcqBankAnswers,
              solvedProblems: state.solvedProblems || {}
            },
            null,
            2
          );
          const blob = new Blob([payload], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "robotics-progress-backup.json";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        } catch (err) {
          alert("Could not export backup on this browser.");
        }
      });
    }
    const importBtn = document.getElementById("import-progress-btn");
    const importInput = document.getElementById("import-progress-file");
    if (importBtn && importInput) {
      importBtn.addEventListener("click", () => importInput.click());
      importInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const data = JSON.parse(String(reader.result || "{}"));
            if (data.completed && typeof data.completed === "object") state.completed = data.completed;
            if (data.quizAnswers && typeof data.quizAnswers === "object") state.quizAnswers = data.quizAnswers;
            if (data.mcqBankAnswers && typeof data.mcqBankAnswers === "object") state.mcqBankAnswers = data.mcqBankAnswers;
            if (data.solvedProblems && typeof data.solvedProblems === "object") state.solvedProblems = data.solvedProblems;
            if (data.theme === "dark" || data.theme === "light") state.theme = data.theme;
            if (["both", "en", "ar"].includes(data.lang)) state.lang = data.lang;
            saveState();
            applyTheme();
            applyLang();
            renderSidebar();
            renderHome();
            alert("Progress restored successfully on this device! · تم استرجاع تقدمك بنجاح على هذا الجهاز!");
          } catch (err) {
            alert("Invalid backup JSON file. · ملف النسخة الاحتياطية غير صالح.");
          }
        };
        reader.readAsText(file);
        importInput.value = "";
      });
    }
    const resetBtn = document.getElementById("reset-progress-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("Reset all completed lessons, solved problems, and quiz answers on this device?\nهل تريد إعادة تعيين جميع المحاضرات والمسائل والكويزات على هذا الجهاز؟")) {
          state.completed = {};
          state.quizAnswers = {};
          state.mcqBankAnswers = {};
          state.solvedProblems = {};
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

    const list = getCoreLessons();
    const idx = list.findIndex((l) => l.id === lessonId);
    const done = !!state.completed[lesson.id];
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
                  <div class="quiz-q-top">
                    <span class="quiz-q-num">Question ${qIdx + 1} of ${quizList.length}</span>
                    ${renderLevelBadge(q.level)}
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
      <header class="lesson-header">
        <div class="lesson-header-top">
          <div style="flex:1;min-width:240px;">
            <span class="badge ${lesson.kind === "lecture" ? "badge-blue" : "badge-teal"}">${escapeHtml(lesson.badge)}</span>
            <h1 class="en-block">${escapeHtml(lesson.title)}</h1>
            <div class="lesson-ar-title ar-block">${escapeHtml(lesson.titleAr)}</div>
            <div class="bilingual-pair" style="margin-top:8px;">
              <div class="en-block" style="color:var(--text-muted);">${escapeHtml(lesson.summary)}</div>
              <div class="ar-block">${escapeHtml(lesson.summaryAr)}</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end;">
            <button id="toggle-complete-btn" class="btn btn-complete ${done ? "done" : ""}" type="button">
              ${done ? "✓ Completed · تم المذاكرة" : "○ Mark as Completed · تحديد كمكتمل"}
            </button>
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
        <button id="toggle-complete-bottom" class="btn btn-complete ${done ? "done" : ""}" type="button">
          ${done ? "✓ Completed · تم المذاكرة" : "○ Mark as Completed · تحديد كمكتمل"}
        </button>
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

  function isDhItem(item) {
    return (
      !item.backup &&
      (/D-H/i.test(item.lecture || "") ||
        /^rec-lec[78]-|^mid22-q1$|^fin22-q2$|^fin23-q2$|^sh-2-(29|30|31|32|33|34|36|37)$/.test(item.id))
    );
  }

  function isBookSheetItem(item) {
    return !item.backup && /^sh-/.test(item.id);
  }

  function getExamPackSets() {
    const D = window.STUDY_DATA;
    const core = D.questionBank.filter((q) => !q.backup);
    const pastExams = core.filter(isPastExamItem);
    const dhAll = core.filter(isDhItem);
    const bookAll = core.filter(isBookSheetItem);
    const seen = new Set();
    const allUnique = [];
    [...pastExams, ...dhAll, ...bookAll].forEach((q) => {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        allUnique.push(q);
      }
    });
    return { pastExams, dhAll, bookAll, allUnique };
  }

  // ==================== VIEW 2.5: UNIFIED EXAMS + D-H + TEXTBOOK MASTER PACK ====================
  function renderExamPack() {
    const D = window.STUDY_DATA;
    const ep = state.exampack;
    const { pastExams, dhAll, bookAll, allUnique } = getExamPackSets();
    document.getElementById("topbar-title").textContent = "📚 Exams + D-H + Textbook Master Pack";

    const sq = ep.search.trim().toLowerCase();
    const matchSearch = (q) => {
      if (!sq) return true;
      return [q.source, q.examGroup, q.lecture, q.type, q.topic, q.shortLabel, q.question, q.questionAr, q.answer, q.answerAr]
        .join(" ")
        .toLowerCase()
        .includes(sq);
    };

    const renderPackCard = (q, numBadge) => {
      const isOpen = !!ep.openIds[q.id];
      const isSolved = !!(state.solvedProblems && state.solvedProblems[q.id]);
      const dhHighlight = isDhItem(q);
      return `
        <article class="q-card ${dhHighlight ? "pack-dh-card" : ""}" id="ep-${escapeHtml(q.id)}" ${isSolved ? 'style="border-color:var(--success);"' : ""}>
          <div class="q-card-badges">
            ${numBadge ? `<span class="badge ${dhHighlight ? "badge-warn" : "badge-purple"}">${escapeHtml(numBadge)}</span>` : ""}
            ${renderLevelBadge(q.level)}
            ${isSolved ? `<span class="badge badge-green">✓ Solved · تم الحل</span>` : ""}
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
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;" class="no-print">
            <button class="btn btn-sm ${isOpen ? "btn-primary" : "btn-outline"} ep-toggle-ans" data-ep-qid="${escapeHtml(q.id)}" type="button">
              ${isOpen ? "▲ Hide Solution · إخفاء الحل" : "▼ Show Model Solution · إظهار الحل النموذجي"}
            </button>
            <button class="btn btn-sm btn-complete ${isSolved ? "done" : ""} ep-toggle-solved" data-solved-id="${escapeHtml(q.id)}" type="button">
              ${isSolved ? "✓ Solved · تم الحل" : "○ Mark Solved · تحديد كمحلول"}
            </button>
          </div>
          <div class="q-answer-panel ${isOpen ? "open" : ""}" id="ep-ans-${escapeHtml(q.id)}">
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
    };

    const renderGroupSection = (id, titleEn, titleAr, noteHtml, items) => {
      const visible = items.filter(matchSearch);
      if (!visible.length) return "";
      return `
        <div class="pack-group-head" id="${escapeHtml(id)}">
          <div>
            <h3 class="en-block">${titleEn} <span class="badge badge-blue">${visible.length}</span></h3>
            <div class="ar-block">${titleAr}</div>
            ${noteHtml ? `<div class="pack-group-note">${noteHtml}</div>` : ""}
          </div>
        </div>
        ${visible.map((q, i) => renderPackCard(q, `#${i + 1}`)).join("")}`;
    };

    // Build organized sections depending on active tab
    const examOrder = [
      { key: "Midterm 2022 (ACE 322)", ar: "1️⃣ ميدتيرم 2022 (ACE 322)", note: "" },
      { key: "Final 2022 (ACE 322)", ar: "2️⃣ فاينل 2022 (ACE 322)", note: "" },
      { key: "Final 2023 (ACE 322)", ar: "3️⃣ فاينل 2023 (ACE 322)", note: "ℹ️ <strong>Note:</strong> Final 2023 Q1 is identical to Final 2022 Q1 above (<code>fin22-q1</code>)." },
      { key: "Midterm 2024 (ACE 351)", ar: "4️⃣ ميدتيرم 2024 (ACE 351)", note: "" },
      { key: "Final 2025 (MEC 403 Shebin)", ar: "5️⃣ فاينل 2025 (كريدت شبين MEC 403)", note: "ℹ️ <strong>Note:</strong> Final 2025 Q2 (3-DOF RRR D-H) is identical to Final 2023 Q2 above (<code>fin23-q2</code>)." },
      { key: "Final 2026 (AI312)", ar: "6️⃣ فاينل 2026 (AI312 · 5/1/2026)", note: "" }
    ];

    const dhWhiteboard = dhAll.filter((q) => q.id.startsWith("rec-lec"));
    const dhPastExams = dhAll.filter(isPastExamItem);
    const dhTextbook = dhAll.filter(isBookSheetItem);

    const bookCh1 = bookAll.filter((q) => q.id.startsWith("sh-1-"));
    const bookVectors = bookAll.filter((q) => /^sh-2-([12367]|8|10)$/.test(q.id));
    const bookTransforms = bookAll.filter((q) => /^sh-2-(4|5|11|14|16|19)$/.test(q.id));
    const bookIK = bookAll.filter((q) => /^sh-2-(21|23|26|28)$/.test(q.id));
    const bookDH = bookAll.filter((q) => /^sh-2-(29|30|31|32|33|34|36|37)$/.test(q.id));

    let visibleCards = [];
    let bodyHtml = "";

    const dhBannerHtml = `
      <div class="callout callout-exam" style="border-width:2px;margin-bottom:18px;">
        <div class="callout-title">📐 🔥 D-H Exam Strategy (First Time on Your Exam! · لأول مرة في الامتحان — احفظ القواعد الذهبية دي)</div>
        <div class="bilingual-pair">
          <div class="en-block">1) <strong>Drawing + Table = Full Marks; Table WITHOUT Drawing = ZERO!</strong> (Dr. Tarek Lec 7 [59:56]).<br>2) <strong>Follow-Through Grading:</strong> If your axes have 1 small slip but your D-H table matches YOUR drawing, you still get the table marks.<br>3) <strong>Final Format (Lec 8 [43:58]):</strong> Focus on <strong>Frame Assignment Drawing &amp; D-H Table</strong> (<code>Pr. 2.18</code>, <code>Pr. 2.19</code> SCARA <code>2d₂</code> trap, <code>Pr. 2.20</code>, and the 3 Past-Exam D-H problems below!).</div>
          <div class="ar-block">1) <strong>الرسمة (ترقيم المفاصل + محاور Z وX) والجدول معاً = الدرجة النهائية</strong> — الجدول بدون رسمة = <strong>صفر!</strong><br>2) <strong>التصحيح التتابعي:</strong> لو جدولك مطابق لرسمتك بتاخد درجة الجدول.<br>3) ركّز جداً على <strong>مسائل السبورة (<code>Pr. 2.18</code> و<code>Pr. 2.19</code> SCARA وفخ <code>2d₂</code> و<code>Pr. 2.20</code>)</strong> + مسائل D-H في الامتحانات (2022، 2023، 2025) + مسائل الشيت (<code>2.29–2.40</code>)!</div>
        </div>
      </div>`;

    if (ep.tab === "exams") {
      visibleCards = pastExams.filter(matchSearch);
      bodyHtml = examOrder
        .map((ex, idx) =>
          renderGroupSection(
            `ep-ex-${idx}`,
            `📝 ${ex.key}`,
            ex.ar,
            ex.note,
            pastExams.filter((q) => q.examGroup === ex.key)
          )
        )
        .join("");
    } else if (ep.tab === "dh") {
      visibleCards = dhAll.filter(matchSearch);
      bodyHtml =
        dhBannerHtml +
        renderGroupSection(
          "ep-dh-lec",
          "🔥 Part A: Dr. Tarek Lectures 7–8 Whiteboard D-H Problems & Rules",
          "🔥 أولاً: مسائل السبورة وقواعد د. طارق في المحاضرة 7 و8 (الأعلى توقعاً!)",
          "",
          dhWhiteboard
        ) +
        renderGroupSection(
          "ep-dh-exams",
          "📝 Part B: Past-Exam D-H Problems (Midterm 2022, Final 2022, Final 2023/2025)",
          "📝 ثانياً: مسائل الـ D-H التي جاءت في الامتحانات السابقة",
          "",
          dhPastExams
        ) +
        renderGroupSection(
          "ep-dh-book",
          "📖 Part C: All Textbook / Sheet D-H Problems (Ch. 2 Pr. 2.29 – 2.40)",
          "📖 ثالثاً: جميع مسائل الـ D-H في الكتاب والشيت (من Pr. 2.29 حتى Pr. 2.40 شاملة PUMA 562 وSCARA)",
          "",
          dhTextbook
        );
    } else if (ep.tab === "book") {
      visibleCards = bookAll.filter(matchSearch);
      bodyHtml =
        renderGroupSection("ep-bk-ch1", "📖 Ch. 1: Robot Workspaces (Pr. 1.1 – 1.3)", "📖 الفصل الأول: مسائل فضاء العمل (Pr. 1.1 – 1.3)", "", bookCh1) +
        renderGroupSection("ep-bk-vec", "📖 Ch. 2 (Part 1): Vectors, Frames & Pure Rotations (Pr. 2.1 – 2.10)", "📖 الفصل الثاني (جزء 1): المتجهات والأطر والدوران (Pr. 2.1 – 2.10)", "", bookVectors) +
        renderGroupSection("ep-bk-tr", "📖 Ch. 2 (Part 2): Transformations & Matrix Inverses (Pr. 2.4–2.5, 2.11–2.20)", "📖 الفصل الثاني (جزء 2): التحويلات المتجانسة ومعكوس المصفوفة", "", bookTransforms) +
        renderGroupSection("ep-bk-ik", "📖 Ch. 2 (Part 3): Position & Orientation IK — Spherical, RPY & Euler (Pr. 2.21 – 2.28)", "📖 الفصل الثاني (جزء 3): الكينماتيكا العكسية (الكروي وRPY وEuler)", "", bookIK) +
        renderGroupSection("ep-bk-dh", "📐 Ch. 2 (Part 4): D-H Representation & Manipulators (Pr. 2.29 – 2.40)", "📐 الفصل الثاني (جزء 4): مسائل D-H في الكتاب والشيت (Pr. 2.29 – 2.40)", "", bookDH);
    } else {
      // ALL COMBINED (Zero duplicates: 19 Past Exams + 13 Extra D-H [5 Lec 7-8 + 8 Book D-H] + 20 Remaining Book Prs = 52 Unique Cards!)
      visibleCards = allUnique.filter(matchSearch);
      bodyHtml =
        `<div class="pack-mega-divider" id="pack-sec-exams">
          <h2>📝 Section 1: All 6 Past Exams (2022–2026) — ${pastExams.length} Questions</h2>
          <div class="ar-block">القسم الأول: تجميعة كل الامتحانات السابقة بالكامل (2022–2026)</div>
        </div>` +
        examOrder
          .map((ex, idx) =>
            renderGroupSection(
              `ep-ex-${idx}`,
              `📝 ${ex.key}`,
              ex.ar,
              ex.note,
              pastExams.filter((q) => q.examGroup === ex.key)
            )
          )
          .join("") +
        `<div class="pack-mega-divider pack-mega-dh" id="pack-sec-dh">
          <h2>📐 Section 2: Complete D-H Exam Pack (Lectures 7–8 + Textbook D-H) — ${dhWhiteboard.length + dhTextbook.length} Cards (+ 3 Exam D-H Above = ${dhAll.length} Total!)</h2>
          <div class="ar-block">القسم الثاني: تجميعة مسائل الـ D-H بالكامل (مسائل السبورة م7–م8 + مسائل الشيت 2.29–2.40 — بجانب 3 مسائل D-H في الامتحانات أعلاه)</div>
        </div>` +
        dhBannerHtml +
        renderGroupSection(
          "ep-dh-lec",
          "🔥 Dr. Tarek Lectures 7–8 Whiteboard D-H Problems & Rules",
          "🔥 مسائل السبورة وقواعد د. طارق في المحاضرة 7 و8 (الأعلى توقعاً!)",
          "",
          dhWhiteboard
        ) +
        renderGroupSection(
          "ep-dh-book",
          "📖 Textbook / Sheet D-H Problems (Ch. 2 Pr. 2.29 – 2.40)",
          "📖 مسائل الـ D-H في الكتاب والشيت (Pr. 2.29 – 2.40)",
          "",
          dhTextbook
        ) +
        `<div class="pack-mega-divider" id="pack-sec-book">
          <h2>📖 Section 3: Remaining Textbook / Sheet Problems (Ch. 1 &amp; Ch. 2 Pr. 1.1 – 2.28) — ${bookCh1.length + bookVectors.length + bookTransforms.length + bookIK.length} Cards (+ 8 D-H Book Cards Above = All 43 Book Problems!)</h2>
          <div class="ar-block">القسم الثالث: باقي مسائل الكتاب والشيت بالكامل (الفصل 1 والفصل 2 من Pr. 1.1 إلى Pr. 2.28)</div>
        </div>` +
        renderGroupSection("ep-bk-ch1", "📖 Ch. 1: Workspaces (Pr. 1.1 – 1.3)", "📖 الفصل الأول: فضاء العمل", "", bookCh1) +
        renderGroupSection("ep-bk-vec", "📖 Ch. 2: Vectors, Frames & Rotations (Pr. 2.1 – 2.10)", "📖 الفصل الثاني: المتجهات والأطر والدوران", "", bookVectors) +
        renderGroupSection("ep-bk-tr", "📖 Ch. 2: Transformations & Inverses (Pr. 2.4–2.5, 2.11–2.20)", "📖 الفصل الثاني: التحويلات ومعكوس المصفوفة", "", bookTransforms) +
        renderGroupSection("ep-bk-ik", "📖 Ch. 2: Spherical, RPY & Euler IK (Pr. 2.21 – 2.28)", "📖 الفصل الثاني: الكروي وRPY وEuler", "", bookIK);
    }

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <header class="lesson-header" style="border-top:4px solid var(--purple);">
        <div class="lesson-header-top">
          <div style="flex:1;min-width:240px;">
            <span class="badge badge-purple">📚 Unified Revision Pack · تجميعة ليلة الامتحان</span>
            <h1 class="en-block">Complete Exam Pack: Past Exams + D-H Pack + Textbook Problems (${allUnique.length} Cards)</h1>
            <div class="lesson-ar-title ar-block">تجميعة الامتحانات السابقة + كل مسائل الـ D-H (لأول مرة في الامتحان!) + كل مسائل الكتاب والشيت في مكان واحد</div>
            <div class="bilingual-pair">
              <div class="en-block" style="color:var(--text-muted);">All <strong>6 Past Exams (2022–2026)</strong>, all <strong>16 D-H Problems &amp; Grading Rules</strong> (Lectures 7–8 + Exams + Book), and all <strong>43 Solved Textbook Problems</strong> organized cleanly in one printable page.</div>
              <div class="ar-block">كل <strong>الامتحانات السابقة (6 امتحانات 2022–2026)</strong> + كل <strong>مسائل الـ D-H الـ 16</strong> (السبورة + الامتحانات + الكتاب) + كل <strong>مسائل الكتاب الـ 43</strong> مترتبة في صفحة واحدة قابلة للطباعة أو المراجعة السريعة.</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;" class="no-print">
            <button class="btn btn-primary btn-sm" id="ep-print-btn" type="button">🖨 Print / Save PDF</button>
          </div>
        </div>
      </header>

      <section class="search-panel no-print">
        <div class="search-input-wrap">
          <span class="search-icon">🔍</span>
          <input id="ep-search-input" class="search-input" type="search"
            value="${escapeHtml(ep.search)}"
            placeholder="Filter this pack (SCARA, Pr. 2.18, Pr. 2.19, PUMA, RPY, Euler, Camera, 2025, 2026...) | ابحث داخل التجميعة..." />
        </div>
        <div class="filter-pills">
          ${[
            ["all", `🔥 All Combined (${allUnique.length}) · الكل مجمّع`],
            ["exams", `📝 Past Exams 2022–2026 (${pastExams.length}) · الامتحانات`],
            ["dh", `📐 Complete D-H Pack (${dhAll.length}) · كل مسائل D-H`],
            ["book", `📖 Textbook / Sheet (${bookAll.length} cards · 43 Prs) · الكتاب`]
          ]
            .map(
              ([val, lbl]) =>
                `<button class="pill-btn ${ep.tab === val ? "active" : ""}" data-ep-tab="${val}" type="button">${lbl}</button>`
            )
            .join("")}
        </div>
        ${
          ep.tab === "all" && !sq
            ? `<div class="cheat-jump-bar" style="margin-top:12px;margin-bottom:0;">
                <a class="pill-btn" style="text-decoration:none;" href="#pack-sec-exams">↓ 1. Past Exams (${pastExams.length})</a>
                <a class="pill-btn" style="text-decoration:none;border-color:var(--warn-border);color:var(--warn);" href="#pack-sec-dh">↓ 2. 🔥 D-H Pack (${dhAll.length})</a>
                <a class="pill-btn" style="text-decoration:none;" href="#pack-sec-book">↓ 3. Textbook / Sheet (43 Prs)</a>
              </div>`
            : ""
        }
      </section>

      <div class="qbank-toolbar no-print">
        <div style="font-size:0.88rem;font-weight:700;color:var(--text-muted);display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span>Showing <strong style="color:var(--primary);">${visibleCards.length}</strong> solved problem cards</span>
          <span class="badge badge-green">✓ Solved on this device: ${visibleCards.filter((q) => state.solvedProblems && state.solvedProblems[q.id]).length} / ${visibleCards.length}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="ep-expand-all" class="btn btn-outline btn-sm" type="button">👁 Show All Solutions · إظهار كل الحلول</button>
          <button id="ep-collapse-all" class="btn btn-outline btn-sm" type="button">🙈 Hide All (Self-Test) · إخفاء الكل</button>
          ${ep.search ? `<button id="ep-clear-search" class="btn btn-outline btn-sm" type="button">↺ Clear Search</button>` : ""}
        </div>
      </div>

      ${
        visibleCards.length
          ? bodyHtml
          : `<div class="empty-state">
              <div class="en-block">No matching problems found in this pack for "${escapeHtml(ep.search)}".</div>
              <div class="ar-block">لا توجد مسائل مطابقة للبحث داخل التجميعة.</div>
            </div>`
      }
    `;

    document.getElementById("ep-print-btn")?.addEventListener("click", () => window.print());
    const epSearch = document.getElementById("ep-search-input");
    if (epSearch) {
      epSearch.addEventListener("input", (e) => {
        state.exampack.search = e.target.value;
        const pos = e.target.selectionStart;
        renderExamPack();
        const fresh = document.getElementById("ep-search-input");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      });
    }
    document.getElementById("ep-clear-search")?.addEventListener("click", () => {
      state.exampack.search = "";
      renderExamPack();
    });
    document.querySelectorAll("[data-ep-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.exampack.tab = btn.dataset.epTab;
        saveState();
        renderExamPack();
      });
    });
    document.querySelectorAll(".ep-toggle-solved").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.solvedId;
        if (!state.solvedProblems) state.solvedProblems = {};
        if (state.solvedProblems[qid]) delete state.solvedProblems[qid];
        else state.solvedProblems[qid] = true;
        saveState();
        renderExamPack();
      });
    });
    document.getElementById("ep-expand-all")?.addEventListener("click", () => {
      visibleCards.forEach((q) => (state.exampack.openIds[q.id] = true));
      renderExamPack();
    });
    document.getElementById("ep-collapse-all")?.addEventListener("click", () => {
      state.exampack.openIds = {};
      renderExamPack();
    });
    document.querySelectorAll(".ep-toggle-ans").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.epQid;
        const panel = document.getElementById("ep-ans-" + qid);
        const nowOpen = !state.exampack.openIds[qid];
        if (nowOpen) state.exampack.openIds[qid] = true;
        else delete state.exampack.openIds[qid];
        if (panel) panel.classList.toggle("open", nowOpen);
        btn.classList.toggle("btn-primary", nowOpen);
        btn.classList.toggle("btn-outline", !nowOpen);
        btn.textContent = nowOpen ? "▲ Hide Solution · إخفاء الحل" : "▼ Show Model Solution · إظهار الحل النموذجي";
      });
    });
  }

  function renderExams() {
    const D = window.STUDY_DATA;
    const qb = state.qbank;
    const coreMcqs = getAllInteractiveMcqs();
    const coreQb = D.questionBank;
    const totalCore = coreQb.length + coreMcqs.length;
    document.getElementById("topbar-title").textContent = "Past Exams & Question Bank";

    const main = document.getElementById("main-content");

    const modeTabsHtml = `
      <header class="lesson-header">
        <span class="badge badge-purple">📝 Complete Question Bank + Past Exams Archive</span>
        <h1 class="en-block">Past Exams &amp; Comprehensive Question Bank (${totalCore} Questions)</h1>
        <div class="lesson-ar-title ar-block">بنك الأسئلة الشامل (${totalCore} سؤال) + أرشيف امتحانات السنين السابقة (2022–2026)</div>
        <div class="bilingual-pair">
          <div class="en-block" style="color:var(--text-muted);">Covers ALL 8 Lectures, Doctor's Recording Traps, Sensors (Ch. 9), Sections &amp; Labs (1–9), all 6 Past Exams (2022–2026), and all 43 Textbook Sheet Problems — with both <strong>Solved Written/Exam Problems (${coreQb.length})</strong> and an <strong>Interactive MCQ &amp; T/F Bank (${coreMcqs.length})</strong>.</div>
          <div class="ar-block">يغطي المنهج بالكامل: المحاضرات الـ 8 + فخاخ وتنبيهات الريكوردات + الحساسات (شابتر 9) + السكاشن والمعامل (1–9) + كل الامتحانات السابقة (2022–2026) + مسائل الكتاب الـ 43 — مقسم بين <strong>مسائل محلولة (${coreQb.length})</strong> و<strong>بنك اختياري وصح/غلط تفاعلي (${coreMcqs.length})</strong>.</div>
        </div>
      </header>

      <div class="qbank-mode-tabs" role="tablist" aria-label="Question Bank Mode">
        <button class="qbank-tab-btn ${qb.tab === "written" ? "active" : ""}" data-qb-tab="written" type="button" role="tab" aria-selected="${qb.tab === "written"}">
          <span class="en-inline">📝 Past Exams &amp; Solved Problems (${coreQb.length})</span>
          <span class="ar-inline" dir="rtl">الامتحانات والمسائل المحلولة (${coreQb.length})</span>
        </button>
        <button class="qbank-tab-btn ${qb.tab === "mcq" ? "active" : ""}" data-qb-tab="mcq" type="button" role="tab" aria-selected="${qb.tab === "mcq"}">
          <span class="en-inline">✅ Interactive MCQ &amp; T/F Bank (${coreMcqs.length})</span>
          <span class="ar-inline" dir="rtl">بنك الاختياري والصح والغلط التفاعلي (${coreMcqs.length})</span>
        </button>
      </div>
    `;

    // ---------- TAB A: INTERACTIVE MCQ & TRUE/FALSE PRACTICE BANK ----------
    if (qb.tab === "mcq") {
      const m = qb.mcq;
      const ans = state.mcqBankAnswers || {};
      const activePool = coreMcqs;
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
          if (m.level && m.level !== "all" && (item.level || "medium") !== m.level) return false;
          if (m.category !== "all" && item.category !== m.category) return false;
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
              <strong>🎲 Mock Exam Mode Active (20 Random Questions) · وضع الامتحان التجريبي العشوائي</strong>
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
            <span><span class="en-inline">Correct</span> <span class="ar-inline">صحيح</span></span>
          </div>
          <div class="mcq-score-stat">
            <strong id="mcq-stat-wrong" style="color:var(--danger);">${totalWrong}</strong>
            <span><span class="en-inline">Wrong</span> <span class="ar-inline">خطأ</span></span>
          </div>
          <div class="mcq-score-stat">
            <strong id="mcq-stat-answered" style="color:var(--primary);">${totalAnswered} / ${coreMcqs.length}</strong>
            <span id="mcq-stat-pct"><span class="en-inline">Answered (${accPct}%)</span> <span class="ar-inline">تم حله</span></span>
          </div>
          <div style="margin-inline-start:auto;display:flex;gap:8px;flex-wrap:wrap;">
            <button id="mcq-start-mock" class="btn btn-primary btn-sm" type="button">🎲 Mock Exam (20 Random) · امتحان تجريبي</button>
            <button id="mcq-start-hard-mock" class="btn btn-sm" style="background:linear-gradient(135deg,#dc2626,#ea580c);color:#fff;" type="button">🔥 Hard &amp; Traps Challenge (20)</button>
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
                    ["all", `All (${coreMcqs.length}) · الكل`],
                    ["recording", `🎙️ Doctor Traps (${coreMcqs.filter((x) => x.category === "recording").length})`],
                    ["sensors", `📡 Sensors Ch. 9 (${coreMcqs.filter((x) => x.category === "sensors").length})`],
                    ["labs", `🔧 Labs 1–9 (${coreMcqs.filter((x) => x.category === "labs").length})`],
                    ["past-exam", `📝 Past Exams (${coreMcqs.filter((x) => x.category === "past-exam").length})`],
                    ["lesson", `📚 Lesson Quizzes (${coreMcqs.filter((x) => x.category === "lesson").length})`]
                  ]
                    .map(
                      ([val, lbl]) =>
                        `<button class="pill-btn ${m.category === val ? "active" : ""}" data-mcq-cat="${val}" type="button">${lbl}</button>`
                    )
                    .join("")}
                </div>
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
                    <label for="mcq-filter-level">Difficulty Level · مستوى السؤال</label>
                    <select id="mcq-filter-level" class="filter-select">
                      <option value="all" ${(m.level || "all") === "all" ? "selected" : ""}>All Levels (${activePool.length}) · كل المستويات</option>
                      <option value="easy" ${m.level === "easy" ? "selected" : ""}>🟢 Easy (${activePool.filter((x) => x.level === "easy").length}) · سهل</option>
                      <option value="medium" ${m.level === "medium" ? "selected" : ""}>🟡 Medium (${activePool.filter((x) => (x.level || "medium") === "medium").length}) · متوسط</option>
                      <option value="hard" ${m.level === "hard" ? "selected" : ""}>🔴 Hard (${activePool.filter((x) => x.level === "hard").length}) · صعب</option>
                      <option value="trap" ${m.level === "trap" ? "selected" : ""}>🔥 Exam Trap (${activePool.filter((x) => x.level === "trap").length}) · فخ امتحان</option>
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
            Showing <strong style="color:var(--primary);">${filteredMcqs.length}</strong> of ${activePool.length} interactive questions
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
                      <div class="q-card-badges" style="margin-bottom:8px;align-items:center;">
                        <span class="badge badge-purple">#${idx + 1} · ${q.kind === "tf" ? "True / False" : "MCQ"}</span>
                        ${renderLevelBadge(q.level)}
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

      const startMock = (hardOnly = false) => {
        const pool = (hardOnly ? coreMcqs.filter((x) => x.level === "hard" || x.level === "trap") : coreMcqs).slice();
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        state.qbank.mcq.mockIds = pool.slice(0, Math.min(20, pool.length)).map((x) => x.id);
        renderExams();
      };

      document.getElementById("mcq-start-mock")?.addEventListener("click", () => startMock(false));
      document.getElementById("mcq-start-hard-mock")?.addEventListener("click", () => startMock(true));
      document.getElementById("mcq-reshuffle-mock")?.addEventListener("click", () => startMock(false));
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
      document.getElementById("mcq-filter-level")?.addEventListener("change", (e) => {
        state.qbank.mcq.level = e.target.value;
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
        state.qbank.mcq = { search: "", unit: "all", kind: "all", level: "all", category: "all", status: "all", mockIds: null };
        renderExams();
      });

      const mcqById = new Map(coreMcqs.map((q) => [q.id, q]));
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
    const activeQbPool = coreQb;
    const uniqueLectures = [...new Set(activeQbPool.map((q) => q.lecture))];
    const uniqueExams = [
      ...new Set(activeQbPool.flatMap((q) => (Array.isArray(q.examGroups) ? q.examGroups : [q.examGroup])))
    ];
    const uniqueTypes = [...new Set(activeQbPool.map((q) => q.type))];

    const presetCounts = {
      all: coreQb.length,
      "past-exams": coreQb.filter(isPastExamItem).length,
      dh: coreQb.filter(isDhItem).length,
      recording: coreQb.filter((q) => /Recording/i.test(q.examGroup || "")).length,
      sensors: coreQb.filter((q) => /Sensors/i.test(q.lecture || "")).length,
      labs: coreQb.filter((q) => /Labs|Sections/i.test(q.lecture || "")).length,
      sheets: coreQb.filter((q) => /^Sheet/i.test(q.source || "")).length
    };

    const sq = qb.search.trim().toLowerCase();
    const filtered = activeQbPool.filter((item) => {
      if (qb.preset === "past-exams" && !isPastExamItem(item)) return false;
      if (qb.preset === "dh" && !isDhItem(item)) return false;
      if (qb.preset === "recording" && !/Recording/i.test(item.examGroup || "")) return false;
      if (qb.preset === "sensors" && !/Sensors/i.test(item.lecture || "")) return false;
      if (qb.preset === "labs" && !/Labs|Sections/i.test(item.lecture || "")) return false;
      if (qb.preset === "sheets" && !/^Sheet/i.test(item.source || "")) return false;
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
            ["all", `All (${presetCounts.all}) · الكل`],
            ["past-exams", `📚 Past Exams 2022–2026 (${presetCounts["past-exams"]})`],
            ["dh", `📐 All D-H Problems (${presetCounts.dh}) · مسائل D-H`],
            ["recording", `🎙️ Doctor's Recording Bank (${presetCounts.recording})`],
            ["sensors", `📡 Sensors Ch. 9 (${presetCounts.sensors})`],
            ["labs", `🔧 Sections & Labs 1–9 (${presetCounts.labs})`],
            ["sheets", `📄 Textbook Sheets (${presetCounts.sheets})`]
          ]
            .map(
              ([val, lbl]) =>
                `<button class="pill-btn ${qb.preset === val ? "active" : ""}" data-qb-preset="${val}" type="button">${lbl}</button>`
            )
            .join("")}
        </div>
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
          Showing <strong style="color:var(--primary);">${filtered.length}</strong> of ${activeQbPool.length} solved questions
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
                const isSolved = !!(state.solvedProblems && state.solvedProblems[q.id]);
                return `
                  <article class="q-card" id="q-${escapeHtml(q.id)}" ${isSolved ? 'style="border-color:var(--success);"' : ""}>
                    <div class="q-card-badges">
                      ${renderLevelBadge(q.level)}
                      ${isSolved ? `<span class="badge badge-green">✓ Solved · تم الحل</span>` : ""}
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
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                      <button class="btn btn-sm ${isOpen ? "btn-primary" : "btn-outline"} toggle-ans-btn" data-qid="${escapeHtml(q.id)}" type="button">
                        ${isOpen ? "▲ Hide Answer · إخفاء الإجابة" : "▼ Show Answer · إظهار الإجابة"}
                      </button>
                      <button class="btn btn-sm btn-complete ${isSolved ? "done" : ""} qb-toggle-solved" data-solved-id="${escapeHtml(q.id)}" type="button">
                        ${isSolved ? "✓ Solved · تم الحل" : "○ Mark Solved · تحديد كمحلول"}
                      </button>
                    </div>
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
    document.querySelectorAll(".qb-toggle-solved").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.solvedId;
        if (!state.solvedProblems) state.solvedProblems = {};
        if (state.solvedProblems[qid]) delete state.solvedProblems[qid];
        else state.solvedProblems[qid] = true;
        saveState();
        renderExams();
      });
    });
  }

  // ==================== VIEW 4: QUICK CHEATSHEET ====================
  function renderCheatsheet() {
    const D = window.STUDY_DATA;
    document.getElementById("topbar-title").textContent = "Quick Cheatsheet · ملخص القوانين";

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
        ${D.cheatsheet
          .map(
            (c) => `<a class="pill-btn" style="text-decoration:none;" href="#cheat-${escapeHtml(c.id)}">${escapeHtml(c.short)}</a>`
          )
          .join("")}
      </div>

      ${D.cheatsheet
        .map(
          (c) => `
          <section class="content-section" id="cheat-${escapeHtml(c.id)}">
            <div class="content-section-head">
              <h2 class="en-block">${formatRich(c.title)}</h2>
              <div class="ar-block">${formatRich(c.titleAr)}</div>
            </div>
            <div class="bilingual-pair">
              <div class="en-block">${formatRich(c.en)}</div>
              <div class="ar-block">${formatRich(c.ar)}</div>
            </div>
            ${c.extraHtml ? `<div style="margin-top:12px;">${c.extraHtml}</div>` : ""}
          </section>`
        )
        .join("")}
    `;

    document.getElementById("print-cheat-btn")?.addEventListener("click", () => window.print());
  }

  // Main Router
  function renderMain() {
    if (state.route === "home") renderHome();
    else if (state.route === "exampack") renderExamPack();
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

    // Request persistent storage on mobile/desktop so the browser keeps this device's progress safe
    if (typeof navigator !== "undefined" && navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }

    // Keep multiple tabs on the same device synced automatically
    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEY) {
        state = loadState();
        applyTheme();
        applyLang();
        renderSidebar();
        renderMain();
      }
    });

    // Scroll to top button
    const topBtn = document.getElementById("scroll-top-btn");
    window.addEventListener("scroll", () => {
      topBtn.classList.toggle("show", window.scrollY > 360);
    });
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  document.addEventListener("DOMContentLoaded", init);
})();
