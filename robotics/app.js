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
    route: "home",
    homeFilter: "all",
    homeSearch: "",
    qbank: {
      search: "",
      lecture: "all",
      exam: "all",
      type: "all",
      openIds: {}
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
        qbank: { ...defaultState.qbank, ...(parsed.qbank || {}), openIds: {} }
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
        quizAnswers: state.quizAnswers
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

  function getAllLessons() {
    const D = window.STUDY_DATA;
    return [...D.lectures, ...D.sections];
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
    getAllLessons().forEach((lesson) => {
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
    document.getElementById("nav-qbank-count").textContent = D.questionBank.length;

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
    const totalQuizCount = getAllLessons().reduce((acc, l) => acc + (l.quiz ? l.quiz.length : 0), 0);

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
        <p class="hero-sub en-block">Complete bilingual explanations for Dr. Tarek Y. Khedr's lectures, Eng. Heba &amp; Eng. Ahmed's Raspberry Pi labs, all 6 past exams (2022–2026), and all 43 textbook sheet solutions — with interactive quizzes and cheatsheet.</p>
        <p class="ar-block" style="opacity:0.93;font-size:0.93rem;">شرح شامل ومبسط لمحاضرات د. طارق خضر، وسكاشن ومعامل م. هبة وم. أحمد على الراسبيري باي، مع تجميع وحل جميع الامتحانات السابقة (2022–2026) وحلول الشيت بالكامل.</p>

        <div class="hero-progress-wrap">
          <div class="hero-progress-row">
            <span>
              <strong class="en-inline">Overall Study Progress: ${stats.done} / ${stats.total} units (${stats.pct}%)</strong>
              <strong class="ar-inline" dir="rtl">التقدم الكلي في المذاكرة: ${stats.done} من ${stats.total} (${stats.pct}%)</strong>
            </span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;" data-route-btn="exams" type="button">📝 Past Exams (${D.questionBank.length})</button>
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
          <div class="stat-value" style="color:var(--purple);">${D.questionBank.length}</div>
          <div class="stat-label"><span class="en-block">Solved Exam &amp; Sheet Qs</span><span class="ar-block">أسئلة امتحانات وشيت محلولة</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--success);">${stats.quizCorrect} / ${totalQuizCount}</div>
          <div class="stat-label"><span class="en-block">Review Quiz Correct</span><span class="ar-block">إجابات المراجعة الصحيحة</span></div>
        </div>
      </section>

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
            ["all", "All (17) · الكل"],
            ["lectures", "📚 Lectures (8) · المحاضرات"],
            ["sections", "🔧 Sections & Labs (9) · السكاشن"],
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
              <h2><span class="en-inline">📚 Lectures (1–8)</span> <span class="ar-inline" dir="rtl">المحاضرات</span></h2>
              <span style="font-size:0.84rem;color:var(--text-soft);">Dr. Tarek Y. Khedr · Kinematics, D-H, Sensors &amp; Trajectory</span>
            </div>
            <div class="cards-grid">${filteredLectures.map(renderCard).join("")}</div>`
          : ""
      }

      ${
        filteredSections.length
          ? `<div class="section-heading">
              <h2><span class="en-inline">🔧 Sections &amp; Labs (1–9)</span> <span class="ar-inline" dir="rtl">السكاشن والمعامل</span></h2>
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
    document.querySelectorAll("[data-jump-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.jumpQ;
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
          saveState();
          renderSidebar();
          renderHome();
        }
      });
    }
  }

  // ==================== VIEW 2: LESSON / SECTION DETAIL ====================
  function renderLesson(lessonId) {
    const all = getAllLessons();
    const idx = all.findIndex((l) => l.id === lessonId);
    const lesson = all[idx];
    if (!lesson) {
      navigate("home");
      return;
    }

    const done = !!state.completed[lesson.id];
    const prevLesson = idx > 0 ? all[idx - 1] : null;
    const nextLesson = idx < all.length - 1 ? all[idx + 1] : null;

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
                  <a class="video-card" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">
                    <div class="video-card-top">
                      <span class="yt-pill">▶ YouTube</span>
                      <span class="badge ${v.lang === "AR" ? "badge-teal" : "badge-blue"}">${
                        v.lang === "AR" ? "عربي · Arabic" : "English"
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
  function renderExams() {
    const D = window.STUDY_DATA;
    const qb = state.qbank;
    document.getElementById("topbar-title").textContent = "Past Exams & Question Bank";

    const uniqueLectures = [...new Set(D.questionBank.map((q) => q.lecture))];
    const uniqueExams = [
      ...new Set(D.questionBank.flatMap((q) => (Array.isArray(q.examGroups) ? q.examGroups : [q.examGroup])))
    ];
    const uniqueTypes = [...new Set(D.questionBank.map((q) => q.type))];

    const sq = qb.search.trim().toLowerCase();
    const filtered = D.questionBank.filter((item) => {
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
        item.question,
        item.questionAr,
        item.answer,
        item.answerAr
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(sq);
    });

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <header class="lesson-header">
        <span class="badge badge-purple">📝 Complete Exam Archive + Sheet Solutions</span>
        <h1 class="en-block">Past Exams &amp; Question Bank (${D.questionBank.length} Questions)</h1>
        <div class="lesson-ar-title ar-block">الامتحانات السابقة (2022–2026) وبنك أسئلة الشيت والمعامل</div>
        <div class="bilingual-pair">
          <div class="en-block" style="color:var(--text-muted);">Includes Midterm 2022, Final 2022, Final 2023, Midterm 2024, Final 2025 (Shebin Credit), Final 2026 (AI312), all 43 Sheet Problems (Ch. 1 &amp; Ch. 2), plus Sensors &amp; Lab exam questions — with verified step-by-step answers and errata corrections.</div>
          <div class="ar-block">يجمع كل أسئلة الامتحانات السابقة (ميدتيرم 2022 و2024 وفاينل 2022 و2023 و2025 و2026) مع جميع مسائل الشيت الـ 43 وأسئلة الحساسات والسكاشن، مع إجابات مدققة وتصحيح للأخطاء الشائعة في الحلول اليدوية.</div>
        </div>
      </header>

      <section class="search-panel">
        <div class="search-input-wrap">
          <span class="search-icon">🔍</span>
          <input id="qb-search-input" class="search-input" type="search"
            value="${escapeHtml(qb.search)}"
            placeholder="Search questions, matrices, SCARA, PUMA, cubic, camera, cylindrical... | ابحث في الأسئلة..." />
        </div>
        <div class="qbank-filters">
          <div class="filter-field">
            <label for="qb-filter-exam">Exam / Source · المصدر</label>
            <select id="qb-filter-exam" class="filter-select">
              <option value="all">All Sources (${D.questionBank.length})</option>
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
          Showing <strong style="color:var(--primary);">${filtered.length}</strong> of ${D.questionBank.length} questions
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
