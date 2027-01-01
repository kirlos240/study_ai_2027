/* =====================================================================
   Robotics Study Hub — Pure Vanilla JS Interactive Engine
   Zero frameworks · Works via file:// double-click · Persists localStorage
   ===================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "robotics_study_hub_v1";

  function toLocalIsoDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function parseLocalIsoDate(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  function getDefaultExamDate() {
    const now = new Date();
    const plus3 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 3);
    return toLocalIsoDate(plus3);
  }

  const plannerSessionKept = new Set();

  const defaultState = {
    theme: "light",
    lang: "both", // 'both' | 'en' | 'ar'
    completed: {}, // { lessonId: true }
    bookmarks: {}, // { lessonId: true } — saved per device!
    quizAnswers: {}, // { lessonId: { qIdx: chosenIdx } }
    mcqBankAnswers: {}, // { mcqId: chosenIdx }
    solvedProblems: {}, // { qid: true } — saved per device!
    mistakes: null, // { mcqId: { lastWrongChoice, wrongCount, firstAt, lastAt } } — saved per device!
    flashcards: {}, // { cardId: 'known' | 'learning' } — saved per device!
    planner: {
      examDate: getDefaultExamDate(),
      todayHours: 4.0,
      dailyHours: 6.5,
      scope: "backlog", // 'backlog' | 'all'
      priority: "sequential", // 'sequential' | 'high-yield' | 'crash'
      includeSections: true,
      includeMocks: true,
      lightExamMorning: true,
      doneTasks: {}
    },
    fcView: {
      cat: "all", // 'all' | 'learning' | 'known' | 'ch1' | 'ch2' | 'ch9' | 'labs'
      order: null,
      idx: 0,
      flipped: false
    },
    mistakesView: {
      search: "",
      category: "all", // 'all' | 'lectures' | 'labs' | 'exams' | 'hard'
      level: "all",
      retryAnswers: {} // temporary session retry picks so you can re-test fresh!
    },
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
      const validHomeFilters = ["all", "lectures", "sections", "bookmarked", "remaining", "completed"];
      const validPresets = ["all", "final", "past-exams", "dh", "recording", "sensors", "labs", "sheets"];
      const validMcqCats = ["all", "final", "recording", "sensors", "labs", "past-exam", "lesson"];
      const validPackTabs = ["all", "final", "exams", "dh", "book"];
      const normPackTab = parsed.exampackTab === "part2" ? "final" : parsed.exampackTab;
      const normPreset = parsed.qbank && parsed.qbank.preset === "part2" ? "final" : parsed.qbank && parsed.qbank.preset;
      const normMcqCat = parsed.qbank && parsed.qbank.mcq && parsed.qbank.mcq.category === "part2" ? "final" : parsed.qbank && parsed.qbank.mcq && parsed.qbank.mcq.category;
      const rawRoute = parsed.route === "lesson:lec8" ? "lesson:lec7" : parsed.route;
      const validRoute =
        typeof rawRoute === "string" &&
        (rawRoute === "home" ||
          rawRoute === "planner" ||
          rawRoute === "exampack" ||
          rawRoute === "exams" ||
          rawRoute === "mistakes" ||
          rawRoute === "flashcards" ||
          rawRoute === "cheatsheet" ||
          rawRoute === "tools" ||
          /^lesson:(lec[1-7]|sec[1-9])$/.test(rawRoute))
          ? rawRoute
          : "home";
      const savedPlanner = parsed.planner && typeof parsed.planner === "object" ? parsed.planner : {};
      const validScopes = ["backlog", "all"];
      const validPrios = ["sequential", "high-yield", "crash"];
      const cleanCompleted = { ...(parsed.completed || {}) };
      if (cleanCompleted.lec8) {
        cleanCompleted.lec7 = true;
        delete cleanCompleted.lec8;
      }
      const cleanBookmarks = { ...(parsed.bookmarks || {}) };
      if (cleanBookmarks.lec8) {
        cleanBookmarks.lec7 = true;
        delete cleanBookmarks.lec8;
      }
      return {
        ...structuredCloneFallback(defaultState),
        ...parsed,
        homeFilter: validHomeFilters.includes(parsed.homeFilter) ? parsed.homeFilter : "all",
        completed: cleanCompleted,
        bookmarks: cleanBookmarks,
        quizAnswers: parsed.quizAnswers || {},
        mcqBankAnswers: parsed.mcqBankAnswers || {},
        solvedProblems: parsed.solvedProblems || {},
        mistakes: parsed.mistakes && typeof parsed.mistakes === "object" ? parsed.mistakes : null,
        flashcards: parsed.flashcards && typeof parsed.flashcards === "object" ? parsed.flashcards : {},
        planner: {
          ...structuredCloneFallback(defaultState.planner),
          ...savedPlanner,
          examDate: parseLocalIsoDate(savedPlanner.examDate) ? savedPlanner.examDate : getDefaultExamDate(),
          todayHours: Math.min(16, Math.max(0.5, Number(savedPlanner.todayHours) || defaultState.planner.todayHours)),
          dailyHours: Math.min(16, Math.max(1, Number(savedPlanner.dailyHours) || defaultState.planner.dailyHours)),
          scope: validScopes.includes(savedPlanner.scope) ? savedPlanner.scope : "backlog",
          priority: validPrios.includes(savedPlanner.priority) ? savedPlanner.priority : "sequential",
          includeSections: typeof savedPlanner.includeSections === "boolean" ? savedPlanner.includeSections : true,
          includeMocks: typeof savedPlanner.includeMocks === "boolean" ? savedPlanner.includeMocks : true,
          lightExamMorning: typeof savedPlanner.lightExamMorning === "boolean" ? savedPlanner.lightExamMorning : true,
          doneTasks: savedPlanner.doneTasks && typeof savedPlanner.doneTasks === "object" ? { ...savedPlanner.doneTasks } : {}
        },
        fcView: structuredCloneFallback(defaultState.fcView),
        mistakesView: structuredCloneFallback(defaultState.mistakesView),
        route: validRoute,
        exampack: {
          ...defaultState.exampack,
          tab: validPackTabs.includes(normPackTab) ? normPackTab : "all"
        },
        qbank: {
          ...structuredCloneFallback(defaultState.qbank),
          ...(parsed.qbank || {}),
          preset: validPresets.includes(normPreset) ? normPreset : "all",
          openIds: {},
          mcq: {
            ...defaultState.qbank.mcq,
            ...((parsed.qbank && parsed.qbank.mcq) || {}),
            category: validMcqCats.includes(normMcqCat) ? normMcqCat : "all",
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
        bookmarks: state.bookmarks || {},
        quizAnswers: state.quizAnswers,
        mcqBankAnswers: state.mcqBankAnswers,
        solvedProblems: state.solvedProblems || {},
        mistakes: state.mistakes && typeof state.mistakes === "object" ? state.mistakes : {},
        flashcards: state.flashcards && typeof state.flashcards === "object" ? state.flashcards : {},
        planner: state.planner || structuredCloneFallback(defaultState.planner),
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

  // ==================== MY MISTAKES BANK HELPERS (Saved Per Device) ====================
  function ensureMistakesSeeded() {
    if (state.mistakes !== null && typeof state.mistakes === "object") return;
    const seeded = {};
    const now = Date.now();
    // Auto-import any wrong answers the student already made in Lesson/Section quizzes
    getAllLessons().forEach((lesson) => {
      const ansMap = (state.quizAnswers && state.quizAnswers[lesson.id]) || {};
      (lesson.quiz || []).forEach((q, idx) => {
        if (ansMap[idx] !== undefined && ansMap[idx] !== q.correct) {
          seeded[`lq-${lesson.id}-${idx}`] = {
            lastWrongChoice: ansMap[idx],
            wrongCount: 1,
            firstAt: now,
            lastAt: now
          };
        }
      });
    });
    // Auto-import any wrong answers already in the Interactive MCQ Bank
    const bankAns = state.mcqBankAnswers || {};
    getCoreInteractiveMcqs().forEach((item) => {
      if (bankAns[item.id] !== undefined && bankAns[item.id] !== item.correct) {
        seeded[item.id] = {
          lastWrongChoice: bankAns[item.id],
          wrongCount: 1,
          firstAt: now,
          lastAt: now
        };
      }
    });
    state.mistakes = seeded;
    saveState();
  }

  function recordMistake(mcqId, chosenIdx) {
    if (!state.mistakes || typeof state.mistakes !== "object") state.mistakes = {};
    const prev = state.mistakes[mcqId];
    state.mistakes[mcqId] = {
      lastWrongChoice: chosenIdx,
      wrongCount: (prev && prev.wrongCount ? prev.wrongCount : 0) + 1,
      firstAt: (prev && prev.firstAt) || Date.now(),
      lastAt: Date.now()
    };
    saveState();
    updateMistakesBadge();
  }

  function removeMistake(mcqId) {
    if (!state.mistakes || typeof state.mistakes !== "object") return;
    delete state.mistakes[mcqId];
    if (state.mistakesView && state.mistakesView.retryAnswers) {
      delete state.mistakesView.retryAnswers[mcqId];
    }
    saveState();
    updateMistakesBadge();
  }

  function getActiveMistakeItems() {
    if (!state.mistakes || typeof state.mistakes !== "object") return [];
    const byId = new Map(getCoreInteractiveMcqs().map((q) => [q.id, q]));
    const rows = [];
    Object.keys(state.mistakes).forEach((id) => {
      const item = byId.get(id);
      if (item) rows.push({ item, meta: state.mistakes[id] });
    });
    rows.sort((a, b) => (b.meta.lastAt || 0) - (a.meta.lastAt || 0));
    return rows;
  }

  function updateMistakesBadge() {
    const badge = document.getElementById("nav-mistakes-count");
    if (!badge) return;
    const count = getActiveMistakeItems().length;
    badge.textContent = count > 0 ? String(count) : "0";
    badge.style.background = count > 0 ? "var(--danger)" : "var(--success)";
    badge.style.color = "#fff";
  }

  function triggerPagePdf(filenameTitle) {
    const prevTitle = document.title;
    if (filenameTitle) document.title = filenameTitle;
    const restore = () => {
      document.title = prevTitle;
    };
    window.addEventListener("afterprint", restore, { once: true });
    window.print();
    setTimeout(restore, 4000);
  }

  function printCleanMcqPdf(entries, titleEn, titleAr, filterLabel, filenameTitle) {
    const letters = ["A", "B", "C", "D"];
    const lvlMap = {
      easy: { bg: "#dcfce7", fg: "#166534", label: "🟢 Easy · سهل" },
      medium: { bg: "#fef9c3", fg: "#854d0e", label: "🟡 Medium · متوسط" },
      hard: { bg: "#fee2e2", fg: "#991b1b", label: "🔴 Hard · صعب" },
      trap: { bg: "#ffedd5", fg: "#9a3412", label: "🔥 Exam Trap · فخ امتحان" }
    };
    const nowStr = new Date().toLocaleString();
    const cards = entries
      .map((entry, idx) => {
        const q = entry.item || entry;
        const meta = entry.meta || {};
        const lv = lvlMap[q.level || "medium"] || lvlMap.medium;
        const optsHtml = (q.options || [])
          .map((opt, oIdx) => {
            const isCor = oIdx === q.correct;
            const isPrevWrong = meta.lastWrongChoice === oIdx && !isCor;
            return `<div class="pdf-opt ${isCor ? "is-cor" : ""} ${isPrevWrong ? "is-prev" : ""}">
              <span class="pdf-ol">${letters[oIdx] || oIdx + 1}</span>
              <span class="pdf-ot">${formatRich(opt)}</span>
              ${isCor ? `<span class="pdf-tag-ok">✓ Correct · الصحيح</span>` : ""}
              ${isPrevWrong ? `<span class="pdf-tag-wr">✕ Your old pick</span>` : ""}
            </div>`;
          })
          .join("");
        return `<article class="pdf-card">
          <div class="pdf-meta">
            <span class="pdf-pill" style="background:#dc2626;color:#fff;">#${idx + 1}</span>
            <span class="pdf-pill" style="background:${lv.bg};color:${lv.fg};">${lv.label}</span>
            ${meta.wrongCount ? `<span class="pdf-pill" style="background:#fef3c7;color:#92400e;">Missed ×${meta.wrongCount}</span>` : ""}
            <span class="pdf-pill" style="background:#dbeafe;color:#1e40af;">${escapeHtml(q.unit || q.sourceLabel || "Question Bank")}</span>
            ${q.tag ? `<span class="pdf-pill" style="background:#f3e8ff;color:#6b21a8;">${escapeHtml(q.tag)}</span>` : ""}
          </div>
          <div class="pdf-q-en">${formatRich(q.q)}</div>
          ${q.qAr ? `<div class="pdf-q-ar" dir="rtl">${formatRich(q.qAr)}</div>` : ""}
          <div class="pdf-opts">${optsHtml}</div>
          <div class="pdf-exp">
            <div class="pdf-exp-head">✅ Model Answer (${letters[q.correct] || q.correct + 1}) · الإجابة النموذجية والشرح</div>
            ${q.expEn ? `<div>${formatRich(q.expEn)}</div>` : ""}
            ${q.expAr ? `<div class="pdf-exp-ar" dir="rtl">${formatRich(q.expAr)}</div>` : ""}
          </div>
        </article>`;
      })
      .join("");

    let sheet = document.getElementById("pdf-print-sheet");
    if (!sheet) {
      sheet = document.createElement("div");
      sheet.id = "pdf-print-sheet";
      document.body.appendChild(sheet);
    }
    sheet.innerHTML = `
      <header class="pdf-hero">
        <h1>${escapeHtml(titleEn)}</h1>
        <div class="pdf-ar" dir="rtl">${escapeHtml(titleAr)} (${entries.length} سؤال)</div>
        <div class="pdf-sub">Robotics ACE 322 · ${escapeHtml(nowStr)}${filterLabel ? " · " + escapeHtml(filterLabel) : ""} · BY Kerolos Tadros</div>
      </header>
      ${cards}
      <div class="pdf-foot">Robotics Study Hub (ACE 322) · BY <strong>Kerolos Tadros</strong></div>`;

    const prevTitle = document.title;
    if (filenameTitle) document.title = filenameTitle;
    document.body.classList.add("printing-pdf-sheet");
    const cleanup = () => {
      document.body.classList.remove("printing-pdf-sheet");
      document.title = prevTitle;
    };
    window.addEventListener("afterprint", cleanup, { once: true });
    setTimeout(() => {
      window.print();
      setTimeout(cleanup, 4000);
    }, 80);
  }

  function buildMistakesStudySheetHtml(entries, filterLabel) {
    const letters = ["A", "B", "C", "D"];
    const lvlMap = {
      easy: { bg: "#dcfce7", fg: "#166534", label: "🟢 Easy · سهل" },
      medium: { bg: "#fef9c3", fg: "#854d0e", label: "🟡 Medium · متوسط" },
      hard: { bg: "#fee2e2", fg: "#991b1b", label: "🔴 Hard · صعب" },
      trap: { bg: "#ffedd5", fg: "#9a3412", label: "🔥 Exam Trap · فخ امتحان" }
    };
    const nowStr = new Date().toLocaleString();
    const cards = entries
      .map((entry, idx) => {
        const q = entry.item;
        const meta = entry.meta || {};
        const lv = lvlMap[q.level || "medium"] || lvlMap.medium;
        const optsHtml = (q.options || [])
          .map((opt, oIdx) => {
            const isCor = oIdx === q.correct;
            const isPrevWrong = meta.lastWrongChoice === oIdx && !isCor;
            return `<div class="opt ${isCor ? "is-cor" : ""} ${isPrevWrong ? "is-prev" : ""}">
              <span class="ol">${letters[oIdx] || oIdx + 1}</span>
              <span class="ot">${formatRich(opt)}</span>
              ${isCor ? `<span class="tag-ok">✓ Correct · الصحيح</span>` : ""}
              ${isPrevWrong ? `<span class="tag-wr">✕ Your old pick · اختيارك السابق</span>` : ""}
            </div>`;
          })
          .join("");
        return `<article class="card">
          <div class="meta">
            <span class="pill p-num">#${idx + 1}</span>
            <span class="pill" style="background:${lv.bg};color:${lv.fg};">${lv.label}</span>
            <span class="pill p-miss">Missed ×${meta.wrongCount || 1}</span>
            <span class="pill p-src">${escapeHtml(q.unit || q.sourceLabel || "Question Bank")}</span>
            ${q.tag ? `<span class="pill p-tag">${escapeHtml(q.tag)}</span>` : ""}
            <button class="peek-btn no-print" type="button" onclick="this.closest('.card').classList.toggle('reveal')">👁 Show/Hide Answer</button>
          </div>
          <div class="q-en">${formatRich(q.q)}</div>
          ${q.qAr ? `<div class="q-ar" dir="rtl">${formatRich(q.qAr)}</div>` : ""}
          <div class="opts">${optsHtml}</div>
          <div class="exp">
            <div class="exp-head">✅ Model Answer (${letters[q.correct] || q.correct + 1}) &amp; Explanation · الإجابة النموذجية والشرح</div>
            ${q.expEn ? `<div class="exp-en">${formatRich(q.expEn)}</div>` : ""}
            ${q.expAr ? `<div class="exp-ar" dir="rtl">${formatRich(q.expAr)}</div>` : ""}
          </div>
        </article>`;
      })
      .join("\n");

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>My Robotics Mistakes Sheet (ACE 322 · ${entries.length} Questions)</title>
<style>
  :root{--bg:#f8fafc;--card:#ffffff;--ink:#0f172a;--muted:#475569;--border:#e2e8f0;--ok-bg:#ecfdf5;--ok-bd:#10b981;--ok-tx:#065f46;--wr-bg:#fef2f2;--wr-bd:#ef4444;--wr-tx:#991b1b;--pri:#2563eb;}
  body.dark{--bg:#0b1120;--card:#111827;--ink:#f1f5f9;--muted:#94a3b8;--border:#1f2937;--ok-bg:rgba(16,185,129,.14);--ok-tx:#6ee7b7;--wr-bg:rgba(239,68,68,.14);--wr-tx:#fca5a5;}
  *{box-sizing:border-box}
  body{margin:0;padding:18px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:var(--bg);color:var(--ink);line-height:1.55}
  .wrap{max-width:860px;margin:0 auto}
  .hero{background:linear-gradient(135deg,#b91c1c,#1d4ed8);color:#fff;padding:18px 20px;border-radius:14px;margin-bottom:16px}
  .hero h1{margin:0 0 4px;font-size:1.3rem}
  .hero .ar{font-size:1.05rem;font-weight:700;opacity:.96}
  .hero .sub{font-size:.84rem;opacity:.9;margin-top:6px}
  .bar{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 16px}
  .btn{border:1px solid var(--border);background:var(--card);color:var(--ink);padding:8px 13px;border-radius:9px;font-weight:700;font-size:.85rem;cursor:pointer}
  .btn-pri{background:var(--pri);color:#fff;border-color:var(--pri)}
  .card{background:var(--card);border:1px solid var(--border);border-left:4px solid #dc2626;border-radius:12px;padding:14px 16px;margin-bottom:14px;break-inside:avoid;page-break-inside:avoid}
  .meta{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px}
  .pill{font-size:.74rem;font-weight:700;padding:2px 8px;border-radius:999px}
  .p-num{background:#dc2626;color:#fff}
  .p-miss{background:#fef3c7;color:#92400e}
  .p-src{background:#dbeafe;color:#1e40af}
  .p-tag{background:#f3e8ff;color:#6b21a8}
  .peek-btn{margin-inline-start:auto;border:1px solid var(--border);background:transparent;color:var(--muted);padding:2px 8px;border-radius:6px;font-size:.74rem;font-weight:700;cursor:pointer;display:none}
  .q-en{font-weight:700;font-size:.98rem;margin-bottom:5px}
  .q-ar{font-weight:700;font-size:.94rem;color:var(--pri);background:rgba(37,99,235,.06);padding:7px 10px;border-radius:8px;border-right:3px solid var(--pri);margin-bottom:10px}
  .opts{display:grid;gap:6px;margin-bottom:10px}
  .opt{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 10px;border:1px solid var(--border);border-radius:8px;font-size:.9rem}
  .ol{width:24px;height:24px;border-radius:6px;background:rgba(100,116,139,.14);display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:.8rem;flex:0 0 auto}
  .ot{flex:1;min-width:160px}
  .opt.is-cor{background:var(--ok-bg);border-color:var(--ok-bd);color:var(--ok-tx);font-weight:700}
  .opt.is-cor .ol{background:var(--ok-bd);color:#fff}
  .opt.is-prev{background:var(--wr-bg);border-color:var(--wr-bd);color:var(--wr-tx)}
  .tag-ok{font-size:.74rem;font-weight:800;background:var(--ok-bd);color:#fff;padding:2px 7px;border-radius:999px}
  .tag-wr{font-size:.72rem;font-weight:700;background:var(--wr-bd);color:#fff;padding:2px 7px;border-radius:999px}
  .exp{background:var(--ok-bg);border:1px solid var(--ok-bd);border-radius:9px;padding:9px 12px;font-size:.88rem}
  .exp-head{font-weight:800;color:var(--ok-tx);margin-bottom:4px}
  .exp-ar{margin-top:5px;padding-top:5px;border-top:1px dashed rgba(16,185,129,.35);font-weight:600}
  table.mat{display:inline-table;vertical-align:middle;border-collapse:collapse;margin:2px 4px;border-left:2px solid currentColor;border-right:2px solid currentColor}
  table.mat td{padding:1px 6px;text-align:center;font-size:.84rem}
  code{background:rgba(100,116,139,.14);padding:1px 5px;border-radius:4px;font-size:.86em}
  /* Self-test mode hides answers until clicked */
  body.hide-ans .peek-btn{display:inline-block}
  body.hide-ans .card:not(.reveal) .opt.is-cor,body.hide-ans .card:not(.reveal) .opt.is-prev{background:transparent;border-color:var(--border);color:var(--ink);font-weight:400}
  body.hide-ans .card:not(.reveal) .opt.is-cor .ol{background:rgba(100,116,139,.14);color:var(--ink)}
  body.hide-ans .card:not(.reveal) .tag-ok,body.hide-ans .card:not(.reveal) .tag-wr,body.hide-ans .card:not(.reveal) .exp{display:none}
  footer{text-align:center;color:var(--muted);font-size:.82rem;margin:20px 0 6px}
  @media print{
    body{background:#fff!important;color:#000!important;padding:0}
    .no-print{display:none!important}
    .hero{-webkit-print-color-adjust:exact;print-color-adjust:exact}
    .opt.is-cor,.opt.is-prev,.exp,.pill,.q-ar{-webkit-print-color-adjust:exact;print-color-adjust:exact}
    body.hide-ans .opt.is-cor{background:#ecfdf5!important;border-color:#10b981!important;color:#065f46!important;font-weight:700!important}
    body.hide-ans .tag-ok,body.hide-ans .exp{display:block!important}
  }
</style>
</head>
<body>
<div class="wrap">
  <header class="hero">
    <h1>🎯 My Robotics Mistakes Review Sheet · ملخص أخطائي قبل الامتحان</h1>
    <div class="ar" dir="rtl">مراجعة سريعة لصباح الامتحان — منهج الروبوتات الصناعية ACE 322 (${entries.length} سؤال)</div>
    <div class="sub">Exported: ${escapeHtml(nowStr)}${filterLabel ? " · Filter: " + escapeHtml(filterLabel) : ""} · Works 100% Offline</div>
  </header>
  <div class="bar no-print">
    <button class="btn btn-pri" type="button" onclick="window.print()">🖨️ Print / Save as PDF · حفظ PDF</button>
    <button class="btn" id="tog-ans" type="button" onclick="document.body.classList.toggle('hide-ans');this.textContent=document.body.classList.contains('hide-ans')?'👁 Show All Answers · إظهار الإجابات':'🙈 Self-Test (Hide Answers) · إخفاء الإجابات'">🙈 Self-Test (Hide Answers) · إخفاء الإجابات</button>
    <button class="btn" type="button" onclick="document.body.classList.toggle('dark')">🌙 Dark / Light</button>
  </div>
  ${cards}
  <footer>Robotics Study Hub (ACE 322) · BY <strong>Kerolos Tadros</strong></footer>
</div>
</body>
</html>`;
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
    const fcBadge = document.getElementById("nav-flashcards-count");
    if (fcBadge) {
      const fcs = D.flashcards || [];
      const known = fcs.filter((c) => state.flashcards && state.flashcards[c.id] === "known").length;
      fcBadge.textContent = `${known}/${fcs.length}`;
    }
    const planBadge = document.getElementById("nav-planner-badge");
    if (planBadge) {
      const rem = stats.total - stats.done;
      planBadge.textContent = rem > 0 ? `${rem} left` : "✓ Done";
      planBadge.style.background = rem > 0 ? "#d97706" : "var(--success)";
      planBadge.style.color = "#fff";
    }
    updateMistakesBadge();

    const lecContainer = document.getElementById("nav-lectures");
    lecContainer.innerHTML = D.lectures
      .map((l) => {
        const done = !!state.completed[l.id];
        const bm = !!(state.bookmarks && state.bookmarks[l.id]);
        const active = state.route === "lesson:" + l.id;
        return `
          <button class="nav-item ${active ? "active" : ""}" data-route="lesson:${l.id}" type="button">
            <span class="nav-check ${done ? "done" : ""}">${done ? "✓" : ""}</span>
            <span class="nav-label">
              <span class="en-inline">${escapeHtml(l.shortTitle)}${bm ? " 🔖" : ""}</span>
              <span class="ar-inline" dir="rtl">${escapeHtml(l.shortTitleAr)}${bm ? " 🔖" : ""}</span>
            </span>
          </button>`;
      })
      .join("");

    const secContainer = document.getElementById("nav-sections");
    secContainer.innerHTML = D.sections
      .map((s) => {
        const done = !!state.completed[s.id];
        const bm = !!(state.bookmarks && state.bookmarks[s.id]);
        const active = state.route === "lesson:" + s.id;
        return `
          <button class="nav-item ${active ? "active" : ""}" data-route="lesson:${s.id}" type="button">
            <span class="nav-check ${done ? "done" : ""}">${done ? "✓" : ""}</span>
            <span class="nav-label">
              <span class="en-inline">${escapeHtml(s.shortTitle)}${bm ? " 🔖" : ""}</span>
              <span class="ar-inline" dir="rtl">${escapeHtml(s.shortTitleAr)}${bm ? " 🔖" : ""}</span>
            </span>
          </button>`;
      })
      .join("");

    document.querySelectorAll(".sidebar-nav .nav-item[data-route]").forEach((btn) => {
      const r = btn.dataset.route;
      if (r === "home" || r === "planner" || r === "exampack" || r === "exams" || r === "mistakes" || r === "flashcards" || r === "cheatsheet" || r === "tools") {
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
    const epSets = getExamPackSets();

    document.getElementById("topbar-title").textContent = "Home · Robotics ACE 322";

    const q = state.homeSearch.trim().toLowerCase();
    const filter = state.homeFilter;

    function matchLesson(item) {
      if (filter === "lectures" && item.kind !== "lecture") return false;
      if (filter === "sections" && item.kind !== "section") return false;
      if (filter === "bookmarked" && !(state.bookmarks && state.bookmarks[item.id])) return false;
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
      const bm = !!(state.bookmarks && state.bookmarks[item.id]);
      const ansMap = state.quizAnswers[item.id] || {};
      const qTotal = (item.quiz || []).length;
      const qDone = Object.keys(ansMap).length;
      const badgeCls = item.kind === "lecture" ? "badge-blue" : "badge-teal";
      return `
        <article class="lesson-card ${done ? "completed" : ""}" data-open-lesson="${item.id}" tabindex="0" role="button">
          <div class="card-top">
            <span class="badge ${badgeCls}">${escapeHtml(item.badge)}</span>
            <div style="display:flex;gap:5px;align-items:center;">
              ${bm ? `<span class="badge badge-warn" title="Bookmarked">🔖</span>` : ""}
              ${
                done
                  ? `<span class="badge badge-green">✓ <span class="en-inline">Completed</span><span class="ar-inline">مكتمل</span></span>`
                  : `<span class="badge badge-warn"><span class="en-inline">To Study</span><span class="ar-inline">لم يُدرس بعد</span></span>`
              }
            </div>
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

    const nextTodo = getCoreLessons().find((l) => !state.completed[l.id]) || getCoreLessons()[0];
    const bookmarkedCount = getCoreLessons().filter((l) => state.bookmarks && state.bookmarks[l.id]).length;
    const main = document.getElementById("main-content");
    main.innerHTML = `
      <section class="hero-card">
        <div class="hero-eyebrow">🤖 Menoufia University · FEE · ACE 322 / ACE 351 / MEC 403</div>
        <h1 class="en-block">Industrial Robotics &amp; Embedded Labs — Interactive Study Hub</h1>
        <div class="ar-block" style="font-size:1.35rem;font-weight:800;">منصة مذاكرة مادة الروبوتات الصناعية والمعامل — شرح مبسط بالعربي والإنجليزي</div>
        <p class="hero-sub en-block">Complete bilingual explanations for Dr. Tarek Y. Khedr's ACE 322 lectures (7 Lectures + D-H solving session &amp; all recordings), Eng. Heba &amp; Eng. Ahmed's Raspberry Pi Labs 1–9, Past Exams (2022–2026), Complete D-H Pack &amp; all 43 Textbook Sheet Solutions.</p>
        <p class="ar-block" style="opacity:0.93;font-size:0.93rem;">شرح شامل ومبسط لمنهج د. طارق خضر (7 محاضرات + ريكورد محاضرة حل الـ D-H وجميع الريكوردات) ومعامل م. هبة وم. أحمد على الراسبيري باي (9 معامل)، مع تجميعة كل الامتحانات السابقة (2022–2026) ومسائل الـ D-H ومسائل الكتاب الـ 43 محلولة بالكامل.</p>

        <div class="hero-progress-wrap">
          <div class="hero-progress-row">
            <span>
              <strong class="en-inline">Overall Study Progress: ${stats.done} / ${stats.total} units (${stats.pct}%)</strong>
              <strong class="ar-inline" dir="rtl">التقدم الكلي في المذاكرة: ${stats.done} من ${stats.total} (${stats.pct}%)</strong>
            </span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${
                nextTodo
                  ? `<button class="btn btn-sm" style="background:var(--success);color:#fff;font-weight:800;" data-route-btn="lesson:${nextTodo.id}" type="button">▶ Continue: ${escapeHtml(nextTodo.shortTitle.split(":")[0])}</button>`
                  : ""
              }
              <button class="btn btn-sm" style="background:linear-gradient(135deg,#d97706,#ea580c);color:#fff;font-weight:800;" data-route-btn="planner" type="button">📅 Smart Study Planner · جدول المتراكم</button>
              <button class="btn btn-sm" style="background:#fff;color:var(--primary-dark);font-weight:800;" data-route-btn="exampack" type="button">📚 Exams + D-H + Book Pack · تجميعة الامتحانات وD-H والكتاب</button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;" data-route-btn="exams" type="button">📝 Question Bank (${coreQbCount + coreMcqCount})</button>
              <button class="btn btn-sm" style="background:${getActiveMistakeItems().length ? "linear-gradient(135deg,#dc2626,#ea580c)" : "rgba(16,185,129,0.85)"};color:#fff;font-weight:800;" data-route-btn="mistakes" type="button">🎯 My Mistakes (${getActiveMistakeItems().length}) · أخطائي</button>
              <button class="btn btn-sm" style="background:rgba(124,58,237,0.88);color:#fff;font-weight:700;" data-route-btn="flashcards" type="button">🃏 Flashcards (${(D.flashcards || []).length}) · بطاقات حفظ</button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;" data-route-btn="cheatsheet" type="button">⚡ Cheatsheet</button>
              <button class="btn btn-sm" style="background:rgba(13,148,136,0.85);color:#fff;" data-route-btn="tools" type="button">🧮 4 Calculators · حاسبات</button>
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
          <button class="exampack-pill-card" style="border:2px solid var(--primary);background:linear-gradient(135deg,rgba(37,99,235,0.09),rgba(13,148,136,0.09));" data-open-pack="final" type="button">
            <strong>🎯 Final Exam Blueprint (5 Expected Essays + 4 D-H Vids)</strong>
            <span>🔥 خريطة الفاينال المضمونة: مصفوفات · D-H · معكوس · ش1 · ش9 (بدون Trajectory!)</span>
          </button>
          <button class="exampack-pill-card" data-open-pack="exams" type="button">
            <strong>📝 Past Exams 2022–2026 (${epSets.pastExams.length} Qs)</strong>
            <span>كل امتحانات د. طارق المقررة عليك مجمّعة بالترتيب</span>
          </button>
          <button class="exampack-pill-card exampack-dh-card" data-open-pack="dh" type="button">
            <strong>📐 Complete D-H Pack (${epSets.dhAll.length} Qs)</strong>
            <span>🔥 المحاضرات + الامتحانات + الكتاب (شامل 90°+θ₂ و 2d₂ + 4 فيديوهات)</span>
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
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <a class="btn btn-primary btn-sm" href="${escapeHtml(D.unimatePlaylist.url)}" target="_blank" rel="noopener noreferrer">▶ Lectures Playlist · المحاضرات</a>
                  ${
                    D.unimatePlaylist.sectionsPlaylist
                      ? `<a class="btn btn-sm" style="background:var(--teal);color:#fff;" href="${escapeHtml(D.unimatePlaylist.sectionsPlaylist.url)}" target="_blank" rel="noopener noreferrer">🔧 3 Sections Playlist · شرح 3 سكاشن</a>`
                      : ""
                  }
                </div>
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
            ["bookmarked", `🔖 Bookmarked (${bookmarkedCount}) · المحفوظة`],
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
              bookmarks: state.bookmarks || {},
              quizAnswers: state.quizAnswers,
              mcqBankAnswers: state.mcqBankAnswers,
              solvedProblems: state.solvedProblems || {},
              mistakes: state.mistakes || {},
              flashcards: state.flashcards || {},
              planner: state.planner || structuredCloneFallback(defaultState.planner)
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
            if (data.bookmarks && typeof data.bookmarks === "object") state.bookmarks = data.bookmarks;
            if (data.quizAnswers && typeof data.quizAnswers === "object") state.quizAnswers = data.quizAnswers;
            if (data.mcqBankAnswers && typeof data.mcqBankAnswers === "object") state.mcqBankAnswers = data.mcqBankAnswers;
            if (data.solvedProblems && typeof data.solvedProblems === "object") state.solvedProblems = data.solvedProblems;
            if (data.mistakes && typeof data.mistakes === "object") state.mistakes = data.mistakes;
            else {
              state.mistakes = null;
              ensureMistakesSeeded();
            }
            if (data.flashcards && typeof data.flashcards === "object") state.flashcards = data.flashcards;
            if (data.planner && typeof data.planner === "object") {
              state.planner = { ...structuredCloneFallback(defaultState.planner), ...data.planner };
            }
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
          state.bookmarks = {};
          state.quizAnswers = {};
          state.mcqBankAnswers = {};
          state.solvedProblems = {};
          state.mistakes = {};
          state.flashcards = {};
          state.planner = structuredCloneFallback(defaultState.planner);
          plannerSessionKept.clear();
          if (state.mistakesView) state.mistakesView.retryAnswers = {};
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
                      <span class="yt-pill">${v.featured ? "⭐ Featured" : "▶ YouTube"}</span>
                      <span class="badge ${v.featured ? "badge-warn" : v.lang === "AR" ? "badge-teal" : "badge-blue"}">${
                        v.featured
                          ? `${v.lang === "AR" ? "عربي · مميز" : "EN · Featured"}${v.duration ? " · " + escapeHtml(v.duration) : ""}`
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

    const isBookmarked = !!(state.bookmarks && state.bookmarks[lesson.id]);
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
            <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
              <button id="toggle-bookmark-btn" class="btn btn-outline btn-sm btn-bookmark ${isBookmarked ? "saved" : ""}" type="button">
                ${isBookmarked ? "🔖 Bookmarked · محفوظ" : "☆ Bookmark · حفظ"}
              </button>
              <button class="btn btn-outline btn-sm no-print" id="lesson-pdf-btn" type="button">📥 Save PDF · حفظ PDF</button>
              <button class="btn btn-outline btn-sm" id="jump-to-quiz-btn" type="button">❓ Quiz</button>
            </div>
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
    document.getElementById("toggle-bookmark-btn")?.addEventListener("click", () => {
      if (!state.bookmarks) state.bookmarks = {};
      if (state.bookmarks[lesson.id]) delete state.bookmarks[lesson.id];
      else state.bookmarks[lesson.id] = true;
      saveState();
      renderSidebar();
      renderLesson(lesson.id);
    });

    document.getElementById("lesson-pdf-btn")?.addEventListener("click", () => {
      triggerPagePdf(`Robotics-ACE322-${lesson.id.toUpperCase()}`);
    });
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
        if (!isRight) recordMistake(`lq-${lesson.id}-${qIdx}`, oIdx);
        card.querySelectorAll(".quiz-opt").forEach((ob, idxOpt) => {
          ob.disabled = true;
          if (idxOpt === q.correct) ob.classList.add("correct");
          else if (idxOpt === oIdx) ob.classList.add("wrong");
        });
        const fb = card.querySelector(".quiz-feedback");
        fb.classList.add("show", isRight ? "is-correct" : "is-wrong");
        fb.querySelector(".quiz-feedback-status").textContent = isRight
          ? "✓ Correct! · إجابة صحيحة!"
          : `✕ Not quite — Correct answer is (${letters[q.correct]}). · الإجابة الصحيحة هي (${letters[q.correct]}).  [🎯 Saved to My Mistakes · تم الحفظ في أخطائي]`;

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
    return groups.some((g) => /Midterm|Final|Recent Exam/i.test(g));
  }

  function isDhItem(item) {
    return (
      !item.backup &&
      (/D-H/i.test(item.lecture || "") ||
        /^rec-lec[78]-|^mid22-q1$|^fin17-q2$|^fin22-q2$|^fin23-q2$|^fin25-jan-q2$|^fin26-ace351-q2$|^sh-2-(29|30|31|32|33|34|36|37)$/.test(item.id))
    );
  }

  function isIkItem(item) {
    return !item.backup && /Lec 4:|Inverse Kinematics|Position & Orientation IK/i.test(item.lecture || "");
  }

  function isTransformItem(item) {
    return !item.backup && /Lec 3:|Transformations & Inverse/i.test(item.lecture || "");
  }

  function isCh1Item(item) {
    return !item.backup && /Lec 1–2:|Fundamentals & Workspace/i.test(item.lecture || "");
  }

  function isCh9Item(item) {
    return !item.backup && /Lec 5–6:|Sensors/i.test(item.lecture || "");
  }

  function isFinalFocusItem(item) {
    return !item.backup && (isPastExamItem(item) || isDhItem(item) || isCh9Item(item) || isIkItem(item));
  }

  function isFinalFocusMcq(item) {
    return (
      item.category === "past-exam" ||
      item.category === "part2" ||
      item.category === "sensors" ||
      item.category === "recording" ||
      /^lq-lec[1-7]-/.test(item.id || "")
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
    const finalAll = core.filter(isFinalFocusItem);
    const seen = new Set();
    const allUnique = [];
    [...pastExams, ...dhAll, ...finalAll, ...bookAll].forEach((q) => {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        allUnique.push(q);
      }
    });
    return { pastExams, dhAll, bookAll, finalAll, allUnique };
  }

  // ==================== VIEW 2.5: UNIFIED EXAMS + D-H + TEXTBOOK MASTER PACK ====================
  function renderExamPack() {
    const D = window.STUDY_DATA;
    const ep = state.exampack;
    const { pastExams, dhAll, bookAll, finalAll, allUnique } = getExamPackSets();
    document.getElementById("topbar-title").textContent = "📚 Final Blueprint + Exams + D-H + Book";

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
      { key: "Recent Exam · Ch. 9 Sensors (Dr. Tarek)", ar: "🆕 امتحان د. طارق الفعلي + الـ 10 نقط المطلوبة في شابتر 9 (بالرسومات!)", note: "🔥 يشمل سؤال الكويز الفعلي (Strain Gauge + Dummy Gauge + 6-Track Encoder + Gray Code) والـ 10 نقط المطلوبة في شابتر 9 ورسمة 3-Wire!" },
      { key: "Final 9/6/2026 (ACE 351)", ar: "🆕 فاينل 9/6/2026 كامل (ACE 351 — Q1 تحويلات + Q2 D-H Prismatic L₃ + Q4 كروي (−1,−2,3) وكاميرا + Q5 JIRA والبرمجة!)", note: "🔥 يشمل الصفحتين بالكامل (Q1 + Q2 تعديل Prismatic L₃ + Q4-a,b + Q5-a,b) مع استبعاد Q3 و 5-c Trajectory غير المقررين!" },
      { key: "Final 1/1/2026 (MEC 403)", ar: "🆕 فاينل 1/1/2026 (كروي IK لنقطة (1, −2, 3))", note: "" },
      { key: "Final 2026 (AI312)", ar: "📝 فاينل 5/1/2026 (AI312)", note: "" },
      { key: "Final 11/1/2025 (MEC 403)", ar: "📝 فاينل 11/1/2025 — سؤال D-H (فخ 90°+θ₂)", note: "" },
      { key: "Final 2025 (MEC 403 Shebin)", ar: "📝 فاينل 2025 (كريدت شبين MEC 403 — المقرر عليك فقط)", note: "ℹ️ <strong>Note:</strong> Final 2025 Q2 (3-DOF RRR D-H) is identical to Final 2023 Q2 below (<code>fin23-q2</code>). Skipped Ch. 5 Trajectory Q4 excluded!" },
      { key: "Midterm 20/11/2024 (MEC 403)", ar: "📝 ميدتيرم 20/11/2024 (الأسطواني الربع الثاني)", note: "" },
      { key: "Midterm 2024 (ACE 351)", ar: "📝 ميدتيرم 2024 (ACE 351)", note: "" },
      { key: "Final 2023 (ACE 322)", ar: "📝 فاينل 2023 (ACE 322)", note: "ℹ️ <strong>Note:</strong> Final 2023 Q1 is identical to Final 2022 Q1 below (<code>fin22-q1</code>)." },
      { key: "Final 2022 (ACE 322)", ar: "📝 فاينل 2022 (ACE 322 — المقرر عليك فقط)", note: "" },
      { key: "Midterm 2022 (ACE 322)", ar: "📝 ميدتيرم 2022 (ACE 322)", note: "" },
      { key: "Final 4/6/2017 (ACE 322)", ar: "🆕 فاينل 4/6/2017 (ACE 322 · جزء د. طارق — Pr. 2.20 بوضع الصفر + تحويلات 4 خطوات!)", note: "🔥 سؤال Q2 (13 درجة) هو مسألة الكتاب Pr. 2.20 (روبوت الرش RPR) — استخدم حيلة رسم وضع الصفر المفرود + قاعدة اليد اليمنى! (تم استبعاد Part 2 د. أسامة غير المقرر)" }
    ];

    const finalTrans = finalAll.filter(isTransformItem);
    const finalDh = finalAll.filter(isDhItem);
    const finalIk = finalAll.filter(isIkItem);
    const finalCh1 = finalAll.filter(isCh1Item);
    const finalCh9 = finalAll.filter(isCh9Item);

    const dhWhiteboard = dhAll.filter((q) => q.id.startsWith("rec-lec"));
    const dhPastExams = dhAll.filter(isPastExamItem);
    const dhTextbook = dhAll.filter(isBookSheetItem);

    const bookCh1 = bookAll.filter((q) => q.id.startsWith("sh-1-"));
    const bookVectors = bookAll.filter((q) => /^sh-2-([12367]|8|10)$/.test(q.id));
    const bookTransforms = bookAll.filter((q) => /^sh-2-(4|5|11|14|16|19)$/.test(q.id));
    const bookIK = bookAll.filter((q) => /^sh-2-(21|23|26|28)$/.test(q.id));
    const bookDH = bookAll.filter((q) => /^sh-2-(29|30|31|32|33|34|36|37)$/.test(q.id));

    const fb = D.finalBlueprint;
    const finalBannerHtml = fb
      ? `<div class="content-section" style="border:2px solid var(--primary);background:linear-gradient(135deg,rgba(37,99,235,0.05),rgba(13,148,136,0.05));margin-bottom:20px;">
          <div class="content-section-head">
            <h2 class="en-block">${escapeHtml(fb.titleEn)}</h2>
            <div class="ar-block">${escapeHtml(fb.titleAr)}</div>
          </div>
          <div class="calc-kpi-row" style="margin-bottom:14px;">
            ${fb.expectedEssays
              .map(
                (es) => `<button class="calc-kpi" style="text-align:left;cursor:pointer;" data-ep-jump-lesson="${escapeHtml(es.lessonId)}" type="button">
                  <small>Expected Essay #${es.num}</small>
                  <div style="font-size:0.86rem;font-weight:800;color:var(--primary);margin-top:3px;">${escapeHtml(es.titleEn)}</div>
                  <div class="ar-block" style="font-size:0.78rem;color:var(--teal);margin-top:3px;">${escapeHtml(es.titleAr)}</div>
                </button>`
              )
              .join("")}
          </div>
          <div style="font-weight:800;font-size:0.88rem;margin:10px 0 8px;">📐 4 Recommended D-H Videos (اختار اللي يعجبك واتدرب بإيدك!):</div>
          <div class="unimate-chips" style="margin-bottom:12px;">
            ${fb.dhVideos
              .map(
                (v) => `<a class="unimate-chip" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">
                  <span class="unimate-chip-title">${v.icon} ${escapeHtml(v.title)}</span>
                  <span class="unimate-chip-meta">${escapeHtml(v.lang)} · ⏱ ${escapeHtml(v.duration)}</span>
                </a>`
              )
              .join("")}
          </div>
          <div style="font-weight:800;font-size:0.88rem;margin:10px 0 8px;">🎬 Unimate Playlists (Lectures + 3 Sections) &amp; Course Drive:</div>
          <div class="unimate-chips" style="margin-bottom:14px;">
            ${fb.playlistsAndDrive
              .map(
                (lk) => `<a class="unimate-chip" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer">
                  <span class="unimate-chip-title">${lk.icon} ${escapeHtml(lk.labelEn)}</span>
                  <span class="unimate-chip-meta" dir="rtl">${escapeHtml(lk.labelAr)}</span>
                </a>`
              )
              .join("")}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;" class="no-print">
            <button class="btn btn-primary btn-sm" data-ep-jump-lesson="lec6" type="button">📡 Ch. 9 Exact 10 Points + Drawings</button>
            <button class="btn btn-primary btn-sm" data-ep-jump-lesson="lec7" type="button">📐 Lec 7: D-H Rules + Solving Session</button>
            <button class="btn btn-outline btn-sm" data-ep-jump-final-mcq="true" type="button">✅ Practice Final MCQs (${getAllInteractiveMcqs().filter(isFinalFocusMcq).length})</button>
            <button class="btn btn-outline btn-sm" data-ep-jump-route="tools" type="button">🧮 4 Exam Calculators (T⁻¹ · IK · Encoder · Lab)</button>
            <button class="btn btn-outline btn-sm" data-ep-jump-route="cheatsheet" type="button">⚡ Quick Cheatsheet</button>
          </div>
        </div>`
      : "";

    let visibleCards = [];
    let bodyHtml = "";

    const dhBannerHtml = `
      <div class="callout callout-exam" style="border-width:2px;margin-bottom:18px;">
        <div class="callout-title">📐 🔥 D-H Exam Strategy (First Time on Your Exam! · لأول مرة في الامتحان — احفظ القواعد الذهبية دي)</div>
        <div class="bilingual-pair">
          <div class="en-block">1) <strong>Drawing + Table = Full Marks; Table WITHOUT Drawing = ZERO!</strong> (Dr. Tarek Lec 7 [59:56]).<br>2) <strong>Zero-Pose Trick:</strong> If a robot drawing is bent/confusing (like <code>Pr. 2.20</code> / Final 4/6/2017 Q2), <strong>redraw it stretched flat at zero pose (<code>θ=0</code>)</strong> and apply the Right-Hand Rule!<br>3) <strong>Final Format (Lec 8 [43:58]):</strong> Focus on <strong>Frame Assignment Drawing &amp; D-H Table</strong> (<code>Pr. 2.18</code>, <code>Pr. 2.19</code> SCARA <code>2d₂</code> trap, <code>Pr. 2.20</code>, <strong>L05 Slide 15 <code>90°+θ₂</code> &amp; its Final 9/6/2026 Prismatic <code>L₃</code> variation!</strong>, and the Past-Exam D-H problems below!).</div>
          <div class="ar-block">1) <strong>الرسمة (ترقيم المفاصل + محاور Z وX) والجدول معاً = الدرجة النهائية</strong> — الجدول بدون رسمة = <strong>صفر!</strong><br>2) <strong>حيلة وضع الصفر (Zero-Pose):</strong> أي رسمة مايلة ومش عارف تطبق عليها مباشرة (زي <code>Pr. 2.20</code> فاينل 4/6/2017) ← <strong>ارسمها مفرودة في وضع الصفر (<code>θ=0</code>)</strong> وطبّق عليها قاعدة اليد اليمنى!<br>3) ركّز جداً على <strong>مسائل السبورة (<code>Pr. 2.18</code> و<code>Pr. 2.19</code> SCARA وفخ <code>2d₂</code> و<code>Pr. 2.20</code>)</strong> + <strong>فخ <code>90°+θ₂</code> وتعديل آخر مفصل لـ Prismatic <code>L₃</code> (فاينل 9/6/2026 Q2)</strong> + مسائل الامتحانات والشيت!</div>
        </div>
      </div>`;

    if (ep.tab === "final") {
      visibleCards = finalAll.filter(matchSearch);
      bodyHtml =
        finalBannerHtml +
        `<div class="cheat-jump-bar no-print" style="margin-bottom:14px;">
          <a class="pill-btn" style="text-decoration:none;" href="#ep-fn-tr">↓ 1. Transforms &amp; T⁻¹ (${finalTrans.length})</a>
          <a class="pill-btn" style="text-decoration:none;" href="#ep-fn-dh">↓ 2. D-H Pack (${finalDh.length})</a>
          <a class="pill-btn" style="text-decoration:none;" href="#ep-fn-ch9">↓ 3. Ch. 9 Sensors (${finalCh9.length})</a>
          <a class="pill-btn" style="text-decoration:none;" href="#ep-fn-ik">↓ 4. Inverse Kinematics (${finalIk.length})</a>
          <a class="pill-btn" style="text-decoration:none;" href="#ep-fn-ch1">↓ 5. Ch. 1 Theory &amp; Workspace (${finalCh1.length})</a>
        </div>` +
        renderGroupSection(
          "ep-fn-tr",
          "🔢 Essay 1 & 3: Matrix Transformations (Trans/Rot → P_new & F_new), Inverse T⁻¹ & Camera Loop",
          "🔢 السؤال المقالي 1 و 3: مصفوفات التحويل والموضع الجديد ومعكوس المصفوفة T⁻¹ ومعادلة الكاميرا",
          "",
          finalTrans
        ) +
        dhBannerHtml +
        renderGroupSection(
          "ep-fn-dh",
          "📐 Essay 2: Denavit–Hartenberg (D-H) Representation — Drawing + Table",
          "📐 السؤال المقالي 2: تمثيل دينافيت-هارتنبرج D-H (مسائل السبورة + سلايد 15 + الامتحانات + الشيت)",
          "",
          finalDh
        ) +
        renderGroupSection(
          "ep-fn-ch9",
          "📡 Essay 5: Chapter 9 Sensors — Exact 10 Required Points & Strain Gauge / 3-Wire Drawings!",
          "📡 السؤال المقالي 5: حساسات شابتر 9 (الـ 10 نقط المطلوبة فقط + رسمتي Dummy Gauge و 3-Wire زي الكويز!)",
          "",
          finalCh9
        ) +
        renderGroupSection(
          "ep-fn-ik",
          "🔄 Inverse Kinematics (Cartesian · Cylindrical · Spherical · RPY · Euler)",
          "🔄 الكينماتيكا العكسية (الأسطواني والكروي وإعادة المحاور والامتحانات السابقة)",
          "",
          finalIk
        ) +
        renderGroupSection(
          "ep-fn-ch1",
          "📚 Essay 4: Chapter 1 Theory, 7 Components, Programming Modes & Workspace",
          "📚 السؤال المقالي 4: نظري شابتر 1 والمكونات الـ 7 وأوضاع البرمجة وفضاء العمل",
          "",
          finalCh1
        );
    } else if (ep.tab === "exams") {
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
          "🔥 Part A: Dr. Tarek Lecture 7 (+ D-H Solving Session) Whiteboard Problems & Rules",
          "🔥 أولاً: مسائل السبورة وقواعد د. طارق في المحاضرة 7 (+ محاضرة حل D-H قبل الميد!)",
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
      // ALL COMBINED (Zero duplicates across Past Exams, D-H, Final Focus Ch. 9/IK, and Book Sheets!)
      const extraFinalOnly = finalAll.filter(
        (q) => !isPastExamItem(q) && !isDhItem(q) && !isBookSheetItem(q)
      );
      visibleCards = allUnique.filter(matchSearch);
      bodyHtml =
        `<div class="pack-mega-divider" id="pack-sec-exams">
          <h2>📝 Section 1: All On-Syllabus Past Exams (2022–2026) — ${pastExams.length} Questions</h2>
          <div class="ar-block">القسم الأول: كل الامتحانات السابقة المقررة عليك (2022–2026 + كويز الحساسات الفعلي — بدون Trajectory الملغي)</div>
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
          <h2>📐 Section 2: Complete D-H Exam Pack (Lecture 7 + Solving Session + Textbook D-H) — ${dhWhiteboard.length + dhTextbook.length} Cards (+ ${dhPastExams.length} Exam D-H Above = ${dhAll.length} Total!)</h2>
          <div class="ar-block">القسم الثاني: تجميعة مسائل الـ D-H بالكامل (مسائل السبورة م7 + محاضرة الحل + مسائل الشيت 2.29–2.40 — بجانب ${dhPastExams.length} مسائل D-H في الامتحانات أعلاه)</div>
        </div>` +
        dhBannerHtml +
        renderGroupSection(
          "ep-dh-lec",
          "🔥 Dr. Tarek Lecture 7 (+ Solving Session) Whiteboard D-H Problems & Rules",
          "🔥 مسائل السبورة وقواعد د. طارق في المحاضرة 7 (+ محاضرة الحل قبل الميد!)",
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
        renderGroupSection(
          "ep-p2-extra",
          "🎯 Extra Final Focus: Ch. 9 Required Sensors & Recording IK Traps",
          "🎯 إضافات الفاينال: حساسات شابتر 9 المطلوبة وفخاخ الـ IK من الريكوردات",
          "",
          extraFinalOnly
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
            <button class="btn btn-primary btn-sm" id="ep-print-btn" type="button">📥 Save PDF · حفظ PDF</button>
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
            ["final", `🎯 Final Exam Blueprint (${finalAll.length}) · خريطة الفاينال`],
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

    document.getElementById("ep-print-btn")?.addEventListener("click", () => {
      triggerPagePdf(`Robotics-ACE322-Exam-DH-Pack-${ep.tab}`);
    });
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
    document.querySelectorAll("[data-ep-jump-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => navigate("lesson:" + btn.dataset.epJumpLesson));
    });
    document.querySelectorAll("[data-ep-jump-route]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.epJumpRoute));
    });
    document.querySelectorAll("[data-ep-jump-final-mcq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.qbank.tab = "mcq";
        state.qbank.mcq.category = "final";
        state.qbank.mcq.unit = "all";
        state.qbank.mcq.level = "all";
        state.qbank.mcq.mockIds = null;
        navigate("exams");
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
          <div class="en-block" style="color:var(--text-muted);">Covers ALL 7 Lectures (+ D-H Solving Session), Doctor's Recording Traps, Sensors (Ch. 9), Sections &amp; Labs (1–9), Past Exams (2022–2026), and all 43 Textbook Sheet Problems — with both <strong>Solved Written/Exam Problems (${coreQb.length})</strong> and an <strong>Interactive MCQ &amp; T/F Bank (${coreMcqs.length})</strong>.</div>
          <div class="ar-block">يغطي المنهج بالكامل: المحاضرات الـ 7 (+ ريكورد حل الـ D-H) + فخاخ وتنبيهات الريكوردات + الحساسات (شابتر 9) + السكاشن والمعامل (1–9) + كل الامتحانات السابقة (2022–2026) + مسائل الكتاب الـ 43 — مقسم بين <strong>مسائل محلولة (${coreQb.length})</strong> و<strong>بنك اختياري وصح/غلط تفاعلي (${coreMcqs.length})</strong>.</div>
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
          if (m.category === "final") {
            if (!isFinalFocusMcq(item)) return false;
          } else if (m.category !== "all" && item.category !== m.category) {
            return false;
          }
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
              <strong>${m.mockEndAt ? "⏱️ Timed Exam Mode Active (15 Min · 20 Questions) · وضع الامتحان الموقوت" : "🎲 Mock Exam Mode Active (20 Random Questions) · وضع الامتحان التجريبي العشوائي"}</strong>
              <div style="font-size:0.83rem;color:var(--text-muted);display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:4px;">
                <span>Mock Score: <strong id="mock-live-score">${filteredMcqs.filter((q) => ans[q.id] === q.correct).length} / ${filteredMcqs.length}</strong> (<span id="mock-live-ans">${filteredMcqs.filter((q) => ans[q.id] !== undefined).length}</span> answered)</span>
                ${m.mockEndAt ? `<span class="timer-pill" id="mock-timer-pill">⏱️ --:--</span>` : ""}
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
            <button id="mcq-save-pdf" class="btn btn-sm" style="background:var(--purple);color:#fff;font-weight:700;" type="button">📥 Save PDF (${filteredMcqs.length}) · حفظ PDF</button>
            <button id="mcq-open-mistakes" class="btn btn-sm" style="background:linear-gradient(135deg,#b91c1c,#dc2626);color:#fff;font-weight:700;" type="button">🎯 My Mistakes (<span id="mcq-mistakes-btn-count">${getActiveMistakeItems().length}</span>) · أخطائي</button>
            <button id="mcq-start-mock" class="btn btn-primary btn-sm" type="button">🎲 Mock Exam (20 Random) · امتحان تجريبي</button>
            <button id="mcq-start-timed-mock" class="btn btn-sm" style="background:linear-gradient(135deg,#0d9488,#0284c7);color:#fff;font-weight:700;" type="button">⏱️ Timed Exam (15m · 20Q)</button>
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
                    ["final", `🎯 Final Focus: Lectures + Ch.9 (${coreMcqs.filter(isFinalFocusMcq).length})`],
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

      const startMock = (hardOnly = false, timedMins = 0) => {
        const pool = (hardOnly ? coreMcqs.filter((x) => x.level === "hard" || x.level === "trap") : coreMcqs).slice();
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        state.qbank.mcq.mockIds = pool.slice(0, Math.min(20, pool.length)).map((x) => x.id);
        state.qbank.mcq.mockEndAt = timedMins > 0 ? Date.now() + timedMins * 60000 : null;
        renderExams();
      };

      // Live countdown tick if Timed Exam is active
      if (window.__mockTimerInterval) {
        clearInterval(window.__mockTimerInterval);
        window.__mockTimerInterval = null;
      }
      if (Array.isArray(m.mockIds) && m.mockEndAt) {
        const tickMockTimer = () => {
          const pill = document.getElementById("mock-timer-pill");
          if (!pill || state.route !== "exams" || !state.qbank.mcq.mockEndAt) {
            clearInterval(window.__mockTimerInterval);
            window.__mockTimerInterval = null;
            return;
          }
          const rem = Math.max(0, state.qbank.mcq.mockEndAt - Date.now());
          const mm = String(Math.floor(rem / 60000)).padStart(2, "0");
          const ss = String(Math.floor((rem % 60000) / 1000)).padStart(2, "0");
          pill.textContent = rem > 0 ? `⏱️ ${mm}:${ss}` : "⏰ Time's Up! · انتهى الوقت";
          if (rem === 0) {
            clearInterval(window.__mockTimerInterval);
            window.__mockTimerInterval = null;
          }
        };
        tickMockTimer();
        window.__mockTimerInterval = setInterval(tickMockTimer, 1000);
      }

      document.getElementById("mcq-save-pdf")?.addEventListener("click", () => {
        if (!filteredMcqs.length) return;
        const ansMap = state.mcqBankAnswers || {};
        const entries = filteredMcqs.map((item) => ({
          item,
          meta: ansMap[item.id] !== undefined && ansMap[item.id] !== item.correct ? { lastWrongChoice: ansMap[item.id] } : {}
        }));
        printCleanMcqPdf(
          entries,
          "📝 Robotics Interactive MCQs Review Sheet",
          "بنك أسئلة الروبوتات الاختياري بالإجابات والشرح",
          Array.isArray(m.mockIds) ? "20-Q Mock Exam" : `Category: ${m.category} / Level: ${m.level || "all"}`,
          `Robotics-ACE322-MCQs-${entries.length}Q`
        );
      });
      document.getElementById("mcq-open-mistakes")?.addEventListener("click", () => navigate("mistakes"));
      document.getElementById("mcq-start-mock")?.addEventListener("click", () => startMock(false, 0));
      document.getElementById("mcq-start-timed-mock")?.addEventListener("click", () => startMock(false, 15));
      document.getElementById("mcq-start-hard-mock")?.addEventListener("click", () => startMock(true, 0));
      document.getElementById("mcq-reshuffle-mock")?.addEventListener("click", () => startMock(false, m.mockEndAt ? 15 : 0));
      document.getElementById("mcq-exit-mock")?.addEventListener("click", () => {
        state.qbank.mcq.mockIds = null;
        state.qbank.mcq.mockEndAt = null;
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
          if (!ok) {
            recordMistake(id, oIdx);
            const mbc = document.getElementById("mcq-mistakes-btn-count");
            if (mbc) mbc.textContent = String(getActiveMistakeItems().length);
          }
          fb.className = `quiz-feedback show ${ok ? "ok" : "bad"}`;
          fb.innerHTML = `
            <strong>${ok ? "✅ Correct! · إجابة صحيحة" : "❌ Incorrect · إجابة خاطئة — 🎯 Saved to My Mistakes Bank (تم حفظه في أخطائي)"}</strong>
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
          if (Array.isArray(m.mockIds)) {
            const mSc = document.getElementById("mock-live-score");
            const mAn = document.getElementById("mock-live-ans");
            if (mSc) mSc.textContent = `${filteredMcqs.filter((q) => curAns[q.id] === q.correct).length} / ${filteredMcqs.length}`;
            if (mAn) mAn.textContent = String(filteredMcqs.filter((q) => curAns[q.id] !== undefined).length);
          }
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
      final: coreQb.filter(isFinalFocusItem).length,
      "past-exams": coreQb.filter(isPastExamItem).length,
      dh: coreQb.filter(isDhItem).length,
      recording: coreQb.filter((q) => /Recording/i.test(q.examGroup || "")).length,
      sensors: coreQb.filter((q) => /Sensors/i.test(q.lecture || "")).length,
      labs: coreQb.filter((q) => /Labs|Sections/i.test(q.lecture || "")).length,
      sheets: coreQb.filter((q) => /^Sheet/i.test(q.source || "")).length
    };

    const sq = qb.search.trim().toLowerCase();
    const filtered = activeQbPool.filter((item) => {
      if (qb.preset === "final" && !isFinalFocusItem(item)) return false;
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
            ["final", `🎯 Final Blueprint (${presetCounts.final}) · خريطة الفاينال`],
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
          <button id="qb-save-pdf" class="btn btn-primary btn-sm" type="button">📥 Save PDF (${filtered.length}) · حفظ PDF</button>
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
    document.getElementById("qb-save-pdf")?.addEventListener("click", () => {
      triggerPagePdf(`Robotics-ACE322-Written-QBank-${filtered.length}Q`);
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
          <button class="btn btn-primary no-print" id="print-cheat-btn" type="button">📥 Save PDF · حفظ PDF</button>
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

    document.getElementById("print-cheat-btn")?.addEventListener("click", () => {
      triggerPagePdf("Robotics-ACE322-Quick-Cheatsheet");
    });
  }

  // ==================== VIEW 5: 4 ON-SYLLABUS ACE 322 LIVE CALCULATORS ====================
  function renderTools() {
    document.getElementById("topbar-title").textContent = "🧮 4 ACE 322 Exam Calculators · حاسبات المنهج";
    const main = document.getElementById("main-content");

    main.innerHTML = `
      <header class="lesson-header" style="border-top:4px solid var(--teal);">
        <span class="badge badge-teal">🧮 100% On-Syllabus ACE 322 Offline Tools · تعمل بدون إنترنت</span>
        <h1 class="en-block">4 Interactive ACE 322 Exam Calculators</h1>
        <div class="lesson-ar-title ar-block">4 حاسبات تفاعلية لمنهجك الفعلي بالظبط (المصفوفة 4×4 والمعكوس T⁻¹ · الكينماتيكا العكسية · الإنكودر و Gray Code · العملي)</div>
      </header>

      <div class="cheat-jump-bar no-print">
        <a class="pill-btn" style="text-decoration:none;" href="#tool-mat">🧮 1. 4×4 Matrix &amp; Inverse T⁻¹</a>
        <a class="pill-btn" style="text-decoration:none;" href="#tool-ik">🔄 2. Cylindrical &amp; Spherical IK</a>
        <a class="pill-btn" style="text-decoration:none;" href="#tool-enc">⚙️ 3. Encoder &amp; Gray↔Binary XOR</a>
        <a class="pill-btn" style="text-decoration:none;" href="#tool-lab">🔧 4. RPi Lab (ADC · Servo · Stepper)</a>
      </div>

      <!-- TOOL 1: 4x4 MATRIX & INVERSE T^-1 VERIFIER -->
      <section class="content-section" id="tool-mat">
        <div class="content-section-head">
          <h2 class="en-block">🧮 Tool 1: 4×4 Elementary Matrix &amp; Inverse Matrix T⁻¹ Verifier (Guaranteed Essay!)</h2>
          <div class="ar-block">🧮 أداة 1: بناء مصفوفات الدوران والإزاحة 4×4 + حساب المعكوس T⁻¹ بالخطوات (سؤال مضمون في الفاينال!)</div>
        </div>
        <div class="calc-presets">
          <button class="pill-btn" type="button" data-mat-preset="0.7071,0,-0.7071,0,1,0,0.7071,0,0.7071,5,6,2">Final 2025/2024 Q3-b (Rot Y 45°)</button>
          <button class="pill-btn" type="button" data-mat-preset="1,0,0,0,0.7071,-0.7071,0,0.7071,0.7071,6,5,2">Final Jun 2025 Q3-b (Rot X −45°)</button>
          <button class="pill-btn" type="button" data-mat-preset="0.5,0.866,0,0,0,1,0.866,-0.5,0,3,2,5">Book Ex. 2.12 (Kinematics.pdf p.7)</button>
          <button class="pill-btn" type="button" data-mat-preset="0.9,0,-0.3,0,1,0,0.3,0,0.9,5,6,2">Final 2022 Q3-c (0.9 / 0.3)</button>
          <button class="pill-btn" type="button" data-mat-preset="0,1,0,-1,0,0,0,0,1,3,2,1">Rot(Z, 90°) + p=(3,2,1)</button>
        </div>
        <div class="calc-grid">
          <div class="calc-field"><label for="tm-axis">Quick Rot Axis</label>
            <select id="tm-axis" class="calc-input">
              <option value="X">Rot(X / n)</option>
              <option value="Y" selected>Rot(Y / o) — ⚠️ Flipped ±sin!</option>
              <option value="Z">Rot(Z / a)</option>
            </select>
          </div>
          <div class="calc-field"><label for="tm-ang">Angle θ (°)</label><input id="tm-ang" class="calc-input" type="number" step="any" value="90" /></div>
          <div class="calc-field"><label for="tm-px">p_x</label><input id="tm-px" class="calc-input" type="number" step="any" value="5" /></div>
          <div class="calc-field"><label for="tm-py">p_y</label><input id="tm-py" class="calc-input" type="number" step="any" value="6" /></div>
          <div class="calc-field"><label for="tm-pz">p_z</label><input id="tm-pz" class="calc-input" type="number" step="any" value="2" /></div>
        </div>
        <div style="margin-bottom:10px;">
          <button id="tm-load-rot" class="btn btn-outline btn-sm" type="button">⬇ Build 4×4 Matrix from Axis, θ &amp; p into T⁻¹ Below</button>
        </div>
        <div class="calc-grid" style="grid-template-columns:repeat(3,1fr);">
          <div class="calc-field"><label>n = [n_x, n_y, n_z]</label><input id="tm-n" class="calc-input" type="text" value="0.7071, 0, -0.7071" /></div>
          <div class="calc-field"><label>o = [o_x, o_y, o_z]</label><input id="tm-o" class="calc-input" type="text" value="0, 1, 0" /></div>
          <div class="calc-field"><label>a = [a_x, a_y, a_z]</label><input id="tm-a" class="calc-input" type="text" value="0.7071, 0, 0.7071" /></div>
        </div>
        <div id="tm-out" class="calc-result"></div>
      </section>

      <!-- TOOL 2: INVERSE KINEMATICS SOLVER -->
      <section class="content-section" id="tool-ik">
        <div class="content-section-head">
          <h2 class="en-block">🔄 Tool 2: Cylindrical &amp; Spherical Inverse Kinematics Solver</h2>
          <div class="ar-block">🔄 أداة 2: حاسبة الكينماتيكا العكسية (الأسطواني بالربع الصحيح + حلّي الروبوت الكروي ±β)</div>
        </div>
        <div class="calc-presets">
          <button class="pill-btn" type="button" data-ik-preset="1,-2,3">Jan 2026: (1, −2, 3)</button>
          <button class="pill-btn" type="button" data-ik-preset="1,2,-3">Final 2026 AI312: (1, 2, −3)</button>
          <button class="pill-btn" type="button" data-ik-preset="1,-1,2">Final 2025: (1, −1, 2)</button>
          <button class="pill-btn" type="button" data-ik-preset="-1,2,3">Mid Nov 2024: (−1, 2, 3)</button>
          <button class="pill-btn" type="button" data-ik-preset="3,4,7">Book Ex. 2.15–16: (3, 4, 7)</button>
        </div>
        <div class="calc-grid">
          <div class="calc-field"><label for="tik-x">p_x</label><input id="tik-x" class="calc-input" type="number" step="any" value="1" /></div>
          <div class="calc-field"><label for="tik-y">p_y</label><input id="tik-y" class="calc-input" type="number" step="any" value="-2" /></div>
          <div class="calc-field"><label for="tik-z">p_z</label><input id="tik-z" class="calc-input" type="number" step="any" value="3" /></div>
        </div>
        <div id="tik-out" class="calc-result"></div>
      </section>

      <!-- TOOL 3: ENCODER & GRAY-TO-BINARY XOR -->
      <section class="content-section" id="tool-enc">
        <div class="content-section-head">
          <h2 class="en-block">⚙️ Tool 3: Optical Encoder Resolution &amp; Gray ↔ Binary XOR Solver (Ch. 9 Required!)</h2>
          <div class="ar-block">⚙️ أداة 3: حاسبة دقة الـ Absolute و Incremental Encoder وتحويل Gray Code بالـ XOR خطوة بخطوة</div>
        </div>
        <div class="calc-grid">
          <div class="calc-field"><label for="te-gray">Gray Code (bits)</label><input id="te-gray" class="calc-input" type="text" value="1011" placeholder="e.g. 1011" /></div>
          <div class="calc-field"><label for="te-tracks">Absolute Tracks (N)</label><input id="te-tracks" class="calc-input" type="number" min="1" max="20" value="6" /></div>
          <div class="calc-field"><label for="te-ppr">Incremental PPR (1X)</label><input id="te-ppr" class="calc-input" type="number" min="1" value="500" /></div>
        </div>
        <div id="te-out" class="calc-result"></div>
      </section>

      <!-- TOOL 4: PRACTICAL LAB CALCULATOR -->
      <section class="content-section" id="tool-lab">
        <div class="content-section-head">
          <h2 class="en-block">🔧 Tool 4: Practical RPi Lab Calculator (MCP3208 Bipolar ADC · Servo · Stepper)</h2>
          <div class="ar-block">🔧 أداة 4: حاسبة المعامل (MCP3208 SPI والمدى الثنائي القطب + زاوية السيرفو + خطوات وزمن الـ Stepper)</div>
        </div>
        <div class="calc-grid">
          <div class="calc-field"><label for="tl-ch">MCP3208 CH (0–7)</label><input id="tl-ch" class="calc-input" type="number" min="0" max="7" value="5" /></div>
          <div class="calc-field"><label for="tl-val">ADC Value (0–4095)</label><input id="tl-val" class="calc-input" type="number" min="0" max="4095" value="2048" /></div>
          <div class="calc-field"><label for="tl-vmin">V_min (V)</label><input id="tl-vmin" class="calc-input" type="number" step="any" value="0" /></div>
          <div class="calc-field"><label for="tl-vmax">V_max (V)</label><input id="tl-vmax" class="calc-input" type="number" step="any" value="3.3" /></div>
        </div>
        <div class="calc-grid">
          <div class="calc-field"><label for="tl-ang">Servo Angle (0–180°)</label><input id="tl-ang" class="calc-input" type="number" min="0" max="180" step="any" value="90" /></div>
          <div class="calc-field"><label for="tl-sa">Stepper Angle (°/step)</label><input id="tl-sa" class="calc-input" type="number" step="any" min="0.1" value="1.8" /></div>
          <div class="calc-field"><label for="tl-st">Stepper Steps</label><input id="tl-st" class="calc-input" type="number" min="1" value="200" /></div>
          <div class="calc-field"><label for="tl-del">Step Delay (s)</label><input id="tl-del" class="calc-input" type="number" step="any" min="0.001" value="0.04" /></div>
        </div>
        <div id="tl-out" class="calc-result"></div>
      </section>
    `;

    const fmt = (n, d = 4) => {
      if (!Number.isFinite(n)) return "—";
      const r = Number(n.toFixed(d));
      return Object.is(r, -0) ? "0" : String(r);
    };

    // ---- 1. 4x4 Matrix & Inverse T^-1 Verifier ----
    const parseVec = (str, def) => {
      const parts = String(str || "").split(/[\s,;]+/).map(Number).filter((x) => Number.isFinite(x));
      return parts.length >= 3 ? parts.slice(0, 3) : def;
    };
    function calcMat() {
      const n = parseVec(document.getElementById("tm-n").value, [1, 0, 0]);
      const o = parseVec(document.getElementById("tm-o").value, [0, 1, 0]);
      const a = parseVec(document.getElementById("tm-a").value, [0, 0, 1]);
      const p = [
        parseFloat(document.getElementById("tm-px").value) || 0,
        parseFloat(document.getElementById("tm-py").value) || 0,
        parseFloat(document.getElementById("tm-pz").value) || 0
      ];
      const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
      const pn = -dot(p, n);
      const po = -dot(p, o);
      const pa = -dot(p, a);

      document.getElementById("tm-out").innerHTML = `
        <div class="calc-kpi-row">
          <div class="calc-kpi"><small>−p · n</small><span>${fmt(pn, 4)}</span></div>
          <div class="calc-kpi"><small>−p · o</small><span>${fmt(po, 4)}</span></div>
          <div class="calc-kpi"><small>−p · a</small><span>${fmt(pa, 4)}</span></div>
        </div>
        <div style="display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;">
          <div>
            <strong>Input Matrix T:</strong>
            <table class="mat" style="margin-top:6px;"><tbody>
              <tr><td>${fmt(n[0])}</td><td>${fmt(o[0])}</td><td>${fmt(a[0])}</td><td>${fmt(p[0])}</td></tr>
              <tr><td>${fmt(n[1])}</td><td>${fmt(o[1])}</td><td>${fmt(a[1])}</td><td>${fmt(p[1])}</td></tr>
              <tr><td>${fmt(n[2])}</td><td>${fmt(o[2])}</td><td>${fmt(a[2])}</td><td>${fmt(p[2])}</td></tr>
              <tr><td>0</td><td>0</td><td>0</td><td>1</td></tr>
            </tbody></table>
          </div>
          <div>
            <strong>Exact Inverse Matrix T⁻¹ = [Rᵀ | −Rᵀp]:</strong>
            <table class="mat" style="margin-top:6px;"><tbody>
              <tr><td>${fmt(n[0])}</td><td>${fmt(n[1])}</td><td>${fmt(n[2])}</td><td><strong>${fmt(pn)}</strong></td></tr>
              <tr><td>${fmt(o[0])}</td><td>${fmt(o[1])}</td><td>${fmt(o[2])}</td><td><strong>${fmt(po)}</strong></td></tr>
              <tr><td>${fmt(a[0])}</td><td>${fmt(a[1])}</td><td>${fmt(a[2])}</td><td><strong>${fmt(pa)}</strong></td></tr>
              <tr><td>0</td><td>0</td><td>0</td><td>1</td></tr>
            </tbody></table>
          </div>
        </div>
        <div style="margin-top:10px;font-size:0.84rem;color:var(--text-muted);">
          • <code>−p·n = −[(${fmt(p[0])})(${fmt(n[0])}) + (${fmt(p[1])})(${fmt(n[1])}) + (${fmt(p[2])})(${fmt(n[2])})] = <strong>${fmt(pn)}</strong></code><br>
          • <code>−p·o = −[(${fmt(p[0])})(${fmt(o[0])}) + (${fmt(p[1])})(${fmt(o[1])}) + (${fmt(p[2])})(${fmt(o[2])})] = <strong>${fmt(po)}</strong></code><br>
          • <code>−p·a = −[(${fmt(p[0])})(${fmt(a[0])}) + (${fmt(p[1])})(${fmt(a[1])}) + (${fmt(p[2])})(${fmt(a[2])})] = <strong>${fmt(pa)}</strong></code>
        </div>`;
    }

    // ---- 2. Inverse Kinematics Solver ----
    function calcIk() {
      const x = parseFloat(document.getElementById("tik-x").value) || 0;
      const y = parseFloat(document.getElementById("tik-y").value) || 0;
      const z = parseFloat(document.getElementById("tik-z").value) || 0;
      const rCyl = Math.hypot(x, y);
      const alpha = (Math.atan2(y, x) * 180) / Math.PI;
      const alphaRej = alpha > 0 ? alpha - 180 : alpha + 180;
      const quad = x >= 0 && y >= 0 ? "Q1 (+,+)" : x < 0 && y >= 0 ? "Q2 (−,+)" : x < 0 && y < 0 ? "Q3 (−,−)" : "Q4 (+,−)";

      const rSph = Math.hypot(x, y, z);
      const g1 = alpha;
      const g2 = alphaRej;
      const b1 = rSph > 0 ? (Math.atan2(rCyl, z) * 180) / Math.PI : 0;
      const b2 = -b1;
      const betaQuad = z >= 0 ? "Q1 / Q4 (Cβ ≥ 0)" : "Q2 / Q3 (Cβ < 0 — watch out!)";

      document.getElementById("tik-out").innerHTML = `
        <div class="calc-kpi-row">
          <div class="calc-kpi"><small>Cylindrical r = √(x²+y²)</small><span>${fmt(rCyl, 3)}</span></div>
          <div class="calc-kpi"><small>Cylindrical α (${quad})</small><span>${fmt(alpha, 2)}°</span></div>
          <div class="calc-kpi"><small>Cylindrical ℓ = p_z</small><span>${fmt(z, 3)}</span></div>
          <div class="calc-kpi"><small>Spherical r = √(x²+y²+z²)</small><span>${fmt(rSph, 3)}</span></div>
        </div>
        <div>
          <strong>1) Cylindrical Robot (r &gt; 0 always):</strong> <code>(r, α, ℓ) = (${fmt(rCyl, 3)}, ${fmt(alpha, 2)}°, ${fmt(z, 3)})</code>
          &nbsp;<span style="color:var(--danger);font-size:0.84rem;">(Reject α = ${fmt(alphaRej, 2)}°!)</span><br>
          <strong>2) Spherical Robot — TWO Valid Position Branches (${betaQuad}):</strong><br>
          &nbsp;&nbsp;• <strong>Branch 1:</strong> <code>(r, β₁, γ₁) = (${fmt(rSph, 3)}, +${fmt(b1, 2)}°, ${fmt(g1, 2)}°)</code><br>
          &nbsp;&nbsp;• <strong>Branch 2:</strong> <code>(r, β₂, γ₂) = (${fmt(rSph, 3)}, ${fmt(b2, 2)}°, ${fmt(g2, 2)}°)</code>
        </div>`;
    }

    // ---- 3. Encoder & Gray XOR ----
    function calcEnc() {
      const gStr = (document.getElementById("te-gray").value || "").replace(/[^01]/g, "") || "0";
      const nBits = Math.max(1, Math.min(20, parseInt(document.getElementById("te-tracks").value, 10) || 6));
      const ppr = Math.max(1, parseInt(document.getElementById("te-ppr").value, 10) || 500);
      let bin = gStr[0];
      const steps = [`B_${gStr.length - 1} = G_${gStr.length - 1} = ${bin}`];
      for (let i = 1; i < gStr.length; i++) {
        const b = Number(bin[i - 1]) ^ Number(gStr[i]);
        bin += String(b);
        steps.push(`B_${gStr.length - 1 - i} = ${bin[i - 1]}⊕${gStr[i]} = ${b}`);
      }
      const dec = parseInt(bin, 2);
      const secDeg = 360 / Math.pow(2, gStr.length);
      const absPos = Math.pow(2, nBits);
      const absDeg = 360 / absPos;
      document.getElementById("te-out").innerHTML = `
        <div class="calc-kpi-row">
          <div class="calc-kpi"><small>Gray ${gStr} → Binary</small><span>${bin}₂ (${dec}₁₀)</span></div>
          <div class="calc-kpi"><small>${nBits}-Track Absolute</small><span>${absPos} pos (${fmt(absDeg, 4)}°)</span></div>
          <div class="calc-kpi"><small>${ppr} PPR (1X)</small><span>${fmt(360 / ppr, 4)}°/pulse</span></div>
          <div class="calc-kpi"><small>${ppr} PPR (4X Quad)</small><span>${4 * ppr} cnt (${fmt(360 / (4 * ppr), 4)}°)</span></div>
        </div>
        <div>
          • <strong>XOR Chain:</strong> <code>${steps.join(" → ")}</code><br>
          • <strong>Sector Angle (${gStr.length}-bit):</strong> <code>${fmt(dec * secDeg, 2)}° – ${fmt((dec + 1) * secDeg, 2)}°</code> (step = <code>${fmt(secDeg, 3)}°</code>)
        </div>`;
    }

    // ---- 4. Practical Lab Calculator ----
    function calcLab() {
      const ch = Math.max(0, Math.min(7, parseInt(document.getElementById("tl-ch").value, 10) || 0));
      const val = Math.max(0, Math.min(4095, parseInt(document.getElementById("tl-val").value, 10) || 0));
      const vmin = parseFloat(document.getElementById("tl-vmin").value) || 0;
      const vmax = parseFloat(document.getElementById("tl-vmax").value) || 3.3;
      const b0 = 6 + ((ch & 4) >> 2);
      const b1 = (ch & 3) << 6;
      const vOut = ((vmax - vmin) / 4095) * val + vmin;
      const pwmDuty = (val / 4095) * 100;

      const ang = Math.max(0, Math.min(180, parseFloat(document.getElementById("tl-ang").value) || 0));
      const pulseMs = 1 + ang / 180;
      const servoDuty = 5 + ang / 36;

      const sa = Math.max(0.05, parseFloat(document.getElementById("tl-sa").value) || 1.8);
      const st = Math.max(1, parseInt(document.getElementById("tl-st").value, 10) || 200);
      const del = Math.max(0.0001, parseFloat(document.getElementById("tl-del").value) || 0.04);
      const spr = 360 / sa;
      const totAng = st * sa;
      const totTime = st * del;

      document.getElementById("tl-out").innerHTML = `
        <div class="calc-kpi-row">
          <div class="calc-kpi"><small>MCP3208 SPI Bytes (CH${ch})</small><span>[${b0}, ${b1}, 0]</span></div>
          <div class="calc-kpi"><small>ADC Voltage (${vmin}..${vmax}V)</small><span>${fmt(vOut, 3)} V</span></div>
          <div class="calc-kpi"><small>Servo ${ang}° (50 Hz)</small><span>${fmt(pulseMs, 3)} ms (${fmt(servoDuty, 2)}%)</span></div>
          <div class="calc-kpi"><small>Stepper (${fmt(spr, 1)} steps/rev)</small><span>${fmt(totAng, 1)}° in ${fmt(totTime, 2)}s</span></div>
        </div>
        <div>
          • <strong>Lab 6 PWM from ADC:</strong> <code>duty = (${val}/4095)×100 = <strong>${fmt(pwmDuty, 2)}%</strong></code> (Avg V on 3.3V Pi = <code>${fmt((pwmDuty / 100) * 3.3, 3)} V</code>)<br>
          • <strong>Lab 9 Stepper Timing Alert:</strong> Correct time = <code>${fmt(totTime, 2)} s</code> — if <code>time.sleep(${del})</code> is left inside the 4-pin loop (slide bug!), it takes <strong style="color:var(--danger);">${fmt(totTime * 4, 2)} s (4× slower!)</strong>.
        </div>`;
    }

    // Bind events
    ["tm-n", "tm-o", "tm-a", "tm-px", "tm-py", "tm-pz"].forEach((id) => document.getElementById(id)?.addEventListener("input", calcMat));
    document.getElementById("tm-load-rot")?.addEventListener("click", () => {
      const axis = document.getElementById("tm-axis").value;
      const rad = ((parseFloat(document.getElementById("tm-ang").value) || 0) * Math.PI) / 180;
      const c = Number(Math.cos(rad).toFixed(4));
      const s = Number(Math.sin(rad).toFixed(4));
      if (axis === "X") {
        document.getElementById("tm-n").value = `1, 0, 0`;
        document.getElementById("tm-o").value = `0, ${c}, ${s}`;
        document.getElementById("tm-a").value = `0, ${-s}, ${c}`;
      } else if (axis === "Y") {
        document.getElementById("tm-n").value = `${c}, 0, ${-s}`;
        document.getElementById("tm-o").value = `0, 1, 0`;
        document.getElementById("tm-a").value = `${s}, 0, ${c}`;
      } else {
        document.getElementById("tm-n").value = `${c}, ${s}, 0`;
        document.getElementById("tm-o").value = `${-s}, ${c}, 0`;
        document.getElementById("tm-a").value = `0, 0, 1`;
      }
      calcMat();
    });
    document.querySelectorAll("[data-mat-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = btn.dataset.matPreset.split(",");
        document.getElementById("tm-n").value = `${v[0]}, ${v[1]}, ${v[2]}`;
        document.getElementById("tm-o").value = `${v[3]}, ${v[4]}, ${v[5]}`;
        document.getElementById("tm-a").value = `${v[6]}, ${v[7]}, ${v[8]}`;
        document.getElementById("tm-px").value = v[9];
        document.getElementById("tm-py").value = v[10];
        document.getElementById("tm-pz").value = v[11];
        calcMat();
      });
    });

    ["tik-x", "tik-y", "tik-z"].forEach((id) => document.getElementById(id)?.addEventListener("input", calcIk));
    document.querySelectorAll("[data-ik-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [x, y, z] = btn.dataset.ikPreset.split(",");
        document.getElementById("tik-x").value = x;
        document.getElementById("tik-y").value = y;
        document.getElementById("tik-z").value = z;
        calcIk();
      });
    });

    ["te-gray", "te-tracks", "te-ppr"].forEach((id) => document.getElementById(id)?.addEventListener("input", calcEnc));
    ["tl-ch", "tl-val", "tl-vmin", "tl-vmax", "tl-ang", "tl-sa", "tl-st", "tl-del"].forEach((id) =>
      document.getElementById(id)?.addEventListener("input", calcLab)
    );

    calcMat();
    calcIk();
    calcEnc();
    calcLab();
  }

  // ==================== VIEW 5: MY MISTAKES BANK (Wrong Questions Branch) ====================
  function renderMistakes() {
    document.getElementById("topbar-title").textContent = "🎯 My Mistakes Bank · أخطائي للمراجعة";
    const main = document.getElementById("main-content");
    const mv = state.mistakesView || (state.mistakesView = { search: "", category: "all", level: "all", retryAnswers: {} });
    const retryMap = mv.retryAnswers || (mv.retryAnswers = {});

    const allMistakes = getActiveMistakeItems();
    const isLectureMistake = (m) => /^lq-lec/.test(m.item.id);
    const isLabMistake = (m) => /^lq-sec/.test(m.item.id) || m.item.category === "labs";
    const isExamMistake = (m) => !/^lq-/.test(m.item.id);
    const isHardOrTrap = (m) => m.item.level === "hard" || m.item.level === "trap";

    const masteredNowIds = allMistakes.filter((m) => retryMap[m.item.id] === m.item.correct).map((m) => m.item.id);
    const hardTrapCount = allMistakes.filter(isHardOrTrap).length;

    const sq = (mv.search || "").trim().toLowerCase();
    const filtered = allMistakes.filter((entry) => {
      const it = entry.item;
      if (mv.category === "lectures" && !isLectureMistake(entry)) return false;
      if (mv.category === "labs" && !isLabMistake(entry)) return false;
      if (mv.category === "exams" && !isExamMistake(entry)) return false;
      if (mv.category === "hard" && !isHardOrTrap(entry)) return false;
      if (mv.level !== "all" && (it.level || "medium") !== mv.level) return false;
      if (!sq) return true;
      return [it.unit, it.tag, it.sourceLabel, it.q, it.qAr, ...(it.options || []), it.expEn, it.expAr]
        .join(" ")
        .toLowerCase()
        .includes(sq);
    });

    const letters = ["A", "B", "C", "D"];

    const cardsHtml = filtered
      .map((entry, idx) => {
        const q = entry.item;
        const meta = entry.meta || {};
        const picked = retryMap[q.id];
        const answered = picked !== undefined;
        const isCorrect = answered && picked === q.correct;
        const lessonMatch = /^lq-(lec\d+|sec\d+)-/.exec(q.id);
        const lessonId = lessonMatch ? lessonMatch[1] : null;

        return `
          <article class="quiz-card" data-mistake-card="${escapeHtml(q.id)}" style="${
            isCorrect
              ? "border-color:var(--success);box-shadow:0 0 0 1px rgba(16,185,129,0.25);"
              : "border-left:4px solid var(--danger);"
          }">
            <div class="q-card-badges" style="margin-bottom:10px;align-items:center;">
              <span class="badge badge-red">❌ Mistake #${idx + 1}</span>
              ${renderLevelBadge(q.level)}
              <span class="badge badge-warn">Missed ×${meta.wrongCount || 1}</span>
              <span class="badge badge-blue">${escapeHtml(q.unit || q.sourceLabel || "Question Bank")}</span>
              ${q.tag ? `<span class="badge badge-purple">${escapeHtml(q.tag)}</span>` : ""}
              <div style="margin-inline-start:auto;display:flex;gap:6px;flex-wrap:wrap;">
                ${
                  lessonId
                    ? `<button class="btn btn-outline btn-sm" data-m-lesson="${escapeHtml(lessonId)}" type="button" style="padding:3px 9px;font-size:0.75rem;">📖 Review Lesson</button>`
                    : ""
                }
                <button class="btn btn-outline btn-sm" data-m-remove="${escapeHtml(q.id)}" type="button" style="padding:3px 9px;font-size:0.75rem;" title="Remove from Mistakes Bank">✕ Remove</button>
              </div>
            </div>

            <div class="quiz-q-en en-block">${formatRich(q.q)}</div>
            ${q.qAr ? `<div class="quiz-q-ar ar-block">${formatRich(q.qAr)}</div>` : ""}

            <div class="quiz-options">
              ${(q.options || [])
                .map((opt, oIdx) => {
                  let cls = "quiz-option";
                  if (answered) {
                    if (oIdx === q.correct) cls += " correct";
                    else if (oIdx === picked) cls += " wrong";
                  }
                  return `
                    <button class="${cls}" type="button" data-m-qid="${escapeHtml(q.id)}" data-m-oidx="${oIdx}">
                      <span class="opt-letter">${letters[oIdx] || oIdx + 1}</span>
                      <span>${formatRich(opt)}</span>
                    </button>`;
                })
                .join("")}
            </div>

            <div class="quiz-feedback ${answered ? "show " + (isCorrect ? "ok" : "bad") : ""}">
              ${
                answered
                  ? `<strong>${
                      isCorrect
                        ? "✅ Mastered! Correct this time! · ممتاز! إجابة صحيحة المرة دي!"
                        : "❌ Still wrong — check the explanation & try again! · لسه غلط — راجع الشرح وجرّب تاني!"
                    }</strong>
                    <div class="bilingual-pair" style="margin-top:6px;">
                      <div class="en-block">${formatRich(q.expEn)}</div>
                      <div class="ar-block">${formatRich(q.expAr)}</div>
                    </div>
                    <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
                      ${
                        isCorrect
                          ? `<button class="btn btn-sm" style="background:var(--success);color:#fff;font-weight:700;" data-m-remove="${escapeHtml(q.id)}" type="button">✅ Remove from Mistakes · تمام، شيله من أخطائي</button>`
                          : `<button class="btn btn-outline btn-sm" data-m-retry="${escapeHtml(q.id)}" type="button">↺ Try Again · حاول تاني</button>`
                      }
                    </div>`
                  : ""
              }
            </div>
          </article>`;
      })
      .join("");

    main.innerHTML = `
      <header class="view-header">
        <div class="view-badges">
          <span class="badge badge-red">🎯 Personal Mistakes Branch · قسم أخطائي الشخصي</span>
          <span class="badge badge-green">💾 Saved Automatically on This Device · محفوظ تلقائياً على جهازك</span>
        </div>
        <h1 class="en-block">My Mistakes Bank — Review &amp; Master Every Missed Question</h1>
        <div class="ar-block" style="font-size:1.25rem;font-weight:800;color:var(--danger);">قسم أخطائي للمراجعة — كل سؤال غلطت فيه في أي محاضرة أو سكشن أو بنك أسئلة بيتجمّع هنا تلقائياً</div>
        <p class="en-block" style="color:var(--text-muted);margin-top:6px;font-size:0.9rem;">Every MCQ or True/False question you miss anywhere in the hub is saved here automatically. Re-test yourself cleanly without spoilers and clear each question once you master it!</p>
        <p class="ar-block" style="color:var(--text-muted);margin-top:4px;font-size:0.88rem;">أي سؤال اختياري أو صح/غلط تغلط فيه في أي حتة في الموقع بيتسجل هنا تلقائياً وبيفضل محفوظ على جهازك — امتحن نفسك فيه تاني لحد ما تصفر الأخطاء كلها!</p>
      </header>

      <div class="mcq-scoreboard">
        <div class="mcq-score-stat">
          <strong style="color:var(--danger);">${allMistakes.length}</strong>
          <span><span class="en-inline">Pending Mistakes</span> <span class="ar-inline">أخطاء للمراجعة</span></span>
        </div>
        <div class="mcq-score-stat">
          <strong style="color:var(--success);">${masteredNowIds.length}</strong>
          <span><span class="en-inline">Fixed Now</span> <span class="ar-inline">اتحلت صح دلوقتي</span></span>
        </div>
        <div class="mcq-score-stat">
          <strong style="color:var(--warn);">${hardTrapCount}</strong>
          <span><span class="en-inline">Hard &amp; Traps</span> <span class="ar-inline">صعب وفخاخ</span></span>
        </div>
        <div style="margin-inline-start:auto;display:flex;gap:8px;flex-wrap:wrap;">
          ${
            allMistakes.length
              ? `<button id="m-print-pdf" class="btn btn-sm" style="background:linear-gradient(135deg,#dc2626,#7c3aed);color:#fff;font-weight:800;" type="button">📥 Save PDF · تحميل أخطائي PDF</button>
                 <button id="m-export-sheet" class="btn btn-outline btn-sm" type="button">🌐 Offline HTML</button>
                 <button id="m-retry-all" class="btn btn-primary btn-sm" type="button">🔄 Retry All · أعد المحاولة</button>`
              : ""
          }
          ${
            masteredNowIds.length
              ? `<button id="m-clear-mastered" class="btn btn-sm" style="background:var(--success);color:#fff;font-weight:700;" type="button">✅ Clear ${masteredNowIds.length} Mastered · شيل اللي حليتهم صح</button>`
              : ""
          }
          ${
            allMistakes.length
              ? `<button id="m-clear-all" class="btn btn-outline btn-sm" type="button">🗑️ Clear All · مسح القائمة</button>`
              : ""
          }
        </div>
      </div>

      ${
        allMistakes.length
          ? `<section class="search-panel">
              <div class="search-input-wrap">
                <span class="search-icon">🔍</span>
                <input id="m-search-input" class="search-input" type="search"
                  value="${escapeHtml(mv.search)}"
                  placeholder="Search inside your mistakes (D-H, SCARA, LVDT, Strain, GPIO...) | ابحث في أخطاءك..." />
              </div>
              <div class="filter-pills" style="margin-bottom:10px;">
                ${[
                  ["all", `All Mistakes (${allMistakes.length}) · الكل`],
                  ["lectures", `📚 Lectures (${allMistakes.filter(isLectureMistake).length})`],
                  ["labs", `🔧 Labs (${allMistakes.filter(isLabMistake).length})`],
                  ["exams", `📝 Past Exams & Traps (${allMistakes.filter(isExamMistake).length})`],
                  ["hard", `🔥 Hard & Exam Traps (${hardTrapCount})`]
                ]
                  .map(
                    ([val, lbl]) =>
                      `<button class="pill-btn ${mv.category === val ? "active" : ""}" data-m-cat="${val}" type="button">${lbl}</button>`
                  )
                  .join("")}
              </div>
              <div class="qbank-filters">
                <div class="filter-field">
                  <label for="m-filter-level">Difficulty Level · مستوى السؤال</label>
                  <select id="m-filter-level" class="filter-select">
                    <option value="all" ${mv.level === "all" ? "selected" : ""}>All Levels (${allMistakes.length}) · كل المستويات</option>
                    <option value="easy" ${mv.level === "easy" ? "selected" : ""}>🟢 Easy · سهل</option>
                    <option value="medium" ${mv.level === "medium" ? "selected" : ""}>🟡 Medium · متوسط</option>
                    <option value="hard" ${mv.level === "hard" ? "selected" : ""}>🔴 Hard · صعب</option>
                    <option value="trap" ${mv.level === "trap" ? "selected" : ""}>🔥 Exam Trap · فخ امتحان</option>
                  </select>
                </div>
              </div>
            </section>
            <div style="font-size:0.86rem;font-weight:700;color:var(--text-muted);margin-bottom:12px;">
              Showing <strong style="color:var(--danger);">${filtered.length}</strong> of ${allMistakes.length} saved mistakes
              ${mv.search || mv.category !== "all" || mv.level !== "all" ? `· <button id="m-reset-filters" class="btn btn-outline btn-sm" type="button" style="padding:2px 8px;font-size:0.76rem;">↺ Reset Filters</button>` : ""}
            </div>
            ${
              filtered.length
                ? cardsHtml
                : `<div class="empty-state">
                    <div class="en-block">No mistakes match your current filter.</div>
                    <div class="ar-block">لا توجد أخطاء مطابقة للفلتر الحالي.</div>
                  </div>`
            }`
          : `<div class="empty-state" style="padding:44px 20px;border:2px dashed var(--success);">
              <div style="font-size:2.4rem;margin-bottom:8px;">🏆</div>
              <div class="en-block" style="font-size:1.15rem;font-weight:800;color:var(--success);">Zero Mistakes Pending — Clean Slate!</div>
              <div class="ar-block" style="font-size:1.05rem;font-weight:800;color:var(--success);margin-top:4px;">ممتاز! مفيش أي أخطاء متبقية حالياً!</div>
              <p class="en-block" style="color:var(--text-muted);margin-top:8px;max-width:520px;margin-inline:auto;">Go practice quizzes or run a 20-question Mock Exam — any question you miss will appear here automatically for quick revision.</p>
              <p class="ar-block" style="color:var(--text-muted);margin-top:4px;max-width:520px;margin-inline:auto;">ابدأ حل الكويزات أو الامتحان التجريبي — أي سؤال تغلط فيه هيظهر هنا فوراً عشان تراجعه قبل الفاينال!</p>
              <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                <button id="m-go-mcq" class="btn btn-primary btn-sm" type="button">✅ Practice 213 Interactive MCQs · ابدأ حل الاختياري</button>
                <button id="m-go-pack" class="btn btn-outline btn-sm" type="button">📚 Exam &amp; D-H Pack · تجميعة الامتحانات</button>
              </div>
            </div>`
      }
    `;

    // Empty-state launchers
    document.getElementById("m-go-mcq")?.addEventListener("click", () => {
      state.qbank.tab = "mcq";
      navigate("exams");
    });
    document.getElementById("m-go-pack")?.addEventListener("click", () => navigate("exampack"));

    // Scoreboard actions
    document.getElementById("m-export-sheet")?.addEventListener("click", () => {
      const targetList = filtered.length ? filtered : allMistakes;
      if (!targetList.length) return;
      const filterNote =
        mv.category !== "all" || mv.level !== "all" || sq
          ? `${mv.category}/${mv.level}${sq ? ` ("${mv.search}")` : ""}`
          : "All Mistakes";
      const htmlDoc = buildMistakesStudySheetHtml(targetList, filterNote);
      const blob = new Blob([htmlDoc], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `my-robotics-mistakes-${targetList.length}q.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    document.getElementById("m-print-pdf")?.addEventListener("click", () => {
      const targetList = filtered.length ? filtered : allMistakes;
      if (!targetList.length) return;
      const filterNote =
        mv.category !== "all" || mv.level !== "all" || sq
          ? `${mv.category}/${mv.level}${sq ? ` ("${mv.search}")` : ""}`
          : "All Mistakes";
      printCleanMcqPdf(
        targetList,
        "🎯 My Robotics Mistakes Review Sheet",
        "ملخص أخطائي للمراجعة قبل الامتحان بالإجابات والشرح",
        filterNote,
        `My-Robotics-Mistakes-${targetList.length}Q`
      );
    });
    document.getElementById("m-retry-all")?.addEventListener("click", () => {
      state.mistakesView.retryAnswers = {};
      renderMistakes();
    });
    document.getElementById("m-clear-mastered")?.addEventListener("click", () => {
      masteredNowIds.forEach((id) => removeMistake(id));
      renderMistakes();
    });
    document.getElementById("m-clear-all")?.addEventListener("click", () => {
      if (confirm("Clear your entire Mistakes Bank on this device?\nهل تريد مسح جميع الأسئلة من قسم أخطائي على هذا الجهاز؟")) {
        state.mistakes = {};
        state.mistakesView.retryAnswers = {};
        saveState();
        updateMistakesBadge();
        renderMistakes();
      }
    });

    // Filters & Search
    const mSearch = document.getElementById("m-search-input");
    if (mSearch) {
      mSearch.addEventListener("input", (e) => {
        state.mistakesView.search = e.target.value;
        const pos = e.target.selectionStart;
        renderMistakes();
        const fresh = document.getElementById("m-search-input");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      });
    }
    document.querySelectorAll("[data-m-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mistakesView.category = btn.dataset.mCat;
        renderMistakes();
      });
    });
    document.getElementById("m-filter-level")?.addEventListener("change", (e) => {
      state.mistakesView.level = e.target.value;
      renderMistakes();
    });
    document.getElementById("m-reset-filters")?.addEventListener("click", () => {
      state.mistakesView.search = "";
      state.mistakesView.category = "all";
      state.mistakesView.level = "all";
      renderMistakes();
    });

    // Per-card actions: option click, remove, retry single, review lesson
    const byId = new Map(allMistakes.map((e) => [e.item.id, e.item]));
    document.querySelectorAll("[data-m-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.mQid;
        const oIdx = Number(btn.dataset.mOidx);
        const item = byId.get(id);
        if (!item) return;
        const y = window.scrollY;
        state.mistakesView.retryAnswers[id] = oIdx;
        if (oIdx !== item.correct) {
          recordMistake(id, oIdx);
        }
        renderMistakes();
        window.scrollTo(0, y);
      });
    });
    document.querySelectorAll("[data-m-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const y = window.scrollY;
        removeMistake(btn.dataset.mRemove);
        renderMistakes();
        window.scrollTo(0, y);
      });
    });
    document.querySelectorAll("[data-m-retry]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const y = window.scrollY;
        delete state.mistakesView.retryAnswers[btn.dataset.mRetry];
        renderMistakes();
        window.scrollTo(0, y);
      });
    });
    document.querySelectorAll("[data-m-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => navigate("lesson:" + btn.dataset.mLesson));
    });
  }

  // ==================== VIEW 6: BILINGUAL FLIP FLASHCARDS ====================
  function renderFlashcards() {
    document.getElementById("topbar-title").textContent = "🃏 Flashcards · بطاقات الحفظ السريع";
    const main = document.getElementById("main-content");
    const allCards = (window.STUDY_DATA && window.STUDY_DATA.flashcards) || [];
    const fv = state.fcView || (state.fcView = { cat: "all", order: null, idx: 0, flipped: false });
    const marks = state.flashcards || (state.flashcards = {});

    const knownCount = allCards.filter((c) => marks[c.id] === "known").length;
    const learningCount = allCards.length - knownCount;

    let pool = allCards.filter((c) => {
      if (fv.cat === "known") return marks[c.id] === "known";
      if (fv.cat === "learning") return marks[c.id] !== "known";
      if (fv.cat !== "all") return c.cat === fv.cat;
      return true;
    });

    if (Array.isArray(fv.order)) {
      const byId = new Map(pool.map((c) => [c.id, c]));
      const ordered = fv.order.map((id) => byId.get(id)).filter(Boolean);
      const rest = pool.filter((c) => !fv.order.includes(c.id));
      pool = [...ordered, ...rest];
    }

    if (fv.idx >= pool.length) fv.idx = 0;
    if (fv.idx < 0) fv.idx = Math.max(0, pool.length - 1);
    const card = pool[fv.idx] || null;
    const cardStatus = card ? marks[card.id] || "learning" : "learning";

    const printFlashcardsPdf = () => {
      const list = pool.length ? pool : allCards;
      if (!list.length) return;
      const cardsHtml = list
        .map(
          (c, i) => `
            <article class="pdf-card" style="border-left-color:#7c3aed;">
              <div class="pdf-meta">
                <span class="pdf-pill" style="background:#7c3aed;color:#fff;">Card #${i + 1}</span>
                <span class="pdf-pill" style="background:#dbeafe;color:#1e40af;">${escapeHtml(c.tag)}</span>
              </div>
              <div class="pdf-q-en">${formatRich(c.qEn)}</div>
              <div class="pdf-q-ar" dir="rtl">${formatRich(c.qAr)}</div>
              <div class="pdf-exp">
                <div class="pdf-exp-head">✅ Key Answer · الإجابة السريعة</div>
                <div>${formatRich(c.aEn)}</div>
                <div class="pdf-exp-ar" dir="rtl">${formatRich(c.aAr)}</div>
              </div>
            </article>`
        )
        .join("");
      let sheet = document.getElementById("pdf-print-sheet");
      if (!sheet) {
        sheet = document.createElement("div");
        sheet.id = "pdf-print-sheet";
        document.body.appendChild(sheet);
      }
      sheet.innerHTML = `
        <header class="pdf-hero" style="background:linear-gradient(135deg,#6d28d9,#2563eb)!important;">
          <h1>🃏 Robotics ACE 322 — Rapid-Fire Flashcards</h1>
          <div class="pdf-ar" dir="rtl">بطاقات الحفظ والمراجعة السريعة لليلة الامتحان (${list.length} بطاقة · 100% منهجك فقط)</div>
          <div class="pdf-sub">Ch. 1 · Ch. 2 &amp; D-H · Ch. 9 Exact 10 Points · Labs 1–9 · BY Kerolos Tadros</div>
        </header>
        ${cardsHtml}
        <div class="pdf-foot">Robotics Study Hub (ACE 322) · BY <strong>Kerolos Tadros</strong></div>`;
      const prevTitle = document.title;
      document.title = `Robotics-ACE322-Flashcards-${list.length}`;
      document.body.classList.add("printing-pdf-sheet");
      const cleanup = () => {
        document.body.classList.remove("printing-pdf-sheet");
        document.title = prevTitle;
      };
      window.addEventListener("afterprint", cleanup, { once: true });
      setTimeout(() => {
        window.print();
        setTimeout(cleanup, 4000);
      }, 80);
    };

    main.innerHTML = `
      <header class="view-header">
        <div class="view-badges">
          <span class="badge badge-purple">🃏 Rapid-Fire Flip Cards · بطاقات الحفظ السريع</span>
          <span class="badge badge-green">✓ Known: ${knownCount} / ${allCards.length}</span>
          <span class="badge badge-warn">⏳ Still Learning: ${learningCount}</span>
        </div>
        <h1 class="en-block">Bilingual Exam Flashcards (${allCards.length} High-Yield Cards)</h1>
        <div class="ar-block" style="font-size:1.25rem;font-weight:800;color:var(--purple);">بطاقات المراجعة السريعة (${allCards.length} بطاقة — 100% من منهجك فقط: ش1 · ش2 وD-H · ش9 الـ 10 نقط · المعامل 1–9)</div>
        <p class="en-block" style="color:var(--text-muted);margin-top:6px;font-size:0.88rem;">Click the card (or press <kbd>Space</kbd>) to flip, use <kbd>←</kbd>/<kbd>→</kbd> to navigate, mark cards you mastered, or save them as a PDF for your phone!</p>
      </header>

      <div class="mcq-scoreboard">
        <div class="mcq-score-stat">
          <strong style="color:var(--success);">${knownCount}</strong>
          <span><span class="en-inline">Known</span> <span class="ar-inline">حفظتها</span></span>
        </div>
        <div class="mcq-score-stat">
          <strong style="color:var(--warn);">${learningCount}</strong>
          <span><span class="en-inline">Still Learning</span> <span class="ar-inline">محتاجة مراجعة</span></span>
        </div>
        <div class="mcq-score-stat">
          <strong style="color:var(--purple);">${pool.length ? fv.idx + 1 : 0} / ${pool.length}</strong>
          <span><span class="en-inline">Current Card</span> <span class="ar-inline">البطاقة الحالية</span></span>
        </div>
        <div style="margin-inline-start:auto;display:flex;gap:8px;flex-wrap:wrap;">
          <button id="fc-save-pdf" class="btn btn-sm" style="background:linear-gradient(135deg,#6d28d9,#2563eb);color:#fff;font-weight:800;" type="button">📥 Save PDF (${pool.length}) · حفظ PDF</button>
          <button id="fc-shuffle" class="btn btn-outline btn-sm" type="button">🔀 Shuffle · عشوائي</button>
          <button id="fc-reset-marks" class="btn btn-outline btn-sm" type="button">↺ Reset Marks</button>
        </div>
      </div>

      <section class="search-panel" style="padding:12px 16px;">
        <div class="filter-pills">
          ${[
            ["all", `All (${allCards.length}) · الكل`],
            ["learning", `⏳ Still Learning (${learningCount})`],
            ["known", `✅ Known (${knownCount})`],
            ["ch1", `📘 Ch. 1 (${allCards.filter((c) => c.cat === "ch1").length})`],
            ["ch2", `📐 Ch. 2 & D-H (${allCards.filter((c) => c.cat === "ch2").length})`],
            ["ch9", `📡 Ch. 9 Sensors (${allCards.filter((c) => c.cat === "ch9").length})`],
            ["labs", `🔧 Labs 1–9 (${allCards.filter((c) => c.cat === "labs").length})`]
          ]
            .map(
              ([val, lbl]) =>
                `<button class="pill-btn ${fv.cat === val ? "active" : ""}" data-fc-cat="${val}" type="button">${lbl}</button>`
            )
            .join("")}
        </div>
      </section>

      ${
        card
          ? `<div class="fc-stage">
              <div class="fc-card ${fv.flipped ? "is-flipped" : ""}" id="fc-card-box" tabindex="0" role="button" aria-label="Flip flashcard">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span class="fc-side-tag">${fv.flipped ? "✅ ANSWER · الإجابة" : "❓ QUESTION · السؤال"}</span>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <span class="badge badge-blue">${escapeHtml(card.tag)}</span>
                    <span class="badge ${cardStatus === "known" ? "badge-green" : "badge-warn"}">${cardStatus === "known" ? "✓ Known · محفوظة" : "⏳ Learning"}</span>
                  </div>
                </div>
                <div class="fc-body">
                  ${
                    fv.flipped
                      ? `<div class="en-block">${formatRich(card.aEn)}</div>
                         <div class="ar-block" dir="rtl">${formatRich(card.aAr)}</div>`
                      : `<div class="en-block">${formatRich(card.qEn)}</div>
                         <div class="ar-block" dir="rtl">${formatRich(card.qAr)}</div>`
                  }
                </div>
                <div class="fc-hint">
                  <span>${fv.flipped ? "👆 Click card (or Space) to show Question" : "👆 Click card (or Space) to reveal Answer · اضغط لإظهار الإجابة"}</span>
                  <span>Card ${fv.idx + 1} of ${pool.length}</span>
                </div>
              </div>
            </div>

            <div class="fc-controls">
              <button id="fc-prev" class="btn btn-outline btn-sm" type="button">← Previous · السابق</button>
              <button id="fc-flip-btn" class="btn btn-primary btn-sm" type="button">🔄 ${fv.flipped ? "Show Question · السؤال" : "Reveal Answer · أظهر الإجابة"}</button>
              <button id="fc-mark-learning" class="btn btn-sm" style="background:var(--warn);color:#fff;font-weight:700;" type="button">🔁 Still Learning · هراجعها تاني</button>
              <button id="fc-mark-known" class="btn btn-sm" style="background:var(--success);color:#fff;font-weight:700;" type="button">✅ Got It! · حفظتها</button>
              <button id="fc-next" class="btn btn-outline btn-sm" type="button">Next · التالي →</button>
            </div>`
          : `<div class="empty-state" style="padding:36px 20px;">
              <div style="font-size:2rem;margin-bottom:8px;">🎉</div>
              <div class="en-block" style="font-weight:800;">No cards in this filter! (Great job if you mastered them all!)</div>
              <div class="ar-block" style="font-weight:700;margin-top:4px;">مفيش بطاقات في الفلتر ده! اختار «الكل» للمراجعة تاني.</div>
            </div>`
      }
    `;

    document.getElementById("fc-save-pdf")?.addEventListener("click", printFlashcardsPdf);
    document.getElementById("fc-shuffle")?.addEventListener("click", () => {
      const ids = pool.map((c) => c.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      fv.order = ids;
      fv.idx = 0;
      fv.flipped = false;
      renderFlashcards();
    });
    document.getElementById("fc-reset-marks")?.addEventListener("click", () => {
      if (confirm("Reset all Known / Learning flashcard marks?\nهل تريد تصفير علامات البطاقات؟")) {
        state.flashcards = {};
        fv.idx = 0;
        fv.flipped = false;
        saveState();
        renderSidebar();
        renderFlashcards();
      }
    });
    document.querySelectorAll("[data-fc-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        fv.cat = btn.dataset.fcCat;
        fv.order = null;
        fv.idx = 0;
        fv.flipped = false;
        renderFlashcards();
      });
    });

    const doFlip = () => {
      fv.flipped = !fv.flipped;
      renderFlashcards();
    };
    const doStep = (delta) => {
      if (!pool.length) return;
      fv.idx = (fv.idx + delta + pool.length) % pool.length;
      fv.flipped = false;
      renderFlashcards();
    };

    document.getElementById("fc-card-box")?.addEventListener("click", doFlip);
    document.getElementById("fc-flip-btn")?.addEventListener("click", doFlip);
    document.getElementById("fc-prev")?.addEventListener("click", () => doStep(-1));
    document.getElementById("fc-next")?.addEventListener("click", () => doStep(1));
    document.getElementById("fc-mark-known")?.addEventListener("click", () => {
      if (!card) return;
      state.flashcards[card.id] = "known";
      saveState();
      renderSidebar();
      doStep(1);
    });
    document.getElementById("fc-mark-learning")?.addEventListener("click", () => {
      if (!card) return;
      state.flashcards[card.id] = "learning";
      saveState();
      renderSidebar();
      doStep(1);
    });
  }

  // ==================== VIEW 8: SMART BACKLOG & EXAM STUDY PLANNER ====================
  const PLANNER_UNIT_META = {
    lec1: { hrs: 1.0, crashHrs: 0.75, hiRank: 6, tipEn: "Robot Definition, Anatomy, Joint Types & 5 Configurations", tipAr: "تعريف الروبوت ومكوناته وأنواع المفاصل والتشكيلات الخمسة (شابتر 1 نظري)" },
    lec2: { hrs: 1.0, crashHrs: 0.75, hiRank: 7, tipEn: "Robot Specs, Resolution/Accuracy/Repeatability, Workspace & Frames", tipAr: "مواصفات الروبوت والدقة والتكرارية ومساحة العمل والـ Frames" },
    lec3: { hrs: 2.0, crashHrs: 1.5, hiRank: 2, tipEn: "🔥 Homogeneous Transforms (Pre vs Post Multiplication) & Inverse Matrix!", tipAr: "🔥 التحويلات المتجانسة (الضرب يمين وشمال) وحساب المعكوس — مسألة أساسية في الفاينال!" },
    lec4: { hrs: 1.25, crashHrs: 1.0, hiRank: 5, tipEn: "Position, Orientation, Compound Transforms & Frame Equations", tipAr: "تمثيل الـ Position & Orientation ومعادلات الـ Frame F والنقطة P" },
    lec5: { hrs: 1.5, crashHrs: 1.0, hiRank: 3, tipEn: "🔥 Ch. 9 Sensors I: Switches, Potentiometer, LVDT Core & Encoders", tipAr: "🔥 حساسات شابتر 9 (جزء 1): المفاتيح والـ Potentiometer و LVDT والـ Encoders" },
    lec6: { hrs: 1.5, crashHrs: 1.0, hiRank: 4, tipEn: "🔥 Ch. 9 Sensors II: Strain Gages, Factors, Error Compensation & Bridge!", tipAr: "🔥 حساسات شابتر 9 (جزء 2): Strain Gages ورسومات القنطرة ومعالجة الأخطاء!" },
    lec7: { hrs: 2.5, crashHrs: 1.75, hiRank: 1, tipEn: "🔥 D-H Representation + Live Solving Session (Rotary & Prismatic Variations!)", tipAr: "🔥 أهم محاضرة: D-H Representation + ريكورد الحل وتعديل آخر Joint لـ Prismatic!" },
    sec1: { hrs: 0.5, crashHrs: 0.25, hiRank: 16, tipEn: "Lab 1 — Raspberry Pi 4 Hardware & GPIO Pinout", tipAr: "سكشن 1: هاردوير الراسبيري باي ومخارج GPIO" },
    sec2: { hrs: 0.5, crashHrs: 0.25, hiRank: 15, tipEn: "Lab 2 — Linux Commands, LED & Push Button (Pull-Up/Down)", tipAr: "سكشن 2: أوامر لينكس والليد والـ Push Button" },
    sec3: { hrs: 0.5, crashHrs: 0.25, hiRank: 14, tipEn: "Lab 3 — Toggle LED, Traffic Light & LDR Sensor", tipAr: "سكشن 3: تطبيقات Toggle و Traffic Light وحساس الإضاءة LDR" },
    sec4: { hrs: 0.75, crashHrs: 0.5, hiRank: 10, tipEn: "Lab 4 — Ultrasonic (HC-SR04) Distance & DHT11 Sensor", tipAr: "سكشن 4: حساس المسافة Ultrasonic وحساس الحرارة والرطوبة DHT11" },
    sec5: { hrs: 0.75, crashHrs: 0.5, hiRank: 11, tipEn: "Lab 5 — SPI Protocol & MCP3208 12-bit ADC", tipAr: "سكشن 5: بروتوكول SPI ومحول MCP3208" },
    sec6: { hrs: 0.75, crashHrs: 0.5, hiRank: 12, tipEn: "Lab 6 — PWM Duty Cycle & Bipolar ADC", tipAr: "سكشن 6: إشارات PWM والـ Bipolar ADC" },
    sec7: { hrs: 0.75, crashHrs: 0.5, hiRank: 9, tipEn: "Lab 7 — DC Motors & H-Bridge Direction Control", tipAr: "سكشن 7: مواتير DC ودائرة الـ H-Bridge" },
    sec8: { hrs: 0.75, crashHrs: 0.5, hiRank: 8, tipEn: "Lab 8 — L298N Motor Driver & Servo PWM Control", tipAr: "سكشن 8: درايفر L298N والتحكم في مواتير السيرفو" },
    sec9: { hrs: 0.75, crashHrs: 0.5, hiRank: 13, tipEn: "Lab 9 — Stepper Motors (Full/Half Step Sequences)", tipAr: "سكشن 9: مواتير الـ Stepper وجداول الخطوات" }
  };

  function formatPlannerDayLabel(dateObj, dayIdx, diffDays, isExamDay) {
    const enDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const enMons = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const arDays = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    const arMons = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    const en = `${enDays[dateObj.getDay()]}, ${enMons[dateObj.getMonth()]} ${dateObj.getDate()}`;
    const ar = `${arDays[dateObj.getDay()]} ${dateObj.getDate()} ${arMons[dateObj.getMonth()]}`;
    let tagEn = `Day ${dayIdx + 1}`;
    let tagAr = `اليوم ${dayIdx + 1}`;
    if (isExamDay) { tagEn = "🎯 Exam Day"; tagAr = "🎯 يوم الامتحان"; }
    else if (dayIdx === 0) { tagEn = "Today"; tagAr = "النهاردة"; }
    else if (dayIdx === 1) { tagEn = "Tomorrow"; tagAr = "بكرة"; }
    return { en, ar, tagEn, tagAr, iso: toLocalIsoDate(dateObj) };
  }

  function buildPlannerSchedule() {
    const D = window.STUDY_DATA;
    const cfg = state.planner || structuredCloneFallback(defaultState.planner);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const parsedExam = parseLocalIsoDate(cfg.examDate) || new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3);
    const rawDiff = Math.round((parsedExam - today) / 86400000);
    const isPastDate = rawDiff < 0;
    const diffDays = Math.max(0, Math.min(60, rawDiff));

    let orderedUnits = [...D.lectures, ...(cfg.includeSections ? D.sections : [])];
    if (cfg.priority === "high-yield" || cfg.priority === "crash") {
      orderedUnits.sort((a, b) => ((PLANNER_UNIT_META[a.id] && PLANNER_UNIT_META[a.id].hiRank) || 99) - ((PLANNER_UNIT_META[b.id] && PLANNER_UNIT_META[b.id].hiRank) || 99));
    }

    const totalUnitsInScope = orderedUnits.length;
    const alreadyDoneCount = orderedUnits.filter((u) => !!state.completed[u.id] && !plannerSessionKept.has(u.id)).length;
    const activeUnits = orderedUnits.filter((u) => (cfg.scope === "all" ? true : !state.completed[u.id] || plannerSessionKept.has(u.id)));

    const studyTasks = activeUnits.map((u) => {
      const meta = PLANNER_UNIT_META[u.id] || { hrs: 1.0, crashHrs: 0.75, tipEn: u.summary, tipAr: u.summaryAr };
      const hrs = cfg.priority === "crash" ? meta.crashHrs : meta.hrs;
      return {
        id: "unit:" + u.id,
        unitId: u.id,
        kind: u.kind,
        hrs,
        titleEn: `${u.badge} — ${u.shortTitle}`,
        titleAr: `${u.kind === "lecture" ? "📚" : "🔧"} ${u.shortTitleAr}`,
        subEn: cfg.priority === "crash" ? `⚡ Crash Fast-Track: ${meta.tipEn}` : meta.tipEn,
        subAr: cfg.priority === "crash" ? `⚡ مراجعة سريعة (إنقاذ): ${meta.tipAr}` : meta.tipAr,
        actionType: "lesson",
        actionTarget: u.id,
        actionLabel: "Open →"
      };
    });

    const activeMistakes = getActiveMistakeItems().length;
    const reviewTasks = [];
    if (cfg.includeMocks) {
      reviewTasks.push({
        id: "rev:dhpack",
        unitId: null,
        kind: "review",
        hrs: cfg.priority === "crash" ? 1.0 : 1.5,
        titleEn: "📐 Complete D-H Pack + Past Exams 2022–2026 Drills",
        titleAr: "📐 حل تجميعة الـ D-H بالكامل + امتحانات د. طارق السابقة (2022–2026)",
        subEn: "Practice drawing D-H frames & filling θ, d, a, α tables (including rotary→prismatic twist).",
        subAr: "اتدرب بإيدك على رسم محاور D-H وجدول θ, d, a, α وحل الامتحانات المتكررة.",
        actionType: "exampack",
        actionTarget: "dh",
        actionLabel: "D-H Pack →"
      });
      reviewTasks.push({
        id: "rev:mocks",
        unitId: null,
        kind: "review",
        hrs: cfg.priority === "crash" ? 0.5 : 0.75,
        titleEn: "⏱️ Timed MCQ Practice (Ch. 1, Ch. 2, Ch. 9 Sensors & Labs)",
        titleAr: "⏱️ تدريب اختياري بالتايمر على ش1 و ش2 وحساسات ش9 والمعامل",
        subEn: "Solve leveled MCQs in Question Bank & check your speed on transforms & sensors.",
        subAr: "حل أسئلة المستويات في بنك الاختياري وركز على فخاخ المصفوفات والحساسات.",
        actionType: "mock",
        actionTarget: "exams",
        actionLabel: "MCQ Bank →"
      });
      reviewTasks.push({
        id: "rev:mistakes",
        unitId: null,
        kind: "review",
        hrs: 0.5,
        titleEn: `🎯 Clear My Mistakes Bank (${activeMistakes} Active) & Save PDF`,
        titleAr: `🎯 تصفية بنك أخطائي (${activeMistakes} سؤال حالي) وحفظ ملخص PDF`,
        subEn: "Re-solve every missed question until 0 remain, then save Mistakes PDF to phone.",
        subAr: "عيد حل كل سؤال غلطت فيه لحد ما يصفّروا، واحفظ ملف الأخطاء PDF على موبايلك.",
        actionType: "route",
        actionTarget: "mistakes",
        actionLabel: `Mistakes (${activeMistakes}) →`
      });
    }

    const morningTasks = [
      {
        id: "morn:flashcards",
        unitId: null,
        kind: "morning",
        hrs: 0.5,
        titleEn: "🃏 Rapid Flashcards Flip + D-H Cheatsheet Scan",
        titleAr: "🃏 تقليب بطاقات الحفظ السريع + مراجعة قوانين المصفوفات و D-H",
        subEn: "Quick memory refresh: Pre/Post multiply, Inverse T⁻¹, D-H 4 rules & Ch. 9 sensors.",
        subAr: "مراجعة خفيفة: قاعدة الضرب يمين وشمال، معكوس المصفوفة، قواعد D-H وحساسات ش9.",
        actionType: "route",
        actionTarget: "flashcards",
        actionLabel: "Flashcards →"
      },
      {
        id: "morn:cheatsheet",
        unitId: null,
        kind: "morning",
        hrs: 0.5,
        titleEn: "⚡ Final Cheatsheet & Mistakes PDF Before Entering Hall",
        titleAr: "⚡ قراءة ملخص القوانين وملف أخطائك PDF قبل دخول اللجنة",
        subEn: "Review Quick Cheatsheet + Raspberry Pi pinouts calmly before the exam!",
        subAr: "اقرأ الـ Cheatsheet والـ Pinouts قبل اللجنة بنص ساعة وادخل مطمن!",
        actionType: "route",
        actionTarget: "cheatsheet",
        actionLabel: "Cheatsheet →"
      }
    ];

    const allWorkTasks = [...studyTasks, ...reviewTasks];
    const totalNeededHrs = Number(allWorkTasks.reduce((s, t) => s + t.hrs, 0).toFixed(2));
    const useSeparateMorning = diffDays >= 1 && cfg.lightExamMorning;
    const studyDayCount = useSeparateMorning ? diffDays : diffDays + 1;
    const studyDays = [];
    for (let i = 0; i < studyDayCount; i++) {
      const dObj = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      const isExam = !useSeparateMorning && i === diffDays;
      const cap = i === 0 ? cfg.todayHours : cfg.dailyHours;
      studyDays.push({
        dayIdx: i,
        dateObj: dObj,
        label: formatPlannerDayLabel(dObj, i, diffDays, isExam),
        isExamDay: isExam,
        isLightMorning: false,
        cap,
        tasks: [],
        usedHrs: 0
      });
    }

    const totalAvailHrs = Number(studyDays.reduce((s, d) => s + d.cap, 0).toFixed(2));
    const scaleFactor = totalNeededHrs > totalAvailHrs && totalAvailHrs > 0 ? totalNeededHrs / totalAvailHrs : 1;

    let curDay = 0;
    allWorkTasks.forEach((task) => {
      while (curDay < studyDays.length - 1) {
        const d = studyDays[curDay];
        const effCap = d.cap * scaleFactor;
        if (d.tasks.length === 0 || d.usedHrs + task.hrs <= effCap + 0.26) break;
        curDay++;
      }
      studyDays[curDay].tasks.push(task);
      studyDays[curDay].usedHrs = Number((studyDays[curDay].usedHrs + task.hrs).toFixed(2));
    });

    const days = [...studyDays];
    if (useSeparateMorning) {
      const examDateObj = new Date(today.getFullYear(), today.getMonth(), today.getDate() + diffDays);
      days.push({
        dayIdx: diffDays,
        dateObj: examDateObj,
        label: formatPlannerDayLabel(examDateObj, diffDays, diffDays, true),
        isExamDay: true,
        isLightMorning: true,
        cap: 1.0,
        tasks: morningTasks,
        usedHrs: 1.0
      });
    } else if (diffDays === 0 && cfg.lightExamMorning) {
      days[0].tasks.push(morningTasks[0]);
      days[0].usedHrs = Number((days[0].usedHrs + morningTasks[0].hrs).toFixed(2));
    }

    const ratio = totalAvailHrs > 0 ? totalNeededHrs / totalAvailHrs : 99;
    let statusKind = "ok";
    if (ratio > 1.25) statusKind = "tight";
    else if (ratio > 1.03) statusKind = "warn";

    return {
      cfg,
      days,
      diffDays,
      isPastDate,
      totalNeededHrs,
      totalAvailHrs,
      ratio,
      statusKind,
      totalUnitsInScope,
      alreadyDoneCount,
      remainingUnitCount: activeUnits.length,
      allTasksCount: days.reduce((s, d) => s + d.tasks.length, 0)
    };
  }

  function isPlannerTaskDone(task) {
    if (task.unitId) return !!state.completed[task.unitId];
    return !!(state.planner && state.planner.doneTasks && state.planner.doneTasks[task.id]);
  }

  function renderPlanner() {
    document.getElementById("topbar-title").textContent = "Smart Study Planner · جدول المذاكرة والمتراكم";
    if (!state.planner) state.planner = structuredCloneFallback(defaultState.planner);

    const plan = buildPlannerSchedule();
    const cfg = plan.cfg;
    const allPlanTasks = plan.days.flatMap((d) => d.tasks);
    const donePlanTasks = allPlanTasks.filter(isPlannerTaskDone).length;
    const planPct = allPlanTasks.length ? Math.round((donePlanTasks / allPlanTasks.length) * 100) : 100;

    let statusBannerHtml = "";
    if (plan.isPastDate) {
      statusBannerHtml = `<div class="planner-status-bar tight">
        <div>⚠️ <span class="en-inline">Selected exam date (${escapeHtml(cfg.examDate)}) has passed! Pick a new date.</span> <span class="ar-inline" dir="rtl">تاريخ الامتحان المختار فات — اختار تاريخ جديد!</span></div>
        <button id="pl-fix-date" class="btn btn-sm btn-primary" type="button">📅 Set +3 Days · اضبط بعد 3 أيام</button>
      </div>`;
    } else if (plan.remainingUnitCount === 0 && cfg.scope === "backlog") {
      statusBannerHtml = `<div class="planner-status-bar ok">
        <div>🎉 <span class="en-inline">Zero backlog! All ${plan.totalUnitsInScope} units are marked Completed — only D-H Drills, Mocks &amp; Light Review remain!</span> <span class="ar-inline" dir="rtl">ممتاز! مفيش متراكم عليك — خلصت كل المحاضرات والمعامل ومش فاضل غير حل الامتحانات والمراجعة!</span></div>
        <button id="pl-switch-all" class="btn btn-sm btn-outline" type="button">📚 Plan Full Review · جدول مراجعة شاملة</button>
      </div>`;
    } else if (plan.statusKind === "ok") {
      statusBannerHtml = `<div class="planner-status-bar ok">
        <div>🟢 <span class="en-inline">Comfortable Pace! Needed: ${plan.totalNeededHrs}h · Available: ${plan.totalAvailHrs}h (${plan.diffDays} day${plan.diffDays === 1 ? "" : "s"} until exam).</span> <span class="ar-inline" dir="rtl">الجدول مريح ومناسب جداً! المطلوب ${plan.totalNeededHrs} ساعة ومتاحلك ${plan.totalAvailHrs} ساعة قبل الامتحان.</span></div>
        <span class="badge badge-green">${planPct}% Done · ${donePlanTasks}/${allPlanTasks.length}</span>
      </div>`;
    } else if (plan.statusKind === "warn") {
      statusBannerHtml = `<div class="planner-status-bar warn">
        <div>🟡 <span class="en-inline">Intensive Pace: Needed ${plan.totalNeededHrs}h vs ${plan.totalAvailHrs}h available — balanced across your days.</span> <span class="ar-inline" dir="rtl">جدول مكثف شوية: المطلوب ${plan.totalNeededHrs} ساعة مقابل ${plan.totalAvailHrs} متاح — وزّعناهم بالتساوي على أيامك!</span></div>
        <button id="pl-try-crash" class="btn btn-sm" style="background:var(--warn);color:#fff;font-weight:800;" type="button">⚡ Try Crash Mode · خطة الإنقاذ</button>
      </div>`;
    } else {
      statusBannerHtml = `<div class="planner-status-bar tight">
        <div>🔴 <span class="en-inline">Tight Crunch! Needed ${plan.totalNeededHrs}h vs ${plan.totalAvailHrs}h available. Increase daily hours, uncheck labs, or switch to Emergency Crash Mode!</span> <span class="ar-inline" dir="rtl">الوقت ضيق (${plan.totalNeededHrs} ساعة محتاجة في ${plan.totalAvailHrs} ساعة متاحة) — فعّل خطة الإنقاذ السريع أو زود ساعات المذاكرة!</span></div>
        <button id="pl-try-crash" class="btn btn-sm" style="background:var(--danger);color:#fff;font-weight:800;" type="button">⚡ Emergency Crash Mode · خطة الإنقاذ السريع</button>
      </div>`;
    }

    const daysHtml = plan.days
      .map((day) => {
        const dayDone = day.tasks.filter(isPlannerTaskDone).length;
        const dayTotal = day.tasks.length;
        const tasksHtml = day.tasks.length
          ? day.tasks
              .map((t) => {
                const done = isPlannerTaskDone(t);
                return `
                  <div class="plan-task-row ${done ? "is-done" : ""}">
                    <input class="plan-task-cb" type="checkbox" data-pl-cb="${escapeHtml(t.id)}" data-pl-unit="${escapeHtml(t.unitId || "")}" ${done ? "checked" : ""} />
                    <div class="plan-task-main">
                      <div class="plan-task-title en-block">${escapeHtml(t.titleEn)}</div>
                      <div class="plan-task-title ar-block" dir="rtl">${escapeHtml(t.titleAr)}</div>
                      <div class="plan-task-sub en-block">${escapeHtml(t.subEn)}</div>
                      <div class="plan-task-sub ar-block" dir="rtl">${escapeHtml(t.subAr)}</div>
                    </div>
                    <div class="plan-task-actions">
                      <span class="plan-hrs-chip">⏱ ${t.hrs}h</span>
                      <button class="btn btn-outline btn-sm" data-pl-go="${escapeHtml(t.actionType)}:${escapeHtml(t.actionTarget)}" type="button">${escapeHtml(t.actionLabel)}</button>
                    </div>
                  </div>`;
              })
              .join("")
          : `<div class="empty-state" style="padding:14px;">✨ Free / Buffer Day! Use for extra D-H practice or rest. · يوم فاضي احتياطي للمراجعة أو الراحة!</div>`;

        return `
          <section class="plan-day-card ${day.isExamDay ? "exam-day" : ""}">
            <div class="plan-day-head">
              <div>
                <div class="plan-day-title">
                  <span class="en-inline">${escapeHtml(day.label.tagEn)} — ${escapeHtml(day.label.en)}</span>
                  <span class="ar-inline" dir="rtl"> · ${escapeHtml(day.label.tagAr)} (${escapeHtml(day.label.ar)})</span>
                </div>
                ${day.isLightMorning ? `<div style="font-size:0.8rem;color:var(--teal);font-weight:700;margin-top:2px;">☕ Light Review Only · مراجعة خفيفة قبل اللجنة بدون ضغط</div>` : ""}
              </div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <span class="plan-hrs-chip">⏱ ${day.usedHrs}h / ${day.cap}h</span>
                <span class="badge ${dayTotal > 0 && dayDone === dayTotal ? "badge-green" : "badge-blue"}">${dayDone} / ${dayTotal} ✓</span>
              </div>
            </div>
            ${tasksHtml}
          </section>`;
      })
      .join("");

    const printPlannerPdf = () => {
      const nowStr = new Date().toLocaleString();
      const dayCards = plan.days
        .map((day) => {
          const rows = day.tasks
            .map((t) => {
              const done = isPlannerTaskDone(t);
              return `<div style="display:flex;gap:8px;align-items:flex-start;padding:7px 10px;border:1px solid ${done ? "#10b981" : "#cbd5e1"};border-radius:8px;margin-bottom:6px;background:${done ? "#ecfdf5" : "#fff"};">
                <div style="font-size:1rem;font-weight:800;color:${done ? "#059669" : "#475569"};">${done ? "☑" : "☐"}</div>
                <div style="flex:1;">
                  <div style="font-weight:800;font-size:0.9rem;color:#0f172a;">${escapeHtml(t.titleEn)} <span style="font-size:0.76rem;color:#1d4ed8;">(${t.hrs}h)</span></div>
                  <div dir="rtl" style="font-weight:700;font-size:0.86rem;color:#1e40af;">${escapeHtml(t.titleAr)}</div>
                  <div dir="rtl" style="font-size:0.78rem;color:#475569;">${escapeHtml(t.subAr)}</div>
                </div>
              </div>`;
            })
            .join("");
          return `<article class="pdf-card" style="border-left-color:${day.isExamDay ? "#0d9488" : "#2563eb"};">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;border-bottom:1px solid #e2e8f0;padding-bottom:6px;">
              <strong style="font-size:0.98rem;color:#0f172a;">${escapeHtml(day.label.tagEn)} — ${escapeHtml(day.label.en)} · ${escapeHtml(day.label.ar)}</strong>
              <span class="pdf-pill" style="background:#dbeafe;color:#1e40af;">${day.usedHrs}h · ${day.tasks.length} tasks</span>
            </div>
            ${rows || `<div style="font-size:0.85rem;color:#64748b;">Buffer / Extra Practice Day</div>`}
          </article>`;
        })
        .join("");

      let sheet = document.getElementById("pdf-print-sheet");
      if (!sheet) {
        sheet = document.createElement("div");
        sheet.id = "pdf-print-sheet";
        document.body.appendChild(sheet);
      }
      sheet.innerHTML = `
        <header class="pdf-hero" style="background:linear-gradient(135deg,#1d4ed8,#0f766e)!important;">
          <h1>📅 Robotics ACE 322 — Smart Study &amp; Backlog Plan</h1>
          <div class="pdf-ar" dir="rtl">جدول لمّ منهج الروبوتات والمتراكم حتى امتحان يوم ${escapeHtml(cfg.examDate)} (${plan.totalNeededHrs} ساعة · ${planPct}% مكتمل)</div>
          <div class="pdf-sub">Generated: ${escapeHtml(nowStr)} · Mode: ${escapeHtml(cfg.scope)} / ${escapeHtml(cfg.priority)} · BY Kerolos Tadros</div>
        </header>
        ${dayCards}
        <div class="pdf-foot">Robotics Study Hub (ACE 322) · BY <strong>Kerolos Tadros</strong></div>`;
      const prevTitle = document.title;
      document.title = `Robotics-ACE322-Study-Plan-${cfg.examDate}`;
      document.body.classList.add("printing-pdf-sheet");
      const cleanup = () => {
        document.body.classList.remove("printing-pdf-sheet");
        document.title = prevTitle;
      };
      window.addEventListener("afterprint", cleanup, { once: true });
      setTimeout(() => { window.print(); setTimeout(cleanup, 4000); }, 80);
    };

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <header class="lesson-header">
        <span class="badge badge-warn">📅 Smart Study &amp; Backlog Planner · منظم المنهج والمتراكم الذكي</span>
        <h1 class="en-block">Auto-Schedule Your Robotics Syllabus &amp; Backlog Before Exam Day</h1>
        <div class="lesson-ar-title ar-block">جدول ذكي يلمّلك منهج الروبوتات والمتراكم تلقائياً حسب تاريخ امتحانك وساعاتك المتاحة</div>
        <p class="en-block" style="color:var(--text-muted);font-size:0.88rem;">Automatically detects remaining lectures &amp; labs (<strong>${plan.alreadyDoneCount}/${plan.totalUnitsInScope} already done</strong>), syncs checkboxes directly with your Study Hub progress, and exports clean PDF!</p>
        <p class="ar-block" style="color:var(--text-muted);font-size:0.88rem;">بيقرأ أوتوماتيك إيه اللي لسه مخلصتوش في المادة (<strong>خلصت ${plan.alreadyDoneCount} من ${plan.totalUnitsInScope}</strong>)، وبيقسم المتراكم على الأيام الباقية لحد الامتحان — وأي درس تعلّم عليه هنا بيتحفظ في تقدمك في الموقع كله، وتقدر تحفظ الجدول PDF بضغطة واحدة!</p>
      </header>

      <section class="planner-config">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <strong style="font-size:0.9rem;color:var(--primary);">⚡ Quick Presets · خطط جاهزة بضغطة واحدة:</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" id="pl-preset-3d" type="button">🎯 3-Day Exam Sprint (4h Today · 6.5h/day)</button>
            <button class="btn btn-outline btn-sm" id="pl-preset-crash" type="button">⚡ 24h Emergency Crash (Lectures + D-H)</button>
            <button class="btn btn-outline btn-sm" id="pl-preset-calm" type="button">📚 7-Day Calm (3h/day)</button>
          </div>
        </div>

        <div class="planner-form-grid">
          <div class="calc-field">
            <label for="pl-exam-date">📅 Exam Date · تاريخ الامتحان</label>
            <input id="pl-exam-date" class="calc-input" type="date" value="${escapeHtml(cfg.examDate)}" />
          </div>
          <div class="calc-field">
            <label for="pl-today-hrs">🕒 Today's Hours · ساعات النهاردة</label>
            <input id="pl-today-hrs" class="calc-input" type="number" min="0.5" max="16" step="0.5" value="${cfg.todayHours}" />
          </div>
          <div class="calc-field">
            <label for="pl-daily-hrs">📆 Daily Hours · ساعات كل يوم</label>
            <input id="pl-daily-hrs" class="calc-input" type="number" min="1" max="16" step="0.5" value="${cfg.dailyHours}" />
          </div>
          <div class="calc-field">
            <label for="pl-scope">🎯 Scope · نطاق الجدول</label>
            <select id="pl-scope" class="calc-input" style="font-family:inherit;">
              <option value="backlog" ${cfg.scope === "backlog" ? "selected" : ""}>⏳ Backlog Only · المتراكم فقط</option>
              <option value="all" ${cfg.scope === "all" ? "selected" : ""}>📚 Full Syllabus · المنهج كله</option>
            </select>
          </div>
          <div class="calc-field">
            <label for="pl-priority">🔥 Priority · ترتيب الأولوية</label>
            <select id="pl-priority" class="calc-input" style="font-family:inherit;">
              <option value="sequential" ${cfg.priority === "sequential" ? "selected" : ""}>1→7 Sequential · بالترتيب الطبيعي</option>
              <option value="high-yield" ${cfg.priority === "high-yield" ? "selected" : ""}>🎯 High-Yield First · D-H والمصفوفات والحساسات أولاً</option>
              <option value="crash" ${cfg.priority === "crash" ? "selected" : ""}>⚡ Emergency Crash · إنقاذ سريع للمتراكم</option>
            </select>
          </div>
        </div>

        <div class="planner-checks">
          <label><input id="pl-inc-secs" type="checkbox" ${cfg.includeSections ? "checked" : ""} /> 🔧 Include Labs 1–9 · ضمّن السكاشن والمعامل</label>
          <label><input id="pl-inc-mocks" type="checkbox" ${cfg.includeMocks ? "checked" : ""} /> ⏱️ Include D-H Pack, Past Exams &amp; Mistakes · ضمّن الامتحانات والأخطاء</label>
          <label><input id="pl-light-morn" type="checkbox" ${cfg.lightExamMorning ? "checked" : ""} /> ☕ Keep Exam Morning Light · خلّي صبح الامتحان مراجعة خفيفة</label>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="pl-save-pdf" class="btn btn-sm" style="background:linear-gradient(135deg,#d97706,#2563eb);color:#fff;font-weight:800;" type="button">📥 Save Plan PDF · حفظ الجدول PDF</button>
            <button id="pl-repack" class="btn btn-outline btn-sm" type="button">🔄 Re-pack Remaining Backlog · أعد توزيع المتبقي</button>
            <button id="pl-reset-rev" class="btn btn-outline btn-sm" type="button">↺ Reset Review Checks</button>
          </div>
          <span style="font-size:0.8rem;color:var(--text-soft);font-weight:700;">💾 Auto-synced with Sidebar &amp; Study Hub Portal</span>
        </div>
      </section>

      ${statusBannerHtml}

      <div class="mcq-scoreboard" style="margin-bottom:16px;">
        <div class="mcq-score-stat"><strong style="color:var(--primary);">${plan.diffDays}</strong><span>Days Left · يوم متبقي</span></div>
        <div class="mcq-score-stat"><strong style="color:var(--warn);">${plan.totalNeededHrs}h</strong><span>Needed · ساعات مطلوبة</span></div>
        <div class="mcq-score-stat"><strong style="color:var(--teal);">${plan.totalAvailHrs}h</strong><span>Available · ساعات متاحة</span></div>
        <div class="mcq-score-stat"><strong style="color:var(--success);">${donePlanTasks}/${allPlanTasks.length} (${planPct}%)</strong><span>Plan Progress · إنجاز الجدول</span></div>
      </div>

      ${daysHtml}
    `;

    const updateCfg = (patch, clearKept = true) => {
      if (clearKept) plannerSessionKept.clear();
      state.planner = { ...state.planner, ...patch };
      saveState();
      renderPlanner();
    };

    document.getElementById("pl-exam-date")?.addEventListener("change", (e) => {
      if (parseLocalIsoDate(e.target.value)) updateCfg({ examDate: e.target.value });
    });
    document.getElementById("pl-today-hrs")?.addEventListener("change", (e) => {
      updateCfg({ todayHours: Math.min(16, Math.max(0.5, Number(e.target.value) || 4)) });
    });
    document.getElementById("pl-daily-hrs")?.addEventListener("change", (e) => {
      updateCfg({ dailyHours: Math.min(16, Math.max(1, Number(e.target.value) || 6)) });
    });
    document.getElementById("pl-scope")?.addEventListener("change", (e) => updateCfg({ scope: e.target.value }));
    document.getElementById("pl-priority")?.addEventListener("change", (e) => updateCfg({ priority: e.target.value }));
    document.getElementById("pl-inc-secs")?.addEventListener("change", (e) => updateCfg({ includeSections: e.target.checked }));
    document.getElementById("pl-inc-mocks")?.addEventListener("change", (e) => updateCfg({ includeMocks: e.target.checked }));
    document.getElementById("pl-light-morn")?.addEventListener("change", (e) => updateCfg({ lightExamMorning: e.target.checked }));

    document.getElementById("pl-preset-3d")?.addEventListener("click", () => {
      updateCfg({ examDate: getDefaultExamDate(), todayHours: 4.0, dailyHours: 6.5, scope: "backlog", priority: "sequential", includeSections: true, includeMocks: true, lightExamMorning: true });
    });
    document.getElementById("pl-preset-crash")?.addEventListener("click", () => {
      const now = new Date();
      const tmr = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      updateCfg({ examDate: toLocalIsoDate(tmr), todayHours: 10, dailyHours: 10, scope: "backlog", priority: "crash", includeSections: false, includeMocks: true, lightExamMorning: true });
    });
    document.getElementById("pl-preset-calm")?.addEventListener("click", () => {
      const now = new Date();
      const plus7 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7);
      updateCfg({ examDate: toLocalIsoDate(plus7), todayHours: 2.5, dailyHours: 3.5, scope: "backlog", priority: "sequential", includeSections: true, includeMocks: true, lightExamMorning: true });
    });

    document.getElementById("pl-try-crash")?.addEventListener("click", () => updateCfg({ priority: "crash", includeSections: false }));
    document.getElementById("pl-fix-date")?.addEventListener("click", () => updateCfg({ examDate: getDefaultExamDate() }));
    document.getElementById("pl-switch-all")?.addEventListener("click", () => updateCfg({ scope: "all" }));
    document.getElementById("pl-repack")?.addEventListener("click", () => { plannerSessionKept.clear(); renderPlanner(); });
    document.getElementById("pl-reset-rev")?.addEventListener("click", () => { state.planner.doneTasks = {}; saveState(); renderPlanner(); });
    document.getElementById("pl-save-pdf")?.addEventListener("click", printPlannerPdf);

    document.querySelectorAll("[data-pl-cb]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const taskId = cb.dataset.plCb;
        const unitId = cb.dataset.plUnit;
        if (unitId) {
          if (cb.checked) { state.completed[unitId] = true; plannerSessionKept.add(unitId); }
          else delete state.completed[unitId];
        } else {
          if (!state.planner.doneTasks) state.planner.doneTasks = {};
          if (cb.checked) state.planner.doneTasks[taskId] = true;
          else delete state.planner.doneTasks[taskId];
        }
        saveState();
        renderSidebar();
        renderPlanner();
      });
    });

    document.querySelectorAll("[data-pl-go]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [kind, target] = btn.dataset.plGo.split(":");
        if (kind === "lesson") navigate("lesson:" + target);
        else if (kind === "exampack") { state.exampack.tab = target; navigate("exampack"); }
        else if (kind === "mock") { state.qbank.tab = "mcq"; navigate("exams"); }
        else navigate(target);
      });
    });
  }

  // Main Router
  function renderMain() {
    if (state.route === "home") renderHome();
    else if (state.route === "planner") renderPlanner();
    else if (state.route === "exampack") renderExamPack();
    else if (state.route === "exams") renderExams();
    else if (state.route === "mistakes") renderMistakes();
    else if (state.route === "flashcards") renderFlashcards();
    else if (state.route === "cheatsheet") renderCheatsheet();
    else if (state.route === "tools") renderTools();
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
    ensureMistakesSeeded();
    if (window.location && window.location.hash === "#planner") {
      state.route = "planner";
    }
    renderSidebar();
    renderMain();
    window.addEventListener("hashchange", () => {
      if (window.location && window.location.hash === "#planner" && state.route !== "planner") {
        navigate("planner");
      }
    });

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

    // Top reading progress bar + scroll to top button
    const progBar = document.createElement("div");
    progBar.id = "reading-progress-bar";
    progBar.className = "reading-progress-bar no-print";
    document.body.prepend(progBar);

    const topBtn = document.getElementById("scroll-top-btn");
    const updateScrollUi = () => {
      const h = document.documentElement;
      const maxScroll = Math.max(1, h.scrollHeight - h.clientHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      progBar.style.width = (window.scrollY > 10 ? pct : 0) + "%";
      topBtn.classList.toggle("show", window.scrollY > 360);
    };
    window.addEventListener("scroll", updateScrollUi, { passive: true });
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Keyboard shortcuts for Flashcards (Space to flip, Left/Right arrows to navigate)
    document.addEventListener("keydown", (e) => {
      if (state.route !== "flashcards") return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "")) return;
      if (e.key === " ") {
        e.preventDefault();
        document.getElementById("fc-flip-btn")?.click();
      } else if (e.key === "ArrowRight") {
        document.getElementById("fc-next")?.click();
      } else if (e.key === "ArrowLeft") {
        document.getElementById("fc-prev")?.click();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
