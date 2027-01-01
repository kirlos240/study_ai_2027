/* =====================================================================
   Automata & Complexity Study Hub (AI 311) — Pure Vanilla JS Engine
   Dr. Mahmoud Emam · Menoufia Univ. Faculty of AI
   Zero frameworks · Works 100% offline via file:// · Persists localStorage
   BY Kerolos Tadros
   ===================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "automata_study_hub_v1";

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
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const monExam = new Date(2027, 0, 4); // Mon, Jan 4, 2027 (AI 311 Final)
    if (today <= monExam) return "2027-01-04";
    const plus3 = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3);
    return toLocalIsoDate(plus3);
  }

  const plannerSessionKept = new Set();

  const defaultState = {
    theme: "light",
    lang: "both", // 'both' | 'en' | 'ar'
    completed: {}, // { lessonId: true }
    bookmarks: {}, // { lessonId: true }
    quizAnswers: {}, // { lessonId: { qIdx: chosenIdx } }
    mcqBankAnswers: {}, // { mcqId: chosenIdx }
    solvedProblems: {}, // { qid: true }
    mistakes: null, // { mcqId: { lastWrongChoice, wrongCount, firstAt, lastAt } }
    flashcards: {}, // { cardId: 'known' | 'learning' }
    planner: {
      examDate: getDefaultExamDate(),
      todayHours: 4.5,
      dailyHours: 7.5,
      scope: "backlog", // 'backlog' | 'all'
      priority: "sequential", // 'sequential' | 'high-yield' | 'crash'
      includeSheets: true,
      includeMocks: true,
      lightExamMorning: true,
      doneTasks: {} // { taskId: true } for non-lesson review tasks
    },
    fcView: {
      cat: "all", // 'all' | 'learning' | 'known' | 'math' | 'fa' | 're' | 'cfg' | 'pda'
      order: null,
      idx: 0,
      flipped: false
    },
    mistakesView: {
      search: "",
      category: "all", // 'all' | 'lectures' | 'sheets' | 'exams' | 'hard'
      level: "all",
      retryAnswers: {}
    },
    route: "home",
    homeFilter: "all",
    homeSearch: "",
    exampack: {
      tab: "all", // 'final' | 'all' | 'exams' | 'algo' | 'sheets'
      search: "",
      openIds: {}
    },
    qbank: {
      tab: "written", // 'written' | 'mcq'
      preset: "all", // 'all' | 'final' | 'past-exams' | 'recording' | 'algo' | 'pda' | 'sheets'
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
        mockIds: null,
        mockEndAt: null
      }
    }
  };

  let state = loadState();

  function structuredCloneFallback(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneFallback(defaultState);
      const parsed = JSON.parse(raw);
      const validHomeFilters = ["all", "lectures", "sections", "bookmarked", "remaining", "completed"];
      const validPresets = ["all", "final", "past-exams", "recording", "algo", "pda", "sheets"];
      const validMcqCats = ["all", "final", "practice", "recording", "past-exam", "sheets", "lesson"];
      const validPackTabs = ["all", "final", "exams", "algo", "sheets"];
      const rawRoute = parsed.route;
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
          /^lesson:(lec[1-8]|sh[1-8])$/.test(rawRoute))
          ? rawRoute
          : "home";
      const savedPlanner = parsed.planner && typeof parsed.planner === "object" ? parsed.planner : {};
      const validScopes = ["backlog", "all"];
      const validPrios = ["sequential", "high-yield", "crash"];
      return {
        ...structuredCloneFallback(defaultState),
        ...parsed,
        homeFilter: validHomeFilters.includes(parsed.homeFilter) ? parsed.homeFilter : "all",
        completed: { ...(parsed.completed || {}) },
        bookmarks: { ...(parsed.bookmarks || {}) },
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
          includeSheets: typeof savedPlanner.includeSheets === "boolean" ? savedPlanner.includeSheets : true,
          includeMocks: typeof savedPlanner.includeMocks === "boolean" ? savedPlanner.includeMocks : true,
          lightExamMorning: typeof savedPlanner.lightExamMorning === "boolean" ? savedPlanner.lightExamMorning : true,
          doneTasks: savedPlanner.doneTasks && typeof savedPlanner.doneTasks === "object" ? { ...savedPlanner.doneTasks } : {}
        },
        fcView: structuredCloneFallback(defaultState.fcView),
        mistakesView: structuredCloneFallback(defaultState.mistakesView),
        route: validRoute,
        exampack: {
          ...defaultState.exampack,
          tab: validPackTabs.includes(parsed.exampackTab) ? parsed.exampackTab : "all"
        },
        qbank: {
          ...structuredCloneFallback(defaultState.qbank),
          ...(parsed.qbank || {}),
          preset: validPresets.includes(parsed.qbank && parsed.qbank.preset) ? parsed.qbank.preset : "all",
          openIds: {},
          mcq: {
            ...defaultState.qbank.mcq,
            ...((parsed.qbank && parsed.qbank.mcq) || {}),
            category: validMcqCats.includes(parsed.qbank && parsed.qbank.mcq && parsed.qbank.mcq.category)
              ? parsed.qbank.mcq.category
              : "all",
            mockIds: null,
            mockEndAt: null
          }
        }
      };
    } catch (e) {
      return structuredCloneFallback(defaultState);
    }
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
    } catch (e) {}
  }

  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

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
    return getCoreLessons();
  }

  function getAllInteractiveMcqs() {
    const D = window.STUDY_DATA;
    const extras = (D.extraMcqs || []).map((m) => ({
      ...m,
      sourceLabel: m.tag || "Question Bank"
    }));
    const fromLessons = [];
    getAllLessons().forEach((lesson) => {
      const unitLabel = lesson.kind === "lecture" ? lesson.shortTitle : "Sheets 1–8 (Solved)";
      const cat = lesson.kind === "section" ? "sheets" : "lesson";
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

  // ==================== MY MISTAKES BANK HELPERS ====================
  function ensureMistakesSeeded() {
    if (state.mistakes !== null && typeof state.mistakes === "object") return;
    const seeded = {};
    const now = Date.now();
    getAllLessons().forEach((lesson) => {
      const ansMap = (state.quizAnswers && state.quizAnswers[lesson.id]) || {};
      (lesson.quiz || []).forEach((q, idx) => {
        if (ansMap[idx] !== undefined && ansMap[idx] !== q.correct) {
          seeded[`lq-${lesson.id}-${idx}`] = { lastWrongChoice: ansMap[idx], wrongCount: 1, firstAt: now, lastAt: now };
        }
      });
    });
    const bankAns = state.mcqBankAnswers || {};
    getCoreInteractiveMcqs().forEach((item) => {
      if (bankAns[item.id] !== undefined && bankAns[item.id] !== item.correct) {
        seeded[item.id] = { lastWrongChoice: bankAns[item.id], wrongCount: 1, firstAt: now, lastAt: now };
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

  // ==================== PDF-FIRST EXPORT HELPERS ====================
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
            <span class="pdf-pill" style="background:#7c3aed;color:#fff;">#${idx + 1}</span>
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
      <header class="pdf-hero" style="background:linear-gradient(135deg,#5b21b6,#0f766e)!important;">
        <h1>${escapeHtml(titleEn)}</h1>
        <div class="pdf-ar" dir="rtl">${escapeHtml(titleAr)} (${entries.length} سؤال)</div>
        <div class="pdf-sub">Automata &amp; Complexity AI 311 · Dr. Mahmoud Emam · ${escapeHtml(nowStr)}${filterLabel ? " · " + escapeHtml(filterLabel) : ""} · BY Kerolos Tadros</div>
      </header>
      ${cards}
      <div class="pdf-foot">Automata Study Hub (AI 311) · BY <strong>Kerolos Tadros</strong></div>`;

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
<title>My Automata Mistakes Sheet (AI 311 · ${entries.length} Questions)</title>
<style>
  :root{--bg:#f8fafc;--card:#ffffff;--ink:#0f172a;--muted:#475569;--border:#e2e8f0;--ok-bg:#ecfdf5;--ok-bd:#10b981;--ok-tx:#065f46;--wr-bg:#fef2f2;--wr-bd:#ef4444;--wr-tx:#991b1b;--pri:#7c3aed;}
  body.dark{--bg:#0b1120;--card:#111827;--ink:#f1f5f9;--muted:#94a3b8;--border:#1f2937;--ok-bg:rgba(16,185,129,.14);--ok-tx:#6ee7b7;--wr-bg:rgba(239,68,68,.14);--wr-tx:#fca5a5;}
  *{box-sizing:border-box}
  body{margin:0;padding:18px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:var(--bg);color:var(--ink);line-height:1.55}
  .wrap{max-width:860px;margin:0 auto}
  .hero{background:linear-gradient(135deg,#5b21b6,#0f766e);color:#fff;padding:18px 20px;border-radius:14px;margin-bottom:16px}
  .hero h1{margin:0 0 4px;font-size:1.3rem}
  .hero .ar{font-size:1.05rem;font-weight:700;opacity:.96}
  .hero .sub{font-size:.84rem;opacity:.9;margin-top:6px}
  .bar{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 16px}
  .btn{border:1px solid var(--border);background:var(--card);color:var(--ink);padding:8px 13px;border-radius:9px;font-weight:700;font-size:.85rem;cursor:pointer}
  .btn-pri{background:var(--pri);color:#fff;border-color:var(--pri)}
  .card{background:var(--card);border:1px solid var(--border);border-left:4px solid #7c3aed;border-radius:12px;padding:14px 16px;margin-bottom:14px;break-inside:avoid;page-break-inside:avoid}
  .meta{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px}
  .pill{font-size:.74rem;font-weight:700;padding:2px 8px;border-radius:999px}
  .p-num{background:#7c3aed;color:#fff}
  .p-miss{background:#fef3c7;color:#92400e}
  .p-src{background:#dbeafe;color:#1e40af}
  .p-tag{background:#f3e8ff;color:#6b21a8}
  .peek-btn{margin-inline-start:auto;border:1px solid var(--border);background:transparent;color:var(--muted);padding:2px 8px;border-radius:6px;font-size:.74rem;font-weight:700;cursor:pointer;display:none}
  .q-en{font-weight:700;font-size:.98rem;margin-bottom:5px}
  .q-ar{font-weight:700;font-size:.94rem;color:var(--pri);background:rgba(124,58,237,.06);padding:7px 10px;border-radius:8px;border-right:3px solid var(--pri);margin-bottom:10px}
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
  code{background:rgba(100,116,139,.14);padding:1px 5px;border-radius:4px;font-size:.86em}
  body.hide-ans .peek-btn{display:inline-block}
  body.hide-ans .card:not(.reveal) .opt.is-cor,body.hide-ans .card:not(.reveal) .opt.is-prev{background:transparent;border-color:var(--border);color:var(--ink);font-weight:400}
  body.hide-ans .card:not(.reveal) .opt.is-cor .ol{background:rgba(100,116,139,.14);color:var(--ink)}
  body.hide-ans .card:not(.reveal) .tag-ok,body.hide-ans .card:not(.reveal) .tag-wr,body.hide-ans .card:not(.reveal) .exp{display:none}
  footer{text-align:center;color:var(--muted);font-size:.82rem;margin:20px 0 6px}
  @media print{
    body{background:#fff!important;color:#000!important;padding:0}
    .no-print{display:none!important}
    .hero,.opt.is-cor,.opt.is-prev,.exp,.pill,.q-ar{-webkit-print-color-adjust:exact;print-color-adjust:exact}
    body.hide-ans .opt.is-cor{background:#ecfdf5!important;border-color:#10b981!important;color:#065f46!important;font-weight:700!important}
    body.hide-ans .tag-ok,body.hide-ans .exp{display:block!important}
  }
</style>
</head>
<body>
<div class="wrap">
  <header class="hero">
    <h1>🎯 My Automata Mistakes Review Sheet · ملخص أخطائي قبل الامتحان</h1>
    <div class="ar" dir="rtl">مراجعة سريعة — منهج الأوتوماتا ونظرية التعقيد AI 311 (${entries.length} سؤال)</div>
    <div class="sub">Exported: ${escapeHtml(nowStr)}${filterLabel ? " · Filter: " + escapeHtml(filterLabel) : ""} · Works 100% Offline</div>
  </header>
  <div class="bar no-print">
    <button class="btn btn-pri" type="button" onclick="window.print()">🖨️ Print / Save as PDF · حفظ PDF</button>
    <button class="btn" type="button" onclick="document.body.classList.toggle('hide-ans')">🙈 Toggle Hide Answers · إخفاء الإجابات</button>
    <button class="btn" type="button" onclick="document.body.classList.toggle('dark')">🌙 Dark / Light</button>
  </div>
  ${cards}
  <footer>Automata Study Hub (AI 311) · BY <strong>Kerolos Tadros</strong></footer>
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

  // ==================== SIDEBAR ====================
  function renderSidebar() {
    const D = window.STUDY_DATA;
    const stats = getProgressStats();

    document.getElementById("sidebar-progress-pct").textContent = stats.pct + "%";
    document.getElementById("sidebar-progress-bar").style.width = stats.pct + "%";
    document.getElementById("sidebar-progress-count").innerHTML =
      `${stats.done} / ${stats.total} completed · تم إنجاز ${stats.done} من ${stats.total}` +
      `<div style="font-size:0.7rem;color:var(--success);margin-top:3px;font-weight:600;">💾 Saved on this device · محفوظ على جهازك</div>`;

    document.getElementById("nav-qbank-count").textContent = D.questionBank.length + getCoreInteractiveMcqs().length;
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

    document.getElementById("nav-lectures").innerHTML = D.lectures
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

    document.getElementById("nav-sections").innerHTML = D.sections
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
      if (["home", "planner", "exampack", "exams", "mistakes", "flashcards", "cheatsheet", "tools"].includes(r)) {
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

  // ==================== CLASSIFIERS FOR EXAM PACK ====================
  function isPastExamItem(item) {
    return /Midterm|Final|Assignment|Practice/i.test(item.examGroup || "");
  }
  function isAlgoItem(item) {
    return /Subset|NFA|RE ↔ FA|State Elimination|FA ⇔ RG|PDA|Conversion/i.test((item.lecture || "") + " " + (item.type || "") + " " + (item.topic || ""));
  }
  function isPdaItem(item) {
    return /PDA|NPDA|Stack|Palindrome|a\^n b\^n/i.test((item.lecture || "") + " " + (item.topic || ""));
  }
  function isSheetItem(item) {
    return /^sh\d+-/.test(item.id || "") || /^Sheet/i.test(item.source || "");
  }
  function isFinalFocusItem(item) {
    return isPastExamItem(item) || isAlgoItem(item) || isPdaItem(item) || /Recording/i.test(item.examGroup || "");
  }
  function isFinalFocusMcq(item) {
    return item.category === "practice" || item.category === "recording" || item.category === "past-exam" || item.level === "hard" || item.level === "trap";
  }

  function getExamPackSets() {
    const D = window.STUDY_DATA;
    const core = D.questionBank;
    const pastExams = core.filter(isPastExamItem);
    const algoAll = core.filter(isAlgoItem);
    const sheetsAll = core.filter(isSheetItem);
    const finalAll = core.filter(isFinalFocusItem);
    const seen = new Set();
    const allUnique = [];
    [...pastExams, ...algoAll, ...finalAll, ...sheetsAll, ...core].forEach((q) => {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        allUnique.push(q);
      }
    });
    return { pastExams, algoAll, sheetsAll, finalAll, allUnique };
  }

  // ==================== VIEW 1: HOME ====================
  function renderHome() {
    const D = window.STUDY_DATA;
    const stats = getProgressStats();
    const totalQuizCount = getCoreLessons().reduce((acc, l) => acc + (l.quiz ? l.quiz.length : 0), 0);
    const coreQbCount = D.questionBank.length;
    const coreMcqCount = getCoreInteractiveMcqs().length;
    const epSets = getExamPackSets();

    document.getElementById("topbar-title").textContent = "Home · Automata AI 311";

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
        item.title, item.titleAr, item.summary, item.summaryAr,
        ...(item.tags || []), ...(item.sources || []),
        ...(item.blocks || []).map((b) => (b.title || "") + " " + (b.titleAr || "") + " " + (b.en || "") + " " + (b.ar || ""))
      ].join(" ").toLowerCase();
      return hay.includes(q);
    }

    const filteredLectures = D.lectures.filter(matchLesson);
    const filteredSections = D.sections.filter(matchLesson);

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
          ${qHits.map((h) => `<button class="search-hit-item" data-jump-q="${escapeHtml(h.id)}" type="button"><span><strong>${escapeHtml(h.source)}</strong> — ${escapeHtml(h.shortLabel)}</span><span class="badge badge-purple">Q-Bank</span></button>`).join("")}
          ${cHits.map((c) => `<button class="search-hit-item" data-jump-cheat="${escapeHtml(c.id)}" type="button"><span><strong>${escapeHtml(c.title)}</strong></span><span class="badge badge-teal">Cheatsheet</span></button>`).join("")}
        </div>`;
      }
    }

    function renderCard(item) {
      const done = !!state.completed[item.id];
      const bm = !!(state.bookmarks && state.bookmarks[item.id]);
      const ansMap = state.quizAnswers[item.id] || {};
      const qTotal = (item.quiz || []).length;
      const qDone = Object.keys(ansMap).length;
      const badgeCls = item.kind === "lecture" ? "badge-purple" : "badge-teal";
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
            <span>❓ ${qDone}/${qTotal} quiz · ${item.kind === "lecture" ? "🎙️ Audio Notes" : "📝 Solved"}</span>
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
        <div class="hero-eyebrow">⚙️ Menoufia University · Faculty of AI · AI 311 · Dr. Mahmoud Emam</div>
        <h1 class="en-block">Automata &amp; Complexity Theory — Interactive Study Hub</h1>
        <div class="ar-block" style="font-size:1.35rem;font-weight:800;">منصة مذاكرة الأوتوماتا ونظرية التعقيد — شرح كامل ومبسط لمنهج د. محمود إمام</div>
        <p class="hero-sub en-block">Complete bilingual hub for Dr. Mahmoud Emam's AI 311 syllabus: Lectures 1–9 + ALL 8 Audio Recordings (timestamps &amp; board traps), ALL 8 Official Sheets fully solved, Midterm 1, Official 30-Q Practice Sheet, 12 crisp Vector SVGs &amp; 4 live Automata Simulators. <strong>Note: Turing Machines = Read-Only (Excluded from Final per Lec 9 audio [83:35])!</strong></p>
        <p class="ar-block" style="opacity:0.94;font-size:0.93rem;">شرح شامل ومبسط لكل محاضرات د. محمود إمام (محاضرات 1–9 مع تفريغ كل الريكوردات الـ 8 ونصائح الامتحان) + حل الشيتات الـ 8 كاملة + امتحان ميدتيرم 1 + الـ Practice Sheet (30 سؤال) + 12 رسمة فيكتور + 4 محاكيات تفاعلية. <strong>ملحوظة مؤكدة من ريكورد م9 [83:35]: محاضرة Turing Machine للـ Read Only ومش داخلة في الفاينال!</strong></p>

        <div class="hero-progress-wrap">
          <div class="hero-progress-row">
            <span>
              <strong class="en-inline">Overall Study Progress: ${stats.done} / ${stats.total} units (${stats.pct}%)</strong>
              <strong class="ar-inline" dir="rtl">التقدم الكلي في المذاكرة: ${stats.done} من ${stats.total} (${stats.pct}%)</strong>
            </span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${nextTodo ? `<button class="btn btn-sm" style="background:var(--success);color:#fff;font-weight:800;" data-route-btn="lesson:${nextTodo.id}" type="button">▶ Continue: ${escapeHtml(nextTodo.shortTitle.split(":")[0])}</button>` : ""}
              <button class="btn btn-sm" style="background:linear-gradient(135deg,#d97706,#ea580c);color:#fff;font-weight:800;" data-route-btn="planner" type="button">📅 Smart Study Planner · جدول المتراكم</button>
              <button class="btn btn-sm" style="background:#fff;color:var(--primary-dark);font-weight:800;" data-route-btn="exampack" type="button">📚 Final Blueprint + Sheets Pack · تجميعة الامتحان</button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;" data-route-btn="exams" type="button">📝 Question Bank (${coreQbCount + coreMcqCount})</button>
              <button class="btn btn-sm" style="background:${getActiveMistakeItems().length ? "linear-gradient(135deg,#dc2626,#ea580c)" : "rgba(16,185,129,0.85)"};color:#fff;font-weight:800;" data-route-btn="mistakes" type="button">🎯 My Mistakes (${getActiveMistakeItems().length}) · أخطائي</button>
              <button class="btn btn-sm" style="background:rgba(124,58,237,0.92);color:#fff;font-weight:700;" data-route-btn="flashcards" type="button">🃏 Flashcards (${(D.flashcards || []).length}) · بطاقات حفظ</button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;" data-route-btn="cheatsheet" type="button">⚡ Cheatsheet</button>
              <button class="btn btn-sm" style="background:rgba(13,148,136,0.9);color:#fff;" data-route-btn="tools" type="button">🧮 4 Simulators · محاكيات</button>
              <button class="btn btn-sm" id="export-progress-btn" style="background:rgba(15,23,42,0.3);color:#fff;" type="button">💾 Export</button>
              <button class="btn btn-sm" id="import-progress-btn" style="background:rgba(15,23,42,0.3);color:#fff;" type="button">📥 Import</button>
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
          <div class="stat-label"><span class="en-block">Lecture Units Done</span><span class="ar-block">المحاضرات المكتملة</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--teal);">${stats.doneSec} / ${stats.totalSec}</div>
          <div class="stat-label"><span class="en-block">Official Sheets Done</span><span class="ar-block">الشيتات المحلولة</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--purple);">${coreQbCount} + ${coreMcqCount}</div>
          <div class="stat-label"><span class="en-block">Written + Interactive MCQs</span><span class="ar-block">مسائل محلولة + اختياري</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--success);">${stats.quizCorrect} / ${totalQuizCount}</div>
          <div class="stat-label"><span class="en-block">Lesson Quizzes Correct</span><span class="ar-block">إجابات مراجعة الدروس</span></div>
        </div>
      </section>

      <section class="exampack-home-strip">
        <div class="exampack-home-head">
          <div>
            <div class="en-block" style="font-weight:800;font-size:1rem;">📚 Final Exam Blueprint (Dr. Emam's Exact Format) + Midterm 1 + All 8 Solved Sheets</div>
            <div class="ar-block" style="font-weight:800;font-size:0.95rem;color:var(--purple);">🔥 تجميعة ليلة الامتحان الشاملة — خريطة الفاينال (من ريكورد م9!) + ميدتيرم 1 + كل خوارزميات التحويل + كل الشيتات الـ 8</div>
          </div>
          <button class="btn btn-primary btn-sm" data-route-btn="exampack" type="button">📚 Open Full Pack · افتح التجميعة الكاملة →</button>
        </div>
        <div class="exampack-home-pills">
          <button class="exampack-pill-card" style="border:2px solid var(--primary);background:linear-gradient(135deg,rgba(124,58,237,0.09),rgba(13,148,136,0.09));" data-open-pack="final" type="button">
            <strong>🎯 Final Exam Blueprint (${epSets.finalAll.length} Qs)</strong>
            <span>🔥 شكل السؤال المقالي المضمون (5–6 أجزاء) + شروط PDA + إلغاء Turing Machine!</span>
          </button>
          <button class="exampack-pill-card" data-open-pack="exams" type="button">
            <strong>📝 Midterm 1 &amp; Assignments (${epSets.pastExams.length} Qs)</strong>
            <span>امتحان ميدتيرم 1 بالكامل + كل Assignments #1–#10 محلولة</span>
          </button>
          <button class="exampack-pill-card exampack-dh-card" data-open-pack="algo" type="button">
            <strong>🔄 Core Algorithms &amp; Conversions (${epSets.algoAll.length} Qs)</strong>
            <span>🔥 NFA/NFA-λ→DFA (بالجدول!) + RE↔FA (State Elimination) + FA⇔RG + NPDA</span>
          </button>
          <button class="exampack-pill-card" data-open-pack="sheets" type="button">
            <strong>📄 All 8 Official Sheets (${epSets.sheetsAll.length} Cards)</strong>
            <span>كل مسائل شيت 1 لحد شيت 8 محلولة بالتفصيل وتنبيهات الأخطاء المطبعية</span>
          </button>
        </div>
      </section>

      <section class="search-panel">
        <div class="search-input-wrap">
          <span class="search-icon">🔍</span>
          <input id="home-search-input" class="search-input" type="search"
            value="${escapeHtml(state.homeSearch)}"
            placeholder="Search DFA, NFA-λ, Subset Construction, State Elimination, Chomsky, CFG, NPDA, Sheet 1–8... | ابحث في المنهج..." />
          ${state.homeSearch ? `<button id="home-search-clear" class="search-clear" type="button" aria-label="Clear search">✕</button>` : ""}
        </div>
        <div class="filter-pills">
          ${[
            ["all", `All (${stats.total}) · الكل`],
            ["lectures", `📚 Lectures (${stats.totalLec}) · المحاضرات`],
            ["sections", `📝 Official Sheets (${stats.totalSec}) · الشيتات`],
            ["bookmarked", `🔖 Bookmarked (${bookmarkedCount}) · المحفوظة`],
            ["remaining", "⏳ Remaining · المتبقي"],
            ["completed", "✓ Completed · المكتمل"]
          ].map(([val, lbl]) => `<button class="pill-btn ${filter === val ? "active" : ""}" data-home-filter="${val}" type="button">${lbl}</button>`).join("")}
        </div>
        ${extraHitsHtml}
      </section>

      ${
        filteredLectures.length
          ? `<div class="section-heading">
              <h2><span class="en-inline">📚 Lectures 1–9 (${stats.totalLec} Units + All 8 Audio Recordings)</span> <span class="ar-inline" dir="rtl">المحاضرات بتفريغ الريكوردات</span></h2>
              <span style="font-size:0.84rem;color:var(--text-soft);">Dr. Mahmoud Emam · AI 311 · Turing Machines Excluded (Read-Only)</span>
            </div>
            <div class="cards-grid">${filteredLectures.map(renderCard).join("")}</div>`
          : ""
      }

      ${
        filteredSections.length
          ? `<div class="section-heading">
              <h2><span class="en-inline">📝 Official Sheets (Sheet 1 – Sheet 8 · Fully Solved)</span> <span class="ar-inline" dir="rtl">الشيتات الرسمية الثمانية محلولة بالكامل</span></h2>
              <span style="font-size:0.84rem;color:var(--text-soft);">Eng. Heba / Eng. Sara Sections · Every Diagram &amp; Errata Checked</span>
            </div>
            <div class="cards-grid">${filteredSections.map(renderCard).join("")}</div>`
          : ""
      }

      ${
        !filteredLectures.length && !filteredSections.length
          ? `<div class="empty-state">
              <div class="en-block">No matching lessons found for "${escapeHtml(state.homeSearch)}".</div>
              <div class="ar-block">لا توجد محاضرات أو شيتات مطابقة لبحثك.</div>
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
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
      });
    }
    document.getElementById("home-search-clear")?.addEventListener("click", () => { state.homeSearch = ""; renderHome(); });
    document.querySelectorAll("[data-home-filter]").forEach((btn) => {
      btn.addEventListener("click", () => { state.homeFilter = btn.dataset.homeFilter; renderHome(); });
    });
    document.querySelectorAll("[data-open-lesson]").forEach((card) => {
      const open = () => navigate("lesson:" + card.dataset.openLesson);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    document.querySelectorAll("[data-route-btn]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.routeBtn));
    });
    document.querySelectorAll("[data-open-pack]").forEach((btn) => {
      btn.addEventListener("click", () => { state.exampack.tab = btn.dataset.openPack; state.exampack.search = ""; navigate("exampack"); });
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
        setTimeout(() => document.getElementById("q-" + qid)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      });
    });
    document.querySelectorAll("[data-jump-cheat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.jumpCheat;
        navigate("cheatsheet", false);
        setTimeout(() => document.getElementById("cheat-" + targetId)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      });
    });
    document.getElementById("export-progress-btn")?.addEventListener("click", () => {
      try {
        const payload = JSON.stringify({
          app: STORAGE_KEY, exportedAt: new Date().toISOString(),
          theme: state.theme, lang: state.lang, completed: state.completed,
          bookmarks: state.bookmarks || {}, quizAnswers: state.quizAnswers,
          mcqBankAnswers: state.mcqBankAnswers, solvedProblems: state.solvedProblems || {},
          mistakes: state.mistakes || {}, flashcards: state.flashcards || {},
          planner: state.planner || structuredCloneFallback(defaultState.planner)
        }, null, 2);
        const blob = new Blob([payload], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = "automata-ai311-progress-backup.json";
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } catch (err) { alert("Could not export backup on this browser."); }
    });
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
            if (data.completed) state.completed = data.completed;
            if (data.bookmarks) state.bookmarks = data.bookmarks;
            if (data.quizAnswers) state.quizAnswers = data.quizAnswers;
            if (data.mcqBankAnswers) state.mcqBankAnswers = data.mcqBankAnswers;
            if (data.solvedProblems) state.solvedProblems = data.solvedProblems;
            if (data.mistakes) state.mistakes = data.mistakes;
            else { state.mistakes = null; ensureMistakesSeeded(); }
            if (data.flashcards) state.flashcards = data.flashcards;
            if (data.planner && typeof data.planner === "object") {
              state.planner = { ...structuredCloneFallback(defaultState.planner), ...data.planner };
            }
            if (data.theme === "dark" || data.theme === "light") state.theme = data.theme;
            if (["both", "en", "ar"].includes(data.lang)) state.lang = data.lang;
            saveState(); applyTheme(); applyLang(); renderSidebar(); renderHome();
            alert("Progress restored successfully! · تم استرجاع تقدمك بنجاح!");
          } catch (err) { alert("Invalid backup JSON file. · ملف النسخة الاحتياطية غير صالح."); }
        };
        reader.readAsText(file);
        importInput.value = "";
      });
    }
    document.getElementById("reset-progress-btn")?.addEventListener("click", () => {
      if (confirm("Reset all Automata AI 311 progress on this device?\nهل تريد إعادة تعيين كل تقدمك في مادة الأوتوماتا على هذا الجهاز؟")) {
        state.completed = {}; state.bookmarks = {}; state.quizAnswers = {};
        state.mcqBankAnswers = {}; state.solvedProblems = {}; state.mistakes = {}; state.flashcards = {};
        state.planner = structuredCloneFallback(defaultState.planner);
        plannerSessionKept.clear();
        if (state.mistakesView) state.mistakesView.retryAnswers = {};
        saveState(); renderSidebar(); renderHome();
      }
    });
  }

  // ==================== VIEW 2: LESSON / SHEET DETAIL ====================
  function renderLesson(lessonId) {
    const lesson = getLessonById(lessonId);
    if (!lesson) { navigate("home"); return; }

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
          extra += `<div class="bullet-list">${b.points.map((p) => `
              <div class="bullet-card">
                ${p.head ? `<div class="bullet-card-title">${formatRich(p.head)}</div>` : ""}
                <div class="bilingual-pair">
                  <div class="en-block">${formatRich(p.en)}</div>
                  <div class="ar-block">${formatRich(p.ar)}</div>
                </div>
              </div>`).join("")}</div>`;
        }
        if (b.formulas && b.formulas.length) {
          extra += b.formulas.map((f) => `
              <div class="formula-box">
                ${f.label ? `<div class="formula-label">${escapeHtml(f.label)}</div>` : ""}
                <div class="math-line">${formatRich(f.html)}</div>
                ${f.ar ? `<div class="ar-block" style="margin-top:8px;font-size:0.88rem;color:var(--text-muted);">${formatRich(f.ar)}</div>` : ""}
              </div>`).join("");
        }
        if (b.table) {
          extra += `<div class="table-wrap"><table class="study-table">
            <thead><tr>${b.table.headers.map((h) => `<th>${formatRich(h)}</th>`).join("")}</tr></thead>
            <tbody>${b.table.rows.map((r) => `<tr>${r.map((c) => `<td>${formatRich(c)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>`;
        }
        if (b.diagram) {
          extra += `<div class="diagram-box">
            ${b.diagram.svg}
            ${b.diagram.caption ? `<div class="diagram-caption">${formatRich(b.diagram.caption)}</div>` : ""}
          </div>`;
        }
        if (b.callout) {
          const cls = b.callout.type === "warn" ? "callout-warn" : b.callout.type === "exam" ? "callout-exam" : "callout-tip";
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
            ${b.en || b.ar ? `<div class="bilingual-pair">${b.en ? `<div class="en-block">${formatRich(b.en)}</div>` : ""}${b.ar ? `<div class="ar-block">${formatRich(b.ar)}</div>` : ""}</div>` : ""}
            ${extra}
          </section>`;
      })
      .join("");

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
          ${quizList.map((q, qIdx) => {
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
                  ${q.options.map((opt, oIdx) => {
                    let cls = "";
                    if (isAnswered) {
                      if (oIdx === q.correct) cls = "correct";
                      else if (oIdx === chosen) cls = "wrong";
                    }
                    return `<button class="quiz-opt ${cls}" type="button" data-q="${qIdx}" data-opt="${oIdx}" ${isAnswered ? "disabled" : ""}>
                        <span class="quiz-opt-letter">${letters[oIdx] || oIdx + 1}</span>
                        <span>${formatRich(opt)}</span>
                      </button>`;
                  }).join("")}
                </div>
                <div class="quiz-feedback ${isAnswered ? "show " + (isRight ? "is-correct" : "is-wrong") : ""}">
                  <div class="quiz-feedback-status">${isRight ? "✓ Correct! · إجابة صحيحة!" : `✕ Correct answer is (${letters[q.correct]}). · الإجابة الصحيحة هي (${letters[q.correct]}).`}</div>
                  <div class="bilingual-pair">
                    <div class="en-block">${formatRich(q.expEn)}</div>
                    <div class="ar-block">${formatRich(q.expAr)}</div>
                  </div>
                </div>
              </div>`;
          }).join("")}
        </section>`
      : "";

    const isBookmarked = !!(state.bookmarks && state.bookmarks[lesson.id]);
    const main = document.getElementById("main-content");
    main.innerHTML = `
      <header class="lesson-header">
        <div class="lesson-header-top">
          <div style="flex:1;min-width:240px;">
            <span class="badge ${lesson.kind === "lecture" ? "badge-purple" : "badge-teal"}">${escapeHtml(lesson.badge)}</span>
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
        ${lesson.sources && lesson.sources.length ? `<div class="source-files"><span style="font-size:0.75rem;color:var(--text-soft);align-self:center;">Sources:</span>${lesson.sources.map((s) => `<span class="file-chip">${escapeHtml(s)}</span>`).join("")}</div>` : ""}
      </header>

      ${blocksHtml}
      ${quizHtml}

      <div class="lesson-pager">
        <div>${prevLesson ? `<button class="btn btn-outline" data-goto="${prevLesson.id}" type="button">← ${escapeHtml(prevLesson.shortTitle)}</button>` : `<button class="btn btn-outline" data-goto-home="1" type="button">← Home</button>`}</div>
        <button id="toggle-complete-bottom" class="btn btn-complete ${done ? "done" : ""}" type="button">${done ? "✓ Completed · تم المذاكرة" : "○ Mark as Completed · تحديد كمكتمل"}</button>
        <div>${nextLesson ? `<button class="btn btn-primary" data-goto="${nextLesson.id}" type="button">${escapeHtml(nextLesson.shortTitle)} →</button>` : `<button class="btn btn-primary" data-goto-exams="1" type="button">Past Exams &amp; Q-Bank →</button>`}</div>
      </div>
    `;

    const toggleDone = () => {
      if (state.completed[lesson.id]) delete state.completed[lesson.id];
      else state.completed[lesson.id] = true;
      saveState(); renderSidebar(); renderLesson(lesson.id);
    };
    document.getElementById("toggle-complete-btn")?.addEventListener("click", toggleDone);
    document.getElementById("toggle-complete-bottom")?.addEventListener("click", toggleDone);
    document.getElementById("toggle-bookmark-btn")?.addEventListener("click", () => {
      if (!state.bookmarks) state.bookmarks = {};
      if (state.bookmarks[lesson.id]) delete state.bookmarks[lesson.id];
      else state.bookmarks[lesson.id] = true;
      saveState(); renderSidebar(); renderLesson(lesson.id);
    });
    document.getElementById("lesson-pdf-btn")?.addEventListener("click", () => triggerPagePdf(`Automata-AI311-${lesson.id.toUpperCase()}`));
    document.getElementById("jump-to-quiz-btn")?.addEventListener("click", () => document.getElementById("lesson-quiz")?.scrollIntoView({ behavior: "smooth" }));

    document.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.dataset.q);
        const oIdx = Number(btn.dataset.opt);
        if (!state.quizAnswers[lesson.id]) state.quizAnswers[lesson.id] = {};
        if (state.quizAnswers[lesson.id][qIdx] !== undefined) return;
        state.quizAnswers[lesson.id][qIdx] = oIdx;
        saveState();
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
          : `✕ Correct answer is (${letters[q.correct]}). · الإجابة الصحيحة هي (${letters[q.correct]}). [🎯 Saved to My Mistakes]`;
        const curMap = state.quizAnswers[lesson.id];
        const newCorrect = quizList.filter((qq, i) => curMap[i] === qq.correct).length;
        const pill = document.getElementById("quiz-score-pill");
        if (pill) pill.textContent = `Score: ${newCorrect} / ${quizList.length} (${Object.keys(curMap).length} answered)`;
      });
    });

    document.getElementById("quiz-reset-btn")?.addEventListener("click", () => {
      delete state.quizAnswers[lesson.id];
      saveState(); renderLesson(lesson.id);
      setTimeout(() => document.getElementById("lesson-quiz")?.scrollIntoView({ behavior: "smooth" }), 40);
    });
    document.querySelectorAll("[data-goto]").forEach((btn) => btn.addEventListener("click", () => navigate("lesson:" + btn.dataset.goto)));
    document.querySelectorAll("[data-goto-home]").forEach((btn) => btn.addEventListener("click", () => navigate("home")));
    document.querySelectorAll("[data-goto-exams]").forEach((btn) => btn.addEventListener("click", () => navigate("exams")));
  }

  // ==================== VIEW 2.5: EXAMS + SHEETS + BLUEPRINT PACK ====================
  function renderExamPack() {
    const D = window.STUDY_DATA;
    const ep = state.exampack;
    const { pastExams, algoAll, sheetsAll, finalAll, allUnique } = getExamPackSets();
    document.getElementById("topbar-title").textContent = "📚 Final Blueprint + Exams & Sheets Pack";

    const sq = ep.search.trim().toLowerCase();
    const matchSearch = (q) => {
      if (!sq) return true;
      return [q.source, q.examGroup, q.lecture, q.type, q.topic, q.shortLabel, q.question, q.questionAr, q.answer, q.answerAr]
        .join(" ").toLowerCase().includes(sq);
    };

    const renderPackCard = (q, numBadge) => {
      const isOpen = !!ep.openIds[q.id];
      const isSolved = !!(state.solvedProblems && state.solvedProblems[q.id]);
      const highlight = isAlgoItem(q) || isPdaItem(q);
      return `
        <article class="q-card ${highlight ? "pack-dh-card" : ""}" id="ep-${escapeHtml(q.id)}" ${isSolved ? 'style="border-color:var(--success);"' : ""}>
          <div class="q-card-badges">
            ${numBadge ? `<span class="badge ${highlight ? "badge-warn" : "badge-purple"}">${escapeHtml(numBadge)}</span>` : ""}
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
            ${q.note ? `<div class="callout callout-warn" style="margin-top:12px;margin-bottom:0;"><div class="callout-title">⚠️ Exam / Errata Alert · تنبيه هام للامتحان</div><div class="bilingual-pair"><div class="en-block">${formatRich(q.note.en)}</div><div class="ar-block">${formatRich(q.note.ar)}</div></div></div>` : ""}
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

    const fb = D.finalBlueprint;
    const finalBannerHtml = fb
      ? `<div class="content-section" style="border:2px solid var(--primary);background:linear-gradient(135deg,rgba(124,58,237,0.06),rgba(13,148,136,0.06));margin-bottom:20px;">
          <div class="content-section-head">
            <h2 class="en-block">${escapeHtml(fb.titleEn)}</h2>
            <div class="ar-block">${escapeHtml(fb.titleAr)}</div>
          </div>
          <div class="calc-kpi-row" style="margin-bottom:14px;">
            ${fb.expectedEssays.map((es) => `<button class="calc-kpi" style="text-align:left;cursor:pointer;" data-ep-jump-lesson="${escapeHtml(es.lessonId)}" type="button">
              <small>Exam Pillar #${es.num}</small>
              <div style="font-size:0.86rem;font-weight:800;color:var(--primary);margin-top:3px;">${escapeHtml(es.titleEn)}</div>
              <div class="ar-block" style="font-size:0.78rem;color:var(--teal);margin-top:3px;">${escapeHtml(es.titleAr)}</div>
            </button>`).join("")}
          </div>
          <div class="callout callout-exam" style="margin:10px 0;">
            <div class="callout-title">🎙️ Verified from Dr. Mahmoud Emam's Audio Recordings (Lec 1, 5, 7, 9)</div>
            <div class="bilingual-pair">
              <div class="en-block">${formatRich(fb.audioNoteEn)}</div>
              <div class="ar-block">${formatRich(fb.audioNoteAr)}</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;" class="no-print">
            <button class="btn btn-primary btn-sm" data-ep-jump-route="tools" type="button">🧮 Open 4 Automata Simulators</button>
            <button class="btn btn-outline btn-sm" data-ep-jump-final-mcq="true" type="button">✅ Practice Official 30-Q Sheet &amp; Exam MCQs</button>
            <button class="btn btn-outline btn-sm" data-ep-jump-route="cheatsheet" type="button">⚡ Quick Cheatsheet</button>
          </div>
        </div>`
      : "";

    let visibleCards = [];
    let bodyHtml = "";

    if (ep.tab === "final") {
      visibleCards = finalAll.filter(matchSearch);
      bodyHtml =
        finalBannerHtml +
        renderGroupSection("ep-f-mid", "📝 Actual Midterm 1 (10/08/2026) &amp; Essay Blueprint", "📝 امتحان ميدتيرم 1 الفعلي + نموذج السؤال المقالي للفاينال (م9)", "", finalAll.filter((q) => /Midterm|Essay Blueprint|Assignment #10/i.test(q.source + " " + q.examGroup))) +
        renderGroupSection("ep-f-algo", "🔄 Core Conversion Algorithms (NFA/NFA-λ→DFA · RE↔FA · FA⇔RG)", "🔄 خوارزميات التحويل الأساسية (مضمونة في الامتحان)", "", finalAll.filter((q) => isAlgoItem(q) && !isPdaItem(q))) +
        renderGroupSection("ep-f-pda", "📚 Context-Free Grammars &amp; Pushdown Automata (NPDA)", "📚 القواعد الخالية من السياق والـ Pushdown Automata", "", finalAll.filter(isPdaItem));
    } else if (ep.tab === "exams") {
      visibleCards = pastExams.filter(matchSearch);
      bodyHtml =
        renderGroupSection("ep-e-m1", "📝 Midterm 1 (10/08/2026 · Dr. Mahmoud Emam — 15 Marks)", "📝 امتحان ميدتيرم 1 الفعلي (كل الـ 4 أسئلة محلولة بالرسومات)", "", pastExams.filter((q) => /Midterm 1/i.test(q.examGroup))) +
        renderGroupSection("ep-e-asg", "📘 Official Lecture Assignments (#1 – #10)", "📘 تمارين وأسايمنت المحاضرات (#1 إلى #10)", "", pastExams.filter((q) => /Assignment/i.test(q.examGroup)));
    } else if (ep.tab === "algo") {
      visibleCards = algoAll.filter(matchSearch);
      bodyHtml =
        renderGroupSection("ep-a-sub", "🔄 Subset Construction (NFA &amp; NFA-λ → DFA)", "🔄 التحويل من NFA و NFA-λ إلى DFA (طريقة الجدول المفضلة للدكتور)", "", algoAll.filter((q) => /Subset|NFA/i.test(q.lecture + " " + q.topic))) +
        renderGroupSection("ep-a-re", "⚡ Regular Expressions ↔ Finite Automata (Top-Down &amp; State Elimination)", "⚡ التحويل بين التعبيرات المنتظمة والآلات المحدودة", "", algoAll.filter((q) => /RE ↔ FA|State Elimination|Regular Expression/i.test(q.lecture + " " + q.topic))) +
        renderGroupSection("ep-a-rg", "🌳 Grammars, FA ⇔ RG, Parse Trees &amp; NPDA Design", "🌳 القواعد والتحويل FA⇔RG وشجر الاشتقاق وتصميم الـ PDA", "", algoAll.filter((q) => /Grammar|PDA|NPDA|CFG/i.test(q.lecture + " " + q.topic)));
    } else if (ep.tab === "sheets") {
      visibleCards = sheetsAll.filter(matchSearch);
      bodyHtml = [1, 2, 3, 4, 5, 6, 7, 8]
        .map((n) => renderGroupSection(`ep-sh-${n}`, `📄 Official Sheet ${n}`, `📄 حل شيت ${n} بالكامل`, "", sheetsAll.filter((q) => q.examGroup === `Sheet ${n}`)))
        .join("");
    } else {
      visibleCards = allUnique.filter(matchSearch);
      bodyHtml =
        finalBannerHtml +
        renderGroupSection("ep-all-m1", "📝 Midterm 1 &amp; Final Essay Blueprint", "📝 ميدتيرم 1 + شكل سؤال الفاينال المقالي", "", pastExams) +
        renderGroupSection("ep-all-rec", "🎙️ Doctor's Recording Board Examples &amp; Bonus Tricks", "🎙️ مسائل السبورة وأفكار البونص من الريكوردات", "", allUnique.filter((q) => /Recording/i.test(q.examGroup))) +
        renderGroupSection("ep-all-sh", "📄 Official Sheets 1–8 (Complete Solved Archive)", "📄 أرشيف الشيتات الـ 8 المحلولة بالكامل", "", sheetsAll);
    }

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <header class="lesson-header" style="border-top:4px solid var(--purple);">
        <div class="lesson-header-top">
          <div style="flex:1;min-width:240px;">
            <span class="badge badge-purple">📚 Unified Revision Pack · تجميعة ليلة الامتحان</span>
            <h1 class="en-block">Automata AI 311 Master Pack: Final Blueprint + Midterm 1 + All 8 Sheets (${allUnique.length} Cards)</h1>
            <div class="lesson-ar-title ar-block">تجميعة المراجعة الشاملة: خريطة الفاينال + ميدتيرم 1 + كل خوارزميات التحويل + كل الشيتات الـ 8</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;" class="no-print">
            <button class="btn btn-primary btn-sm" id="ep-print-btn" type="button">📥 Save PDF · حفظ PDF</button>
          </div>
        </div>
      </header>

      <section class="search-panel no-print">
        <div class="search-input-wrap">
          <span class="search-icon">🔍</span>
          <input id="ep-search-input" class="search-input" type="search" value="${escapeHtml(ep.search)}"
            placeholder="Filter pack (Midterm, ab, bb, Subset, λ-closure, State Elimination, CFG, PDA, Palindrome...) | ابحث داخل التجميعة..." />
        </div>
        <div class="filter-pills">
          ${[
            ["final", `🎯 Final Blueprint (${finalAll.length}) · خريطة الفاينال`],
            ["all", `🔥 All Combined (${allUnique.length}) · الكل مجمّع`],
            ["exams", `📝 Midterm 1 & Assignments (${pastExams.length})`],
            ["algo", `🔄 Core Algorithms & PDA (${algoAll.length})`],
            ["sheets", `📄 Official Sheets 1–8 (${sheetsAll.length})`]
          ].map(([val, lbl]) => `<button class="pill-btn ${ep.tab === val ? "active" : ""}" data-ep-tab="${val}" type="button">${lbl}</button>`).join("")}
        </div>
      </section>

      <div class="qbank-toolbar no-print">
        <div style="font-size:0.88rem;font-weight:700;color:var(--text-muted);display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span>Showing <strong style="color:var(--primary);">${visibleCards.length}</strong> solved problem cards</span>
          <span class="badge badge-green">✓ Solved: ${visibleCards.filter((q) => state.solvedProblems && state.solvedProblems[q.id]).length} / ${visibleCards.length}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="ep-expand-all" class="btn btn-outline btn-sm" type="button">👁 Show All Solutions</button>
          <button id="ep-collapse-all" class="btn btn-outline btn-sm" type="button">🙈 Hide All (Self-Test)</button>
          ${ep.search ? `<button id="ep-clear-search" class="btn btn-outline btn-sm" type="button">↺ Clear Search</button>` : ""}
        </div>
      </div>

      ${visibleCards.length ? bodyHtml : `<div class="empty-state"><div class="en-block">No matching problems found for "${escapeHtml(ep.search)}".</div><div class="ar-block">لا توجد مسائل مطابقة للبحث.</div></div>`}
    `;

    document.getElementById("ep-print-btn")?.addEventListener("click", () => triggerPagePdf(`Automata-AI311-Exam-Pack-${ep.tab}`));
    const epSearch = document.getElementById("ep-search-input");
    if (epSearch) {
      epSearch.addEventListener("input", (e) => {
        state.exampack.search = e.target.value;
        const pos = e.target.selectionStart;
        renderExamPack();
        const fresh = document.getElementById("ep-search-input");
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
      });
    }
    document.getElementById("ep-clear-search")?.addEventListener("click", () => { state.exampack.search = ""; renderExamPack(); });
    document.querySelectorAll("[data-ep-tab]").forEach((btn) => btn.addEventListener("click", () => { state.exampack.tab = btn.dataset.epTab; saveState(); renderExamPack(); }));
    document.querySelectorAll("[data-ep-jump-lesson]").forEach((btn) => btn.addEventListener("click", () => navigate("lesson:" + btn.dataset.epJumpLesson)));
    document.querySelectorAll("[data-ep-jump-route]").forEach((btn) => btn.addEventListener("click", () => navigate(btn.dataset.epJumpRoute)));
    document.querySelectorAll("[data-ep-jump-final-mcq]").forEach((btn) => btn.addEventListener("click", () => {
      state.qbank.tab = "mcq"; state.qbank.mcq.category = "practice"; state.qbank.mcq.unit = "all"; state.qbank.mcq.mockIds = null; navigate("exams");
    }));
    document.querySelectorAll(".ep-toggle-solved").forEach((btn) => btn.addEventListener("click", () => {
      const qid = btn.dataset.solvedId;
      if (!state.solvedProblems) state.solvedProblems = {};
      if (state.solvedProblems[qid]) delete state.solvedProblems[qid]; else state.solvedProblems[qid] = true;
      saveState(); renderExamPack();
    }));
    document.getElementById("ep-expand-all")?.addEventListener("click", () => { visibleCards.forEach((q) => (state.exampack.openIds[q.id] = true)); renderExamPack(); });
    document.getElementById("ep-collapse-all")?.addEventListener("click", () => { state.exampack.openIds = {}; renderExamPack(); });
    document.querySelectorAll(".ep-toggle-ans").forEach((btn) => btn.addEventListener("click", () => {
      const qid = btn.dataset.epQid;
      const panel = document.getElementById("ep-ans-" + qid);
      const nowOpen = !state.exampack.openIds[qid];
      if (nowOpen) state.exampack.openIds[qid] = true; else delete state.exampack.openIds[qid];
      if (panel) panel.classList.toggle("open", nowOpen);
      btn.classList.toggle("btn-primary", nowOpen); btn.classList.toggle("btn-outline", !nowOpen);
      btn.textContent = nowOpen ? "▲ Hide Solution · إخفاء الحل" : "▼ Show Model Solution · إظهار الحل النموذجي";
    }));
  }

  // ==================== VIEW 3: PAST EXAMS & QUESTION BANK ====================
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
        <span class="badge badge-purple">📝 Complete Question Bank + Official 30-Q Practice Sheet + Midterm 1</span>
        <h1 class="en-block">Automata AI 311 Question Bank (${totalCore} Questions)</h1>
        <div class="lesson-ar-title ar-block">بنك الأسئلة الشامل (${totalCore} سؤال) — يشمل ميدتيرم 1 والـ Practice Sheet الرسمي (30 سؤال) وكل الشيتات والريكوردات</div>
      </header>
      <div class="qbank-mode-tabs" role="tablist">
        <button class="qbank-tab-btn ${qb.tab === "written" ? "active" : ""}" data-qb-tab="written" type="button">
          <span class="en-inline">📝 Written Problems, Midterm 1 &amp; Sheets (${coreQb.length})</span>
          <span class="ar-inline" dir="rtl">المسائل المقالية وميدتيرم 1 والشيتات (${coreQb.length})</span>
        </button>
        <button class="qbank-tab-btn ${qb.tab === "mcq" ? "active" : ""}" data-qb-tab="mcq" type="button">
          <span class="en-inline">✅ Interactive MCQ &amp; T/F Bank (${coreMcqs.length})</span>
          <span class="ar-inline" dir="rtl">بنك الاختياري والصح والغلط التفاعلي (${coreMcqs.length})</span>
        </button>
      </div>`;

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
          if (m.category === "final") { if (!isFinalFocusMcq(item)) return false; }
          else if (m.category !== "all" && item.category !== m.category) return false;
          if (m.status === "unanswered" && ans[item.id] !== undefined) return false;
          if (m.status === "wrong" && !(ans[item.id] !== undefined && ans[item.id] !== item.correct)) return false;
          if (!sq) return true;
          return [item.unit, item.tag, item.q, item.qAr, ...(item.options || []), item.expEn, item.expAr].join(" ").toLowerCase().includes(sq);
        });
      }

      const letters = ["A", "B", "C", "D"];
      const mockBannerHtml = Array.isArray(m.mockIds)
        ? `<div class="mock-banner">
            <div>
              <strong>${m.mockEndAt ? "⏱️ Timed Exam Mode (15 Min · 20 Questions) · امتحان موقوت" : "🎲 Mock Exam Mode (20 Random Questions) · امتحان تجريبي"}</strong>
              <div style="font-size:0.83rem;color:var(--text-muted);display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:4px;">
                <span>Score: <strong id="mock-live-score">${filteredMcqs.filter((q) => ans[q.id] === q.correct).length} / ${filteredMcqs.length}</strong> (<span id="mock-live-ans">${filteredMcqs.filter((q) => ans[q.id] !== undefined).length}</span> answered)</span>
                ${m.mockEndAt ? `<span class="timer-pill" id="mock-timer-pill">⏱️ --:--</span>` : ""}
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button id="mcq-reshuffle-mock" class="btn btn-primary btn-sm" type="button">🎲 New 20 Questions</button>
              <button id="mcq-exit-mock" class="btn btn-outline btn-sm" type="button">✕ Exit Mock</button>
            </div>
          </div>`
        : "";

      main.innerHTML = `
        ${modeTabsHtml}
        <div class="mcq-scoreboard">
          <div class="mcq-score-stat"><strong id="mcq-stat-correct" style="color:var(--success);">${totalCorrect}</strong><span>Correct · صحيح</span></div>
          <div class="mcq-score-stat"><strong id="mcq-stat-wrong" style="color:var(--danger);">${totalWrong}</strong><span>Wrong · خطأ</span></div>
          <div class="mcq-score-stat"><strong id="mcq-stat-answered" style="color:var(--primary);">${totalAnswered} / ${coreMcqs.length}</strong><span id="mcq-stat-pct">Answered (${accPct}%)</span></div>
          <div style="margin-inline-start:auto;display:flex;gap:8px;flex-wrap:wrap;">
            <button id="mcq-save-pdf" class="btn btn-sm" style="background:var(--purple);color:#fff;font-weight:700;" type="button">📥 Save PDF (${filteredMcqs.length})</button>
            <button id="mcq-open-mistakes" class="btn btn-sm" style="background:linear-gradient(135deg,#b91c1c,#dc2626);color:#fff;font-weight:700;" type="button">🎯 My Mistakes (<span id="mcq-mistakes-btn-count">${getActiveMistakeItems().length}</span>)</button>
            <button id="mcq-start-mock" class="btn btn-primary btn-sm" type="button">🎲 Mock (20Q)</button>
            <button id="mcq-start-timed-mock" class="btn btn-sm" style="background:linear-gradient(135deg,#0d9488,#0284c7);color:#fff;font-weight:700;" type="button">⏱️ Timed (15m · 20Q)</button>
            <button id="mcq-start-hard-mock" class="btn btn-sm" style="background:linear-gradient(135deg,#dc2626,#ea580c);color:#fff;" type="button">🔥 Hard &amp; Traps (20)</button>
            <button id="mcq-reset-all" class="btn btn-outline btn-sm" type="button">↺ Reset</button>
          </div>
        </div>
        ${mockBannerHtml}
        ${!Array.isArray(m.mockIds) ? `<section class="search-panel">
          <div class="search-input-wrap">
            <span class="search-icon">🔍</span>
            <input id="mcq-search-input" class="search-input" type="search" value="${escapeHtml(m.search)}"
              placeholder="Search MCQs (Power Set, 2^n, λ-closure, Kleene, Chomsky, NPDA, divisible by 7...) | ابحث في الاختياري..." />
          </div>
          <div class="filter-pills" style="margin-bottom:12px;">
            ${[
              ["all", `All (${coreMcqs.length}) · الكل`],
              ["practice", `⭐ Official Practice Sheet (${coreMcqs.filter((x) => x.category === "practice").length})`],
              ["recording", `🎙️ Doctor Audio Traps (${coreMcqs.filter((x) => x.category === "recording").length})`],
              ["past-exam", `📝 Exams & Midterms (${coreMcqs.filter((x) => x.category === "past-exam").length})`],
              ["sheets", `📄 Sheets 1–8 (${coreMcqs.filter((x) => x.category === "sheets").length})`],
              ["lesson", `📚 Lecture Quizzes (${coreMcqs.filter((x) => x.category === "lesson").length})`]
            ].map(([val, lbl]) => `<button class="pill-btn ${m.category === val ? "active" : ""}" data-mcq-cat="${val}" type="button">${lbl}</button>`).join("")}
          </div>
          <div class="qbank-filters">
            <div class="filter-field"><label for="mcq-filter-unit">Unit / Lecture</label>
              <select id="mcq-filter-unit" class="filter-select"><option value="all">All Units (${activePool.length})</option>
                ${uniqueUnits.map((u) => `<option value="${escapeHtml(u)}" ${m.unit === u ? "selected" : ""}>${escapeHtml(u)}</option>`).join("")}
              </select></div>
            <div class="filter-field"><label for="mcq-filter-level">Difficulty Level · مستوى السؤال</label>
              <select id="mcq-filter-level" class="filter-select">
                <option value="all" ${(m.level || "all") === "all" ? "selected" : ""}>All Levels (${activePool.length})</option>
                <option value="easy" ${m.level === "easy" ? "selected" : ""}>🟢 Easy (${activePool.filter((x) => x.level === "easy").length})</option>
                <option value="medium" ${m.level === "medium" ? "selected" : ""}>🟡 Medium (${activePool.filter((x) => (x.level || "medium") === "medium").length})</option>
                <option value="hard" ${m.level === "hard" ? "selected" : ""}>🔴 Hard (${activePool.filter((x) => x.level === "hard").length})</option>
                <option value="trap" ${m.level === "trap" ? "selected" : ""}>🔥 Exam Trap (${activePool.filter((x) => x.level === "trap").length})</option>
              </select></div>
            <div class="filter-field"><label for="mcq-filter-kind">Format</label>
              <select id="mcq-filter-kind" class="filter-select">
                <option value="all" ${m.kind === "all" ? "selected" : ""}>All Formats</option>
                <option value="mcq" ${m.kind === "mcq" ? "selected" : ""}>Multiple Choice (MCQ)</option>
                <option value="tf" ${m.kind === "tf" ? "selected" : ""}>True / False</option>
              </select></div>
            <div class="filter-field"><label for="mcq-filter-status">Progress</label>
              <select id="mcq-filter-status" class="filter-select">
                <option value="all" ${m.status === "all" ? "selected" : ""}>All Questions</option>
                <option value="unanswered" ${m.status === "unanswered" ? "selected" : ""}>Unanswered Only</option>
                <option value="wrong" ${m.status === "wrong" ? "selected" : ""}>Wrong Only (${totalWrong})</option>
              </select></div>
          </div>
        </section>` : ""}
        <div class="qbank-toolbar">
          <div style="font-size:0.88rem;font-weight:700;color:var(--text-muted);">Showing <strong style="color:var(--primary);">${filteredMcqs.length}</strong> of ${activePool.length} interactive questions</div>
          ${!Array.isArray(m.mockIds) ? `<button id="mcq-clear-filters" class="btn btn-outline btn-sm" type="button">↺ Clear Filters</button>` : ""}
        </div>
        ${filteredMcqs.length ? filteredMcqs.map((q, idx) => {
          const chosen = ans[q.id];
          const isAnswered = chosen !== undefined;
          const isRight = chosen === q.correct;
          return `<article class="quiz-card" data-mcqid="${escapeHtml(q.id)}">
            <div class="q-card-badges" style="margin-bottom:8px;align-items:center;">
              <span class="badge badge-purple">#${idx + 1} · ${q.kind === "tf" ? "True / False" : "MCQ"}</span>
              ${renderLevelBadge(q.level)}
              <span class="badge badge-blue">${escapeHtml(q.unit)}</span>
              ${q.tag ? `<span class="badge badge-teal">${escapeHtml(q.tag)}</span>` : ""}
            </div>
            <div class="bilingual-pair"><div class="en-block"><strong>${formatRich(q.q)}</strong></div>${q.qAr ? `<div class="ar-block">${formatRich(q.qAr)}</div>` : ""}</div>
            <div class="quiz-options">
              ${q.options.map((opt, oIdx) => {
                let cls = "";
                if (isAnswered) { if (oIdx === q.correct) cls = "correct"; else if (oIdx === chosen) cls = "wrong"; }
                return `<button class="quiz-opt ${cls}" data-mcqid="${escapeHtml(q.id)}" data-oidx="${oIdx}" type="button"><span class="quiz-opt-letter">${letters[oIdx] || oIdx + 1}</span><span>${formatRich(opt)}</span></button>`;
              }).join("")}
            </div>
            <div class="quiz-feedback ${isAnswered ? `show ${isRight ? "is-correct" : "is-wrong"}` : ""}">
              <div class="quiz-feedback-status">${isRight ? "✅ Correct! · إجابة صحيحة" : "❌ Incorrect · إجابة خاطئة"}</div>
              <div class="bilingual-pair"><div class="en-block">${formatRich(q.expEn)}</div><div class="ar-block">${formatRich(q.expAr)}</div></div>
            </div>
          </article>`;
        }).join("") : `<div class="empty-state"><div class="en-block">No questions match your filter.</div><div class="ar-block">لا توجد أسئلة مطابقة.</div></div>`}
      `;

      document.querySelectorAll("[data-qb-tab]").forEach((btn) => btn.addEventListener("click", () => { state.qbank.tab = btn.dataset.qbTab; renderExams(); }));

      const startMock = (hardOnly = false, timedMins = 0) => {
        const pool = (hardOnly ? coreMcqs.filter((x) => x.level === "hard" || x.level === "trap") : coreMcqs).slice();
        for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
        state.qbank.mcq.mockIds = pool.slice(0, Math.min(20, pool.length)).map((x) => x.id);
        state.qbank.mcq.mockEndAt = timedMins > 0 ? Date.now() + timedMins * 60000 : null;
        renderExams();
      };

      if (window.__mockTimerInterval) { clearInterval(window.__mockTimerInterval); window.__mockTimerInterval = null; }
      if (Array.isArray(m.mockIds) && m.mockEndAt) {
        const tickMockTimer = () => {
          const pill = document.getElementById("mock-timer-pill");
          if (!pill || state.route !== "exams" || !state.qbank.mcq.mockEndAt) { clearInterval(window.__mockTimerInterval); window.__mockTimerInterval = null; return; }
          const rem = Math.max(0, state.qbank.mcq.mockEndAt - Date.now());
          const mm = String(Math.floor(rem / 60000)).padStart(2, "0");
          const ss = String(Math.floor((rem % 60000) / 1000)).padStart(2, "0");
          pill.textContent = rem > 0 ? `⏱️ ${mm}:${ss}` : "⏰ Time's Up! · انتهى الوقت";
          if (rem === 0) { clearInterval(window.__mockTimerInterval); window.__mockTimerInterval = null; }
        };
        tickMockTimer();
        window.__mockTimerInterval = setInterval(tickMockTimer, 1000);
      }

      document.getElementById("mcq-save-pdf")?.addEventListener("click", () => {
        if (!filteredMcqs.length) return;
        const ansMap = state.mcqBankAnswers || {};
        const entries = filteredMcqs.map((item) => ({ item, meta: ansMap[item.id] !== undefined && ansMap[item.id] !== item.correct ? { lastWrongChoice: ansMap[item.id] } : {} }));
        printCleanMcqPdf(entries, "📝 Automata AI 311 Interactive MCQs Review Sheet", "بنك أسئلة الأوتوماتا الاختياري بالإجابات والشرح", Array.isArray(m.mockIds) ? "20-Q Mock" : `Category: ${m.category}`, `Automata-AI311-MCQs-${entries.length}Q`);
      });
      document.getElementById("mcq-open-mistakes")?.addEventListener("click", () => navigate("mistakes"));
      document.getElementById("mcq-start-mock")?.addEventListener("click", () => startMock(false, 0));
      document.getElementById("mcq-start-timed-mock")?.addEventListener("click", () => startMock(false, 15));
      document.getElementById("mcq-start-hard-mock")?.addEventListener("click", () => startMock(true, 0));
      document.getElementById("mcq-reshuffle-mock")?.addEventListener("click", () => startMock(false, m.mockEndAt ? 15 : 0));
      document.getElementById("mcq-exit-mock")?.addEventListener("click", () => { state.qbank.mcq.mockIds = null; state.qbank.mcq.mockEndAt = null; renderExams(); });
      document.getElementById("mcq-reset-all")?.addEventListener("click", () => {
        if (confirm("Reset all MCQ Bank answers?\nهل تريد إعادة تعيين جميع إجابات الاختياري؟")) { state.mcqBankAnswers = {}; saveState(); renderExams(); }
      });
      const mcqSearch = document.getElementById("mcq-search-input");
      if (mcqSearch) {
        mcqSearch.addEventListener("input", (e) => {
          state.qbank.mcq.search = e.target.value; const pos = e.target.selectionStart; renderExams();
          const fresh = document.getElementById("mcq-search-input"); if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
        });
      }
      document.querySelectorAll("[data-mcq-cat]").forEach((btn) => btn.addEventListener("click", () => { state.qbank.mcq.category = btn.dataset.mcqCat; state.qbank.mcq.unit = "all"; renderExams(); }));
      document.getElementById("mcq-filter-unit")?.addEventListener("change", (e) => { state.qbank.mcq.unit = e.target.value; renderExams(); });
      document.getElementById("mcq-filter-level")?.addEventListener("change", (e) => { state.qbank.mcq.level = e.target.value; renderExams(); });
      document.getElementById("mcq-filter-kind")?.addEventListener("change", (e) => { state.qbank.mcq.kind = e.target.value; renderExams(); });
      document.getElementById("mcq-filter-status")?.addEventListener("change", (e) => { state.qbank.mcq.status = e.target.value; renderExams(); });
      document.getElementById("mcq-clear-filters")?.addEventListener("click", () => { state.qbank.mcq = { search: "", unit: "all", kind: "all", level: "all", category: "all", status: "all", mockIds: null, mockEndAt: null }; renderExams(); });

      const mcqById = new Map(coreMcqs.map((q) => [q.id, q]));
      document.querySelectorAll(".quiz-opt[data-mcqid]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.mcqid;
          const oIdx = Number(btn.dataset.oidx);
          const item = mcqById.get(id);
          if (!item) return;
          if (!state.mcqBankAnswers) state.mcqBankAnswers = {};
          state.mcqBankAnswers[id] = oIdx;
          saveState();
          const card = btn.closest(".quiz-card");
          card.querySelectorAll(".quiz-opt").forEach((ob, idx) => {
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
          fb.className = `quiz-feedback show ${ok ? "is-correct" : "is-wrong"}`;
          fb.innerHTML = `<div class="quiz-feedback-status">${ok ? "✅ Correct! · إجابة صحيحة" : "❌ Incorrect · إجابة خاطئة — 🎯 Saved to My Mistakes Bank"}</div>
            <div class="bilingual-pair"><div class="en-block">${formatRich(item.expEn)}</div><div class="ar-block">${formatRich(item.expAr)}</div></div>`;

          const curAns = state.mcqBankAnswers;
          const nAns = coreMcqs.filter((q) => curAns[q.id] !== undefined).length;
          const nCor = coreMcqs.filter((q) => curAns[q.id] === q.correct).length;
          const nWrg = nAns - nCor;
          const nPct = nAns ? Math.round((nCor / nAns) * 100) : 0;
          const elC = document.getElementById("mcq-stat-correct"), elW = document.getElementById("mcq-stat-wrong"), elA = document.getElementById("mcq-stat-answered"), elP = document.getElementById("mcq-stat-pct");
          if (elC) elC.textContent = String(nCor);
          if (elW) elW.textContent = String(nWrg);
          if (elA) elA.textContent = `${nAns} / ${coreMcqs.length}`;
          if (elP) elP.textContent = `Answered (${nPct}%)`;
          if (Array.isArray(m.mockIds)) {
            const mSc = document.getElementById("mock-live-score"), mAn = document.getElementById("mock-live-ans");
            if (mSc) mSc.textContent = `${filteredMcqs.filter((q) => curAns[q.id] === q.correct).length} / ${filteredMcqs.length}`;
            if (mAn) mAn.textContent = String(filteredMcqs.filter((q) => curAns[q.id] !== undefined).length);
          }
        });
      });
      return;
    }

    // TAB B: WRITTEN QUESTION BANK
    const activeQbPool = coreQb;
    const uniqueLectures = [...new Set(activeQbPool.map((q) => q.lecture))];
    const uniqueExams = [...new Set(activeQbPool.map((q) => q.examGroup))];
    const uniqueTypes = [...new Set(activeQbPool.map((q) => q.type))];

    const presetCounts = {
      all: coreQb.length,
      final: coreQb.filter(isFinalFocusItem).length,
      "past-exams": coreQb.filter(isPastExamItem).length,
      recording: coreQb.filter((q) => /Recording/i.test(q.examGroup || "")).length,
      algo: coreQb.filter(isAlgoItem).length,
      pda: coreQb.filter(isPdaItem).length,
      sheets: coreQb.filter(isSheetItem).length
    };

    const sq = qb.search.trim().toLowerCase();
    const filtered = activeQbPool.filter((item) => {
      if (qb.preset === "final" && !isFinalFocusItem(item)) return false;
      if (qb.preset === "past-exams" && !isPastExamItem(item)) return false;
      if (qb.preset === "recording" && !/Recording/i.test(item.examGroup || "")) return false;
      if (qb.preset === "algo" && !isAlgoItem(item)) return false;
      if (qb.preset === "pda" && !isPdaItem(item)) return false;
      if (qb.preset === "sheets" && !isSheetItem(item)) return false;
      if (qb.lecture !== "all" && item.lecture !== qb.lecture) return false;
      if (qb.exam !== "all" && item.examGroup !== qb.exam) return false;
      if (qb.type !== "all" && item.type !== qb.type) return false;
      if (!sq) return true;
      return [item.source, item.examGroup, item.lecture, item.type, item.topic, item.shortLabel, item.question, item.questionAr, item.answer, item.answerAr].join(" ").toLowerCase().includes(sq);
    });

    main.innerHTML = `
      ${modeTabsHtml}
      <section class="search-panel">
        <div class="search-input-wrap">
          <span class="search-icon">🔍</span>
          <input id="qb-search-input" class="search-input" type="search" value="${escapeHtml(qb.search)}"
            placeholder="Search written problems (ab, bb, Subset, λ-closure, State Elimination, CFG, PDA, Palindrome...) | ابحث في المسائل..." />
        </div>
        <div class="filter-pills" style="margin-bottom:12px;">
          ${[
            ["all", `All (${presetCounts.all}) · الكل`],
            ["final", `🎯 Final Focus (${presetCounts.final})`],
            ["past-exams", `📝 Midterm 1 & Assignments (${presetCounts["past-exams"]})`],
            ["recording", `🎙️ Recording Board Examples (${presetCounts.recording})`],
            ["algo", `🔄 Conversions & Algorithms (${presetCounts.algo})`],
            ["pda", `📚 CFG & PDA (${presetCounts.pda})`],
            ["sheets", `📄 Sheets 1–8 (${presetCounts.sheets})`]
          ].map(([val, lbl]) => `<button class="pill-btn ${qb.preset === val ? "active" : ""}" data-qb-preset="${val}" type="button">${lbl}</button>`).join("")}
        </div>
        <div class="qbank-filters">
          <div class="filter-field"><label for="qb-filter-exam">Source</label>
            <select id="qb-filter-exam" class="filter-select"><option value="all">All Sources (${activeQbPool.length})</option>
              ${uniqueExams.map((e) => `<option value="${escapeHtml(e)}" ${qb.exam === e ? "selected" : ""}>${escapeHtml(e)}</option>`).join("")}
            </select></div>
          <div class="filter-field"><label for="qb-filter-lecture">Lecture / Topic</label>
            <select id="qb-filter-lecture" class="filter-select"><option value="all">All Topics</option>
              ${uniqueLectures.map((l) => `<option value="${escapeHtml(l)}" ${qb.lecture === l ? "selected" : ""}>${escapeHtml(l)}</option>`).join("")}
            </select></div>
          <div class="filter-field"><label for="qb-filter-type">Type</label>
            <select id="qb-filter-type" class="filter-select"><option value="all">All Types</option>
              ${uniqueTypes.map((t) => `<option value="${escapeHtml(t)}" ${qb.type === t ? "selected" : ""}>${escapeHtml(t)}</option>`).join("")}
            </select></div>
        </div>
      </section>
      <div class="qbank-toolbar">
        <div style="font-size:0.88rem;font-weight:700;color:var(--text-muted);">Showing <strong style="color:var(--primary);">${filtered.length}</strong> of ${activeQbPool.length} solved problems</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="qb-save-pdf" class="btn btn-primary btn-sm" type="button">📥 Save PDF (${filtered.length})</button>
          <button id="qb-expand-all" class="btn btn-outline btn-sm" type="button">👁 Show All Answers</button>
          <button id="qb-collapse-all" class="btn btn-outline btn-sm" type="button">🙈 Hide All</button>
          <button id="qb-clear-filters" class="btn btn-outline btn-sm" type="button">↺ Clear</button>
        </div>
      </div>
      ${filtered.length ? filtered.map((q) => {
        const isOpen = !!qb.openIds[q.id];
        const isSolved = !!(state.solvedProblems && state.solvedProblems[q.id]);
        return `<article class="q-card" id="q-${escapeHtml(q.id)}" ${isSolved ? 'style="border-color:var(--success);"' : ""}>
          <div class="q-card-badges">
            ${renderLevelBadge(q.level)}
            ${isSolved ? `<span class="badge badge-green">✓ Solved</span>` : ""}
            <span class="badge badge-purple">${escapeHtml(q.source)}</span>
            <span class="badge badge-blue">${escapeHtml(q.lecture)}</span>
            <span class="badge badge-teal">${escapeHtml(q.type)}</span>
            ${q.marks ? `<span class="badge badge-warn">${escapeHtml(q.marks)}</span>` : ""}
            ${q.freq ? `<span class="badge badge-red">🔥 ${escapeHtml(q.freq)}</span>` : ""}
          </div>
          <div class="q-card-prompt bilingual-pair"><div class="en-block">${formatRich(q.question)}</div>${q.questionAr ? `<div class="ar-block">${formatRich(q.questionAr)}</div>` : ""}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button class="btn btn-sm ${isOpen ? "btn-primary" : "btn-outline"} toggle-ans-btn" data-qid="${escapeHtml(q.id)}" type="button">${isOpen ? "▲ Hide Answer · إخفاء الحل" : "▼ Show Answer · إظهار الحل"}</button>
            <button class="btn btn-sm btn-complete ${isSolved ? "done" : ""} qb-toggle-solved" data-solved-id="${escapeHtml(q.id)}" type="button">${isSolved ? "✓ Solved · تم الحل" : "○ Mark Solved · تحديد كمحلول"}</button>
          </div>
          <div class="q-answer-panel ${isOpen ? "open" : ""}" id="ans-${escapeHtml(q.id)}">
            <div class="bilingual-pair"><div class="en-block">${formatRich(q.answer)}</div><div class="ar-block">${formatRich(q.answerAr)}</div></div>
            ${q.note ? `<div class="callout callout-warn" style="margin-top:12px;margin-bottom:0;"><div class="callout-title">⚠️ Exam / Errata Alert · تنبيه هام</div><div class="bilingual-pair"><div class="en-block">${formatRich(q.note.en)}</div><div class="ar-block">${formatRich(q.note.ar)}</div></div></div>` : ""}
          </div>
        </article>`;
      }).join("") : `<div class="empty-state"><div class="en-block">No matching questions.</div><div class="ar-block">لا توجد أسئلة مطابقة.</div></div>`}
    `;

    document.querySelectorAll("[data-qb-tab]").forEach((btn) => btn.addEventListener("click", () => { state.qbank.tab = btn.dataset.qbTab; renderExams(); }));
    document.querySelectorAll("[data-qb-preset]").forEach((btn) => btn.addEventListener("click", () => { state.qbank.preset = btn.dataset.qbPreset; state.qbank.exam = "all"; state.qbank.lecture = "all"; state.qbank.type = "all"; renderExams(); }));
    document.getElementById("qb-search-input")?.addEventListener("input", (e) => {
      state.qbank.search = e.target.value; const pos = e.target.selectionStart; renderExams();
      const fresh = document.getElementById("qb-search-input"); if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
    });
    document.getElementById("qb-filter-exam")?.addEventListener("change", (e) => { state.qbank.exam = e.target.value; renderExams(); });
    document.getElementById("qb-filter-lecture")?.addEventListener("change", (e) => { state.qbank.lecture = e.target.value; renderExams(); });
    document.getElementById("qb-filter-type")?.addEventListener("change", (e) => { state.qbank.type = e.target.value; renderExams(); });
    document.getElementById("qb-clear-filters")?.addEventListener("click", () => { state.qbank.preset = "all"; state.qbank.search = ""; state.qbank.lecture = "all"; state.qbank.exam = "all"; state.qbank.type = "all"; renderExams(); });
    document.getElementById("qb-save-pdf")?.addEventListener("click", () => triggerPagePdf(`Automata-AI311-Written-QBank-${filtered.length}Q`));
    document.getElementById("qb-expand-all")?.addEventListener("click", () => { filtered.forEach((q) => (state.qbank.openIds[q.id] = true)); renderExams(); });
    document.getElementById("qb-collapse-all")?.addEventListener("click", () => { state.qbank.openIds = {}; renderExams(); });
    document.querySelectorAll(".toggle-ans-btn").forEach((btn) => btn.addEventListener("click", () => {
      const qid = btn.dataset.qid; const panel = document.getElementById("ans-" + qid); const nowOpen = !state.qbank.openIds[qid];
      if (nowOpen) state.qbank.openIds[qid] = true; else delete state.qbank.openIds[qid];
      panel.classList.toggle("open", nowOpen); btn.classList.toggle("btn-primary", nowOpen); btn.classList.toggle("btn-outline", !nowOpen);
      btn.textContent = nowOpen ? "▲ Hide Answer · إخفاء الحل" : "▼ Show Answer · إظهار الحل";
    }));
    document.querySelectorAll(".qb-toggle-solved").forEach((btn) => btn.addEventListener("click", () => {
      const qid = btn.dataset.solvedId; if (!state.solvedProblems) state.solvedProblems = {};
      if (state.solvedProblems[qid]) delete state.solvedProblems[qid]; else state.solvedProblems[qid] = true;
      saveState(); renderExams();
    }));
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
            <span class="badge badge-teal">⚡ Fast Revision Sheet · ليلة الامتحان</span>
            <h1 class="en-block">Automata AI 311 Quick Cheatsheet — Tuples, Algorithms, Chomsky &amp; Traps</h1>
            <div class="lesson-ar-title ar-block">ملخص ليلة الامتحان — كل التعريفات الرسمية وخوارزميات التحويل والـ Chomsky والـ PDA في صفحة واحدة</div>
          </div>
          <button class="btn btn-primary no-print" id="print-cheat-btn" type="button">📥 Save PDF · حفظ PDF</button>
        </div>
      </header>
      <div class="cheat-jump-bar no-print">
        ${D.cheatsheet.map((c) => `<a class="pill-btn" style="text-decoration:none;" href="#cheat-${escapeHtml(c.id)}">${escapeHtml(c.short)}</a>`).join("")}
      </div>
      ${D.cheatsheet.map((c) => `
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
        </section>`).join("")}
    `;
    document.getElementById("print-cheat-btn")?.addEventListener("click", () => triggerPagePdf("Automata-AI311-Quick-Cheatsheet"));
  }

  // ==================== VIEW 5: 4 LIVE INTERACTIVE AUTOMATA SIMULATORS ====================
  function renderTools() {
    document.getElementById("topbar-title").textContent = "🧮 4 Automata Simulators · محاكيات تفاعلية";
    const main = document.getElementById("main-content");

    const FA_PRESETS = {
      ab_aba: {
        name: "Midterm 1 Q1: DFA for {ab, aba}",
        alpha: ["a", "b"], start: "q0", finals: ["q2", "q3"],
        trans: { q0: { a: ["q1"], b: ["q4"] }, q1: { a: ["q4"], b: ["q2"] }, q2: { a: ["q3"], b: ["q4"] }, q3: { a: ["q4"], b: ["q4"] }, q4: { a: ["q4"], b: ["q4"] } },
        sample: "aba"
      },
      start_00: {
        name: "Midterm 1 Q2: DFA for 00(0+1)*",
        alpha: ["0", "1"], start: "q0", finals: ["q2"],
        trans: { q0: { "0": ["q1"], "1": ["d"] }, q1: { "0": ["q2"], "1": ["d"] }, q2: { "0": ["q2"], "1": ["q2"] }, d: { "0": ["d"], "1": ["d"] } },
        sample: "00101"
      },
      has_bb: {
        name: "Midterm 1 Q3a: DFA Contains 'bb'",
        alpha: ["a", "b"], start: "q0", finals: ["q2"],
        trans: { q0: { a: ["q0"], b: ["q1"] }, q1: { a: ["q0"], b: ["q2"] }, q2: { a: ["q2"], b: ["q2"] } },
        sample: "ababb"
      },
      no_bb: {
        name: "Midterm 1 Q3b: DFA Does NOT Contain 'bb'",
        alpha: ["a", "b"], start: "q0", finals: ["q0", "q1"],
        trans: { q0: { a: ["q0"], b: ["q1"] }, q1: { a: ["q0"], b: ["q2"] }, q2: { a: ["q2"], b: ["q2"] } },
        sample: "ababa"
      },
      nfal_lec6: {
        name: "Lec 5/6 Ex 2 (Sheet 4 Q3): NFA-λ (q0-a→q1*-λ→q2-b→q0)",
        alpha: ["a", "b"], start: "q0", finals: ["q1"],
        trans: { q0: { a: ["q1"] }, q1: { a: ["q1"], "λ": ["q2"] }, q2: { b: ["q0"] } },
        sample: "aabaa"
      },
      nfa_lec5: {
        name: "Lec 5 Ex 1 (Lec 6 s13): NFA {q0,q1,q2}",
        alpha: ["0", "1"], start: "q0", finals: ["q1"],
        trans: { q0: { "0": ["q0", "q1"], "1": ["q1"] }, q1: { "0": ["q2"], "1": ["q2"] }, q2: { "1": ["q2"] } },
        sample: "001"
      },
      nfa_lec4: {
        name: "Lec 4 Ex 18: NFA (0-a→{1,2}, 1-b→{1,2})",
        alpha: ["a", "b"], start: "0", finals: ["2"],
        trans: { "0": { a: ["1", "2"] }, "1": { b: ["1", "2"] }, "2": {} },
        sample: "abbb"
      },
      s4_q1: {
        name: "Sheet 4 Q1: ε-NFA (A(0)-λ→B(1)-λ→C*(0,1))",
        alpha: ["0", "1"], start: "A", finals: ["C"],
        trans: { A: { "0": ["A"], "λ": ["B"] }, B: { "1": ["B"], "λ": ["C"] }, C: { "0": ["C"], "1": ["C"] } },
        sample: "00110"
      }
    };

    main.innerHTML = `
      <header class="lesson-header" style="border-top:4px solid var(--teal);">
        <span class="badge badge-teal">🧮 100% On-Syllabus AI 311 Offline Simulators · تعمل بدون إنترنت</span>
        <h1 class="en-block">4 Interactive Automata Simulators &amp; Solvers</h1>
        <div class="lesson-ar-title ar-block">4 محاكيات تفاعلية لمنهج د. محمود إمام (تتبع DFA/NFA-λ · محول Subset Construction التلقائي · مختبر RE · محاكي Stack للـ NPDA)</div>
      </header>

      <div class="cheat-jump-bar no-print">
        <a class="pill-btn" style="text-decoration:none;" href="#sim-fa">⚙️ 1. DFA / NFA-λ Stepper</a>
        <a class="pill-btn" style="text-decoration:none;" href="#sim-sub">🔄 2. NFA / NFA-λ → DFA Solver</a>
        <a class="pill-btn" style="text-decoration:none;" href="#sim-re">✨ 3. Regular Expression Tester</a>
        <a class="pill-btn" style="text-decoration:none;" href="#sim-pda">📚 4. NPDA Stack Visualizer</a>
      </div>

      <!-- SIM 1: DFA / NFA / NFA-lambda STRING STEPPER -->
      <section class="content-section" id="sim-fa">
        <div class="content-section-head">
          <h2 class="en-block">⚙️ Tool 1: Live DFA / NFA / NFA-λ String Simulator &amp; Step-by-Step Trace</h2>
          <div class="ar-block">⚙️ أداة 1: محاكي اختبار الكلمات على آلات المنهج وميدتيرم 1 خطوة بخطوة (يدعم انتقالات λ!)</div>
        </div>
        <div class="calc-grid" style="grid-template-columns:2fr 1fr;">
          <div class="calc-field">
            <label for="s1-preset">Choose Course / Exam Machine · اختر آلة من المنهج</label>
            <select id="s1-preset" class="calc-input">
              ${Object.entries(FA_PRESETS).map(([k, v]) => `<option value="${k}">${escapeHtml(v.name)}</option>`).join("")}
            </select>
          </div>
          <div class="calc-field">
            <label for="s1-input">Input String (empty = λ) · الكلمة</label>
            <input id="s1-input" class="calc-input" type="text" value="aba" placeholder="e.g. aba or empty for λ" />
          </div>
        </div>
        <div id="s1-out" class="calc-result"></div>
      </section>

      <!-- SIM 2: AUTOMATIC SUBSET CONSTRUCTION SOLVER -->
      <section class="content-section" id="sim-sub">
        <div class="content-section-head">
          <h2 class="en-block">🔄 Tool 2: Automatic NFA &amp; NFA-λ → DFA Subset Construction Table Generator</h2>
          <div class="ar-block">🔄 أداة 2: محول تلقائي من NFA و NFA-λ إلى جدول الـ DFA بالـ λ-closure وحالة ∅ (طريقة د. إمام المفضلة!)</div>
        </div>
        <div class="calc-presets">
          <button class="pill-btn" type="button" data-sub-preset="nfal_lec6">Lec 5/6 Ex 2 · Sheet 4 Q3 (NFA-λ)</button>
          <button class="pill-btn" type="button" data-sub-preset="nfa_lec5">Lec 5 Ex 1 · Lec 6 s13 (7 States)</button>
          <button class="pill-btn" type="button" data-sub-preset="nfa_lec4">Lec 4 Ex 18 (3 States)</button>
          <button class="pill-btn" type="button" data-sub-preset="s4_q1">Sheet 4 Q1 (ε-NFA A→B→C)</button>
        </div>
        <div id="s2-out" class="calc-result"></div>
      </section>

      <!-- SIM 3: REGULAR EXPRESSION TESTER & LANGUAGE GENERATOR -->
      <section class="content-section" id="sim-re">
        <div class="content-section-head">
          <h2 class="en-block">✨ Tool 3: Regular Expression Tester &amp; Set-Notation Generator (Course Syntax: +, |, *, λ)</h2>
          <div class="ar-block">✨ أداة 3: مختبر التعبيرات المنتظمة ومولّد أول كلمات اللغة L(R) بالترتيب (يدعم + و λ و *)</div>
        </div>
        <div class="calc-presets">
          <button class="pill-btn" type="button" data-re-preset="a*b*|a,b|aab">Ass #10: a*b*</button>
          <button class="pill-btn" type="button" data-re-preset="a(a+b)*|a,b|abb">Lec 7 FA→RE: a(a+b)*</button>
          <button class="pill-btn" type="button" data-re-preset="(a+b)*bb(a+b)*|a,b|abba">Contains bb</button>
          <button class="pill-btn" type="button" data-re-preset="0(0+1)*1|0,1|0101">Practice Q8: 0(0+1)*1</button>
          <button class="pill-btn" type="button" data-re-preset="(b+c)*a(b+c)*|a,b,c|bcab">Practice Q14: Exactly 1 'a'</button>
          <button class="pill-btn" type="button" data-re-preset="(0+1)*0(0+1)*0(0+1)*|0,1|1010">Sheet 7 Q8: ≥ two 0's</button>
        </div>
        <div class="calc-grid" style="grid-template-columns:2fr 1fr 1fr;">
          <div class="calc-field"><label for="s3-re">Regular Expression (use + or |, *, λ)</label><input id="s3-re" class="calc-input" type="text" value="a*b*" /></div>
          <div class="calc-field"><label for="s3-alpha">Alphabet Σ (comma)</label><input id="s3-alpha" class="calc-input" type="text" value="a,b" /></div>
          <div class="calc-field"><label for="s3-test">Test String w (empty = λ)</label><input id="s3-test" class="calc-input" type="text" value="aab" /></div>
        </div>
        <div id="s3-out" class="calc-result"></div>
      </section>

      <!-- SIM 4: NPDA STACK VISUALIZER -->
      <section class="content-section" id="sim-pda">
        <div class="content-section-head">
          <h2 class="en-block">📚 Tool 4: Live NPDA Stack Trace Visualizer (aⁿbⁿ · Even/Odd Palindromes · aⁿb²ⁿ · a²ⁿbⁿ)</h2>
          <div class="ar-block">📚 أداة 4: محاكي مرئي للـ Stack في Pushdown Automata خطوة بخطوة (كل أمثلة محاضرة 9 وشيت 8!)</div>
        </div>
        <div class="calc-grid" style="grid-template-columns:2fr 1fr;">
          <div class="calc-field">
            <label for="s4-mode">Choose NPDA Language · اختر لغة الـ PDA</label>
            <select id="s4-mode" class="calc-input">
              <option value="anbn">Lec 9 Ex 1: L = { aⁿbⁿ | n ≥ 0 } (Push a, Pop on b)</option>
              <option value="pal_even">Lec 9 Ex 2: Even Palindromes { v vᴿ | v ∈ {a,b}* }</option>
              <option value="pal_odd">Sheet 8 Q7: Odd Palindromes { w c wᴿ | w ∈ {a,b}+ }</option>
              <option value="anb2n">Sheet 8 Q4: L = { aⁿb²ⁿ | n ≥ 1 } (Push TWO a's per a, Pop 1 per b)</option>
              <option value="a2nbn">Sheet 8 Q5 / Practice Q29: L = { a²ⁿbⁿ | n ≥ 1 } (Push 1 per a, Pop TWO per b)</option>
              <option value="ambmcn">Sheet 8 Q6 / Practice Q20: L = { aᵐbᵐcⁿ | m,n ≥ 1 } (c ignores stack)</option>
            </select>
          </div>
          <div class="calc-field">
            <label for="s4-input">Input String w · الكلمة</label>
            <input id="s4-input" class="calc-input" type="text" value="aaabbb" />
          </div>
        </div>
        <div id="s4-out" class="calc-result"></div>
      </section>
    `;

    // Helper: lambda-closure
    function lambdaClosure(machine, states) {
      const set = new Set(states);
      const stack = [...states];
      while (stack.length) {
        const s = stack.pop();
        const nexts = (machine.trans[s] && machine.trans[s]["λ"]) || [];
        nexts.forEach((n) => { if (!set.has(n)) { set.add(n); stack.push(n); } });
      }
      return [...set].sort();
    }

    function moveOn(machine, states, sym) {
      const next = new Set();
      states.forEach((s) => {
        ((machine.trans[s] && machine.trans[s][sym]) || []).forEach((t) => next.add(t));
      });
      return lambdaClosure(machine, [...next]);
    }

    // ---- SIM 1 ----
    function runSim1() {
      const m = FA_PRESETS[document.getElementById("s1-preset").value];
      const w = (document.getElementById("s1-input").value || "").trim().replace(/[λε]/g, "");
      let cur = lambdaClosure(m, [m.start]);
      const trace = [{ sym: "START", states: cur.slice() }];
      let invalidSym = null;
      for (let i = 0; i < w.length; i++) {
        const ch = w[i];
        if (!m.alpha.includes(ch)) { invalidSym = ch; cur = []; trace.push({ sym: ch, states: [] }); break; }
        cur = moveOn(m, cur, ch);
        trace.push({ sym: ch, states: cur.slice() });
      }
      const accepted = !invalidSym && cur.some((s) => m.finals.includes(s));
      const fmtSet = (arr) => (arr.length ? `{${arr.join(", ")}}` : "∅");
      document.getElementById("s1-out").innerHTML = `
        <div class="sim-verdict ${accepted ? "ok" : "bad"}">
          ${accepted ? `✅ ACCEPTED · مقبولة — Final state(s) ${fmtSet(cur)} ∩ F(${fmtSet(m.finals)}) ≠ ∅`
            : invalidSym ? `❌ REJECTED · مرفوضة — Symbol '${escapeHtml(invalidSym)}' ∉ Σ = {${m.alpha.join(", ")}}`
            : `❌ REJECTED · مرفوضة — Ended in ${fmtSet(cur)}, none in F = ${fmtSet(m.finals)}`}
        </div>
        <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:6px;"><strong>Step-by-Step Trace on w = "${w || "λ"}":</strong></div>
        <div class="sim-trace-row">
          ${trace.map((st, idx) => {
            const isLast = idx === trace.length - 1;
            const cls = isLast ? (accepted ? "accept" : "reject") : "";
            return `${idx > 0 ? `<span style="font-weight:800;color:var(--primary);">—[${escapeHtml(st.sym)}]→</span>` : ""}<span class="sim-step-chip ${cls}">${escapeHtml(fmtSet(st.states))}</span>`;
          }).join("")}
        </div>`;
    }

    // ---- SIM 2: SUBSET CONSTRUCTION ----
    function runSim2(presetKey) {
      const m = FA_PRESETS[presetKey];
      const fmtSet = (arr) => (arr.length ? `{${arr.join(", ")}}` : "∅");
      const startSet = lambdaClosure(m, [m.start]);
      const queue = [startSet];
      const seen = new Map();
      seen.set(fmtSet(startSet), startSet);
      const rows = [];
      let safety = 0;
      while (queue.length && safety < 32) {
        safety++;
        const cur = queue.shift();
        const key = fmtSet(cur);
        const isFinal = cur.some((s) => m.finals.includes(s));
        const row = { key, isStart: key === fmtSet(startSet), isFinal, moves: {} };
        m.alpha.forEach((sym) => {
          const nxt = moveOn(m, cur, sym);
          const nKey = fmtSet(nxt);
          row.moves[sym] = nKey;
          if (!seen.has(nKey)) { seen.set(nKey, nxt); queue.push(nxt); }
        });
        rows.push(row);
      }
      const nfaStateCount = Object.keys(m.trans).length;
      document.getElementById("s2-out").innerHTML = `
        <div class="calc-kpi-row">
          <div class="calc-kpi"><small>NFA States |Q|</small><span>${nfaStateCount}</span></div>
          <div class="calc-kpi"><small>Max DFA Bound 2^|Q|</small><span>${Math.pow(2, nfaStateCount)}</span></div>
          <div class="calc-kpi"><small>Reachable DFA States</small><span>${rows.length}</span></div>
          <div class="calc-kpi"><small>DFA Final States</small><span>${rows.filter((r) => r.isFinal).length}</span></div>
        </div>
        <div style="font-weight:700;margin-bottom:8px;">${escapeHtml(m.name)} — Exact Subset Construction Transition Table (T_D):</div>
        <div class="table-wrap"><table class="study-table">
          <thead><tr><th>Role</th><th>DFA State (∈ 2^Q)</th>${m.alpha.map((a) => `<th>On <code>${escapeHtml(a)}</code></th>`).join("")}</tr></thead>
          <tbody>
            ${rows.map((r) => `<tr>
              <td>${r.isStart ? "→ Start " : ""}${r.isFinal ? `<span class="badge badge-green">★ Accept</span>` : (r.key === "∅" ? `<span class="badge badge-red">Trap</span>` : "—")}</td>
              <td><code><strong>${escapeHtml(r.key)}</strong></code></td>
              ${m.alpha.map((a) => `<td><code>${escapeHtml(r.moves[a])}</code></td>`).join("")}
            </tr>`).join("")}
          </tbody>
        </table></div>`;
    }

    // ---- SIM 3: RE TESTER & LANGUAGE GENERATOR ----
    function courseReToJs(raw) {
      const cleaned = String(raw || "").replace(/\s+/g, "").replace(/[∪+]/g, "|").replace(/[·.]/g, "").replace(/[λε]/g, "(?:)");
      return new RegExp("^(?:" + cleaned + ")$");
    }
    function runSim3() {
      const rawRe = document.getElementById("s3-re").value;
      const alpha = (document.getElementById("s3-alpha").value || "a,b").split(/[\s,]+/).filter(Boolean).slice(0, 4);
      const testStr = (document.getElementById("s3-test").value || "").trim().replace(/[λε]/g, "");
      const out = document.getElementById("s3-out");
      try {
        const rx = courseReToJs(rawRe);
        const ok = rx.test(testStr);
        // Generate first 18 matching strings in BFS order up to len 6
        const matches = [];
        const q = [""];
        while (q.length && matches.length < 18) {
          const s = q.shift();
          if (rx.test(s)) matches.push(s === "" ? "λ" : s);
          if (s.length < 5) alpha.forEach((a) => q.push(s + a));
        }
        out.innerHTML = `
          <div class="sim-verdict ${ok ? "ok" : "bad"}">
            ${ok ? `✅ "${testStr || "λ"}" ∈ L(${escapeHtml(rawRe)}) · تنتمي للغة` : `❌ "${testStr || "λ"}" ∉ L(${escapeHtml(rawRe)}) · لا تنتمي للغة`}
          </div>
          <div style="font-size:0.86rem;font-weight:700;">First ${matches.length} strings in Set Notation L(R) = { ... }:</div>
          <div class="re-str-pills">
            ${matches.length ? matches.map((s) => `<span class="re-str-pill">${escapeHtml(s)}</span>`).join("") : `<span style="color:var(--danger);font-weight:700;">∅ (No strings of length ≤ 5 matched)</span>`}
          </div>`;
      } catch (err) {
        out.innerHTML = `<div class="sim-verdict bad">⚠️ Invalid Regular Expression syntax: ${escapeHtml(err.message)}</div>`;
      }
    }

    // ---- SIM 4: NPDA STACK VISUALIZER ----
    function runSim4() {
      const mode = document.getElementById("s4-mode").value;
      const w = (document.getElementById("s4-input").value || "").trim().replace(/[λε]/g, "");
      const snaps = [];
      let accepted = false;
      let reason = "";

      const pushSnap = (stateName, rem, stack, rule, status = "") => {
        snaps.push({ stateName, rem: rem || "λ", stack: stack.slice(), rule, status });
      };

      if (mode === "anbn") {
        let st = ["$"];
        pushSnap("q0", w, st, "Init (Time 0)");
        if (w === "") {
          accepted = true;
          snaps[0].status = "ok";
          reason = "Empty string λ accepted directly at start-accept state q0!";
        } else {
          pushSnap("q1", w, st, "ε, ε → ε");
          let i = 0;
          while (i < w.length && w[i] === "a") { st.push("a"); i++; pushSnap("q1", w.slice(i), st, "a, ε → a (Push)"); }
          if (i < w.length && w[i] === "b" && st[st.length - 1] === "a") {
            st.pop(); i++; pushSnap("q2", w.slice(i), st, "b, a → ε (Pop)");
            while (i < w.length && w[i] === "b" && st[st.length - 1] === "a") { st.pop(); i++; pushSnap("q2", w.slice(i), st, "b, a → ε (Pop)"); }
            if (i === w.length && st.length === 1 && st[0] === "$") {
              pushSnap("q3", "", st, "ε, $ → $ (Accept!)", "ok");
              accepted = true;
              reason = "All 3 conditions met: input consumed, stack = [$], state = q3 (Final)!";
            } else {
              snaps[snaps.length - 1].status = "bad";
              reason = i < w.length ? `Stuck with remaining input "${w.slice(i)}" (extra b or 'a' after 'b'!).` : "Input ended while 'a's still remain on the stack!";
            }
          } else {
            snaps[snaps.length - 1].status = "bad";
            reason = "Mismatch: expected 'b' with 'a' on top of stack.";
          }
        }
      } else if (mode === "pal_even") {
        let st = ["$"];
        pushSnap("q0", w, st, "Init (Time 0)");
        if (w.length % 2 !== 0) {
          snaps[0].status = "bad";
          reason = `Odd length (${w.length}): Even-palindrome NPDA {vvᴿ} requires even length!`;
        } else {
          const mid = w.length / 2;
          let ok = true;
          for (let i = 0; i < mid; i++) {
            const c = w[i];
            if (c !== "a" && c !== "b") { ok = false; break; }
            st.push(c);
            pushSnap("q0", w.slice(i + 1), st, `${c}, ε → ${c} (Push)`);
          }
          if (ok) {
            pushSnap("q1", w.slice(mid), st, "ε, ε → ε (Guess middle)");
            for (let i = mid; i < w.length; i++) {
              const c = w[i];
              if (st[st.length - 1] === c) {
                st.pop();
                pushSnap("q1", w.slice(i + 1), st, `${c}, ${c} → ε (Match & Pop)`);
              } else {
                pushSnap("q1", w.slice(i), st, `Mismatch: read '${c}', top is '${st[st.length - 1]}'`, "bad");
                ok = false; break;
              }
            }
            if (ok && st.length === 1) {
              pushSnap("q2", "", st, "ε, $ → $ (Accept!)", "ok");
              accepted = true;
              reason = "Even palindrome matched cleanly! Input consumed + stack at $ + state q2.";
            } else if (ok) {
              reason = "Stack not empty.";
            } else {
              reason = "No matching transition on second half (not a palindrome).";
            }
          } else {
            reason = "Only symbols from {a, b} are allowed.";
          }
        }
      } else if (mode === "pal_odd") {
        let st = ["$"];
        pushSnap("q0", w, st, "Init (Time 0)");
        const cIdx = w.indexOf("c");
        if (cIdx <= 0 || cIdx !== w.lastIndexOf("c") || cIdx === w.length - 1) {
          snaps[0].status = "bad";
          reason = "Requires exactly one center marker 'c' with non-empty w ∈ {a,b}+ on both sides.";
        } else {
          let ok = true;
          for (let i = 0; i < cIdx; i++) {
            const ch = w[i];
            if (ch !== "a" && ch !== "b") { ok = false; break; }
            st.push(ch); pushSnap("q0", w.slice(i + 1), st, `${ch}, ε → ${ch} (Push)`);
          }
          if (ok) {
            pushSnap("q1", w.slice(cIdx + 1), st, "c, ε → ε (Deterministic midpoint!)");
            for (let i = cIdx + 1; i < w.length; i++) {
              const ch = w[i];
              if (st[st.length - 1] === ch) { st.pop(); pushSnap("q1", w.slice(i + 1), st, `${ch}, ${ch} → ε (Pop)`); }
              else { pushSnap("q1", w.slice(i), st, `Mismatch '${ch}' vs top '${st[st.length - 1]}'`, "bad"); ok = false; break; }
            }
            if (ok && st.length === 1) { pushSnap("q2", "", st, "ε, $ → $ (Accept!)", "ok"); accepted = true; reason = "Accepted deterministically (DPDA works thanks to marker 'c')!"; }
            else if (ok) { snaps[snaps.length - 1].status = "bad"; reason = "Left half longer than right half (stack not empty)."; }
            else reason = "Right half does not match reverse of left half.";
          } else reason = "Invalid symbol before 'c'.";
        }
      } else if (mode === "anb2n") {
        let st = ["$"];
        pushSnap("q0", w, st, "Init (Time 0)");
        let i = 0;
        while (i < w.length && w[i] === "a") { st.push("a"); st.push("a"); i++; pushSnap("q0", w.slice(i), st, "a, ε → aa (Push TWO!)"); }
        if (i > 0 && i < w.length && w[i] === "b") {
          while (i < w.length && w[i] === "b" && st[st.length - 1] === "a") { st.pop(); i++; pushSnap("q1", w.slice(i), st, "b, a → ε (Pop 1)"); }
          if (i === w.length && st.length === 1) { pushSnap("q2", "", st, "ε, $ → $ (Accept!)", "ok"); accepted = true; reason = "Exactly 2 b's for every a (n ≥ 1)!"; }
          else { snaps[snaps.length - 1].status = "bad"; reason = "Count mismatch for aⁿb²ⁿ (n ≥ 1)."; }
        } else { snaps[snaps.length - 1].status = "bad"; reason = "Requires n ≥ 1 (at least one 'a' followed by two 'b's)."; }
      } else if (mode === "a2nbn") {
        let st = ["$"];
        pushSnap("q0", w, st, "Init (Time 0)");
        let i = 0;
        while (i < w.length && w[i] === "a") { st.push("a"); i++; pushSnap("q0", w.slice(i), st, "a, ε → a (Push 1)"); }
        if (i >= 2 && i < w.length && w[i] === "b") {
          let ok = true;
          while (i < w.length && w[i] === "b") {
            if (st.length >= 3 && st[st.length - 1] === "a" && st[st.length - 2] === "a") {
              st.pop(); st.pop(); i++; pushSnap("q1", w.slice(i), st, "b, aa → ε (Pop TWO!)");
            } else { ok = false; break; }
          }
          if (ok && i === w.length && st.length === 1) { pushSnap("q2", "", st, "ε, $ → $ (Accept!)", "ok"); accepted = true; reason = "Push 1 per a, Pop 2 per b → exact a²ⁿbⁿ match!"; }
          else { snaps[snaps.length - 1].status = "bad"; reason = "Count mismatch for a²ⁿbⁿ (n ≥ 1)."; }
        } else { snaps[snaps.length - 1].status = "bad"; reason = "Requires at least 'aab' (n ≥ 1)."; }
      } else if (mode === "ambmcn") {
        let st = ["$"];
        pushSnap("q0", w, st, "Init (Time 0)");
        let i = 0;
        while (i < w.length && w[i] === "a") { st.push("a"); i++; pushSnap("q0", w.slice(i), st, "a, ε → a (Push)"); }
        let bCount = 0;
        while (i < w.length && w[i] === "b" && st[st.length - 1] === "a") { st.pop(); i++; bCount++; pushSnap("q1", w.slice(i), st, "b, a → ε (Pop)"); }
        let cCount = 0;
        if (bCount >= 1 && st.length === 1 && i < w.length && w[i] === "c") {
          while (i < w.length && w[i] === "c") { i++; cCount++; pushSnap("q2", w.slice(i), st, "c, ε → ε (No stack op!)"); }
        }
        if (bCount >= 1 && cCount >= 1 && i === w.length && st.length === 1) {
          pushSnap("q3", "", st, "ε, $ → $ (Accept!)", "ok"); accepted = true;
          reason = "Stack matched aᵐ with bᵐ; cⁿ read cleanly without touching the stack!";
        } else {
          snaps[snaps.length - 1].status = "bad";
          reason = "Requires m ≥ 1 (equal a's & b's) followed by n ≥ 1 (one or more c's).";
        }
      }

      document.getElementById("s4-out").innerHTML = `
        <div class="sim-verdict ${accepted ? "ok" : "bad"}">${accepted ? "✅ ACCEPTED · مقبولة" : "❌ REJECTED · مرفوضة"} — ${escapeHtml(reason)}</div>
        <div class="pda-stack-grid">
          ${snaps.map((sn, idx) => `
            <div class="pda-snap ${sn.status === "ok" ? "active-ok" : sn.status === "bad" ? "active-bad" : ""}">
              <div style="font-size:0.72rem;font-weight:800;color:var(--text-soft);">Step ${idx} · ${escapeHtml(sn.stateName)}</div>
              <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--primary);text-align:center;">${escapeHtml(sn.rule)}</div>
              <div style="font-size:0.72rem;color:var(--text-muted);">Rem: <code>${escapeHtml(sn.rem)}</code></div>
              <div class="pda-stack-box">
                ${sn.stack.slice().reverse().map((cell) => `<div class="pda-cell ${cell === "$" ? "bot" : ""}">${escapeHtml(cell)}</div>`).join("")}
              </div>
            </div>`).join("")}
        </div>`;
    }

    document.getElementById("s1-preset")?.addEventListener("change", (e) => {
      const m = FA_PRESETS[e.target.value];
      if (m) document.getElementById("s1-input").value = m.sample;
      runSim1();
    });
    document.getElementById("s1-input")?.addEventListener("input", runSim1);

    document.querySelectorAll("[data-sub-preset]").forEach((btn) => {
      btn.addEventListener("click", () => runSim2(btn.dataset.subPreset));
    });

    ["s3-re", "s3-alpha", "s3-test"].forEach((id) => document.getElementById(id)?.addEventListener("input", runSim3));
    document.querySelectorAll("[data-re-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [r, a, t] = btn.dataset.rePreset.split("|");
        document.getElementById("s3-re").value = r;
        document.getElementById("s3-alpha").value = a;
        document.getElementById("s3-test").value = t;
        runSim3();
      });
    });

    const PDA_DEFAULTS = { anbn: "aaabbb", pal_even: "abba", pal_odd: "abcba", anb2n: "aabbbb", a2nbn: "aaaabb", ambmcn: "aabbc" };
    document.getElementById("s4-mode")?.addEventListener("change", (e) => {
      document.getElementById("s4-input").value = PDA_DEFAULTS[e.target.value] || "aabb";
      runSim4();
    });
    document.getElementById("s4-input")?.addEventListener("input", runSim4);

    runSim1();
    runSim2("nfal_lec6");
    runSim3();
    runSim4();
  }

  // ==================== VIEW 6: MY MISTAKES BANK ====================
  function renderMistakes() {
    document.getElementById("topbar-title").textContent = "🎯 My Mistakes Bank · أخطائي للمراجعة";
    const main = document.getElementById("main-content");
    const mv = state.mistakesView || (state.mistakesView = { search: "", category: "all", level: "all", retryAnswers: {} });
    const retryMap = mv.retryAnswers || (mv.retryAnswers = {});

    const allMistakes = getActiveMistakeItems();
    const isLectureMistake = (m) => /^lq-lec/.test(m.item.id);
    const isSheetMistake = (m) => /^lq-sh/.test(m.item.id) || m.item.category === "sheets";
    const isExamMistake = (m) => !/^lq-/.test(m.item.id);
    const isHardOrTrap = (m) => m.item.level === "hard" || m.item.level === "trap";

    const masteredNowIds = allMistakes.filter((m) => retryMap[m.item.id] === m.item.correct).map((m) => m.item.id);
    const hardTrapCount = allMistakes.filter(isHardOrTrap).length;

    const sq = (mv.search || "").trim().toLowerCase();
    const filtered = allMistakes.filter((entry) => {
      const it = entry.item;
      if (mv.category === "lectures" && !isLectureMistake(entry)) return false;
      if (mv.category === "sheets" && !isSheetMistake(entry)) return false;
      if (mv.category === "exams" && !isExamMistake(entry)) return false;
      if (mv.category === "hard" && !isHardOrTrap(entry)) return false;
      if (mv.level !== "all" && (it.level || "medium") !== mv.level) return false;
      if (!sq) return true;
      return [it.unit, it.tag, it.sourceLabel, it.q, it.qAr, ...(it.options || []), it.expEn, it.expAr].join(" ").toLowerCase().includes(sq);
    });

    const letters = ["A", "B", "C", "D"];
    const cardsHtml = filtered.map((entry, idx) => {
      const q = entry.item;
      const meta = entry.meta || {};
      const picked = retryMap[q.id];
      const answered = picked !== undefined;
      const isCorrect = answered && picked === q.correct;
      const lessonMatch = /^lq-(lec\d+|sh\d+)-/.exec(q.id);
      const lessonId = lessonMatch ? lessonMatch[1] : null;
      return `<article class="quiz-card" style="${isCorrect ? "border-color:var(--success);" : "border-left:4px solid var(--danger);"}">
        <div class="q-card-badges" style="margin-bottom:10px;align-items:center;">
          <span class="badge badge-red">❌ Mistake #${idx + 1}</span>
          ${renderLevelBadge(q.level)}
          <span class="badge badge-warn">Missed ×${meta.wrongCount || 1}</span>
          <span class="badge badge-blue">${escapeHtml(q.unit || q.sourceLabel || "Question Bank")}</span>
          <div style="margin-inline-start:auto;display:flex;gap:6px;">
            ${lessonId ? `<button class="btn btn-outline btn-sm" data-m-lesson="${escapeHtml(lessonId)}" type="button" style="padding:3px 9px;font-size:0.75rem;">📖 Review</button>` : ""}
            <button class="btn btn-outline btn-sm" data-m-remove="${escapeHtml(q.id)}" type="button" style="padding:3px 9px;font-size:0.75rem;">✕ Remove</button>
          </div>
        </div>
        <div class="bilingual-pair"><div class="en-block"><strong>${formatRich(q.q)}</strong></div>${q.qAr ? `<div class="ar-block">${formatRich(q.qAr)}</div>` : ""}</div>
        <div class="quiz-options">
          ${(q.options || []).map((opt, oIdx) => {
            let cls = "quiz-opt";
            if (answered) { if (oIdx === q.correct) cls += " correct"; else if (oIdx === picked) cls += " wrong"; }
            return `<button class="${cls}" type="button" data-m-qid="${escapeHtml(q.id)}" data-m-oidx="${oIdx}"><span class="quiz-opt-letter">${letters[oIdx] || oIdx + 1}</span><span>${formatRich(opt)}</span></button>`;
          }).join("")}
        </div>
        <div class="quiz-feedback ${answered ? "show " + (isCorrect ? "is-correct" : "is-wrong") : ""}">
          ${answered ? `<div class="quiz-feedback-status">${isCorrect ? "✅ Mastered! · ممتاز!" : "❌ Still wrong — review & retry!"}</div>
            <div class="bilingual-pair"><div class="en-block">${formatRich(q.expEn)}</div><div class="ar-block">${formatRich(q.expAr)}</div></div>
            <div style="margin-top:10px;">${isCorrect ? `<button class="btn btn-sm" style="background:var(--success);color:#fff;font-weight:700;" data-m-remove="${escapeHtml(q.id)}" type="button">✅ Remove from Mistakes</button>` : `<button class="btn btn-outline btn-sm" data-m-retry="${escapeHtml(q.id)}" type="button">↺ Try Again</button>`}</div>` : ""}
        </div>
      </article>`;
    }).join("");

    main.innerHTML = `
      <header class="lesson-header">
        <span class="badge badge-red">🎯 Personal Mistakes Branch · قسم أخطائي الشخصي</span>
        <h1 class="en-block">My Mistakes Bank — Review &amp; Master Every Missed Question</h1>
        <div class="lesson-ar-title ar-block">قسم أخطائي للمراجعة — كل سؤال تغلط فيه بيتحفظ هنا تلقائياً على جهازك</div>
      </header>
      <div class="mcq-scoreboard">
        <div class="mcq-score-stat"><strong style="color:var(--danger);">${allMistakes.length}</strong><span>Pending Mistakes</span></div>
        <div class="mcq-score-stat"><strong style="color:var(--success);">${masteredNowIds.length}</strong><span>Fixed Now</span></div>
        <div class="mcq-score-stat"><strong style="color:var(--warn);">${hardTrapCount}</strong><span>Hard &amp; Traps</span></div>
        <div style="margin-inline-start:auto;display:flex;gap:8px;flex-wrap:wrap;">
          ${allMistakes.length ? `<button id="m-print-pdf" class="btn btn-sm" style="background:linear-gradient(135deg,#dc2626,#7c3aed);color:#fff;font-weight:800;" type="button">📥 Save PDF · حفظ PDF</button>
            <button id="m-export-sheet" class="btn btn-outline btn-sm" type="button">🌐 Offline HTML</button>
            <button id="m-retry-all" class="btn btn-primary btn-sm" type="button">🔄 Retry All</button>` : ""}
          ${masteredNowIds.length ? `<button id="m-clear-mastered" class="btn btn-sm" style="background:var(--success);color:#fff;font-weight:700;" type="button">✅ Clear ${masteredNowIds.length} Mastered</button>` : ""}
          ${allMistakes.length ? `<button id="m-clear-all" class="btn btn-outline btn-sm" type="button">🗑️ Clear All</button>` : ""}
        </div>
      </div>
      ${allMistakes.length ? `<section class="search-panel">
        <div class="search-input-wrap"><span class="search-icon">🔍</span><input id="m-search-input" class="search-input" type="search" value="${escapeHtml(mv.search)}" placeholder="Search your mistakes..." /></div>
        <div class="filter-pills">
          ${[["all", `All (${allMistakes.length})`], ["lectures", `📚 Lectures (${allMistakes.filter(isLectureMistake).length})`], ["sheets", `📄 Sheets (${allMistakes.filter(isSheetMistake).length})`], ["exams", `📝 Practice & Traps (${allMistakes.filter(isExamMistake).length})`], ["hard", `🔥 Hard & Traps (${hardTrapCount})`]]
            .map(([val, lbl]) => `<button class="pill-btn ${mv.category === val ? "active" : ""}" data-m-cat="${val}" type="button">${lbl}</button>`).join("")}
        </div>
      </section>${filtered.length ? cardsHtml : `<div class="empty-state">No mistakes match this filter.</div>`}`
      : `<div class="empty-state" style="padding:44px 20px;border:2px dashed var(--success);">
          <div style="font-size:2.4rem;margin-bottom:8px;">🏆</div>
          <div class="en-block" style="font-size:1.15rem;font-weight:800;color:var(--success);">Zero Mistakes Pending — Clean Slate!</div>
          <div class="ar-block" style="font-size:1.05rem;font-weight:800;color:var(--success);margin-top:4px;">ممتاز! مفيش أي أخطاء متبقية حالياً!</div>
          <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button id="m-go-mcq" class="btn btn-primary btn-sm" type="button">✅ Practice Interactive MCQs</button>
            <button id="m-go-pack" class="btn btn-outline btn-sm" type="button">📚 Final Blueprint Pack</button>
          </div>
        </div>`}
    `;

    document.getElementById("m-go-mcq")?.addEventListener("click", () => { state.qbank.tab = "mcq"; navigate("exams"); });
    document.getElementById("m-go-pack")?.addEventListener("click", () => navigate("exampack"));
    document.getElementById("m-export-sheet")?.addEventListener("click", () => {
      const targetList = filtered.length ? filtered : allMistakes;
      if (!targetList.length) return;
      const blob = new Blob([buildMistakesStudySheetHtml(targetList, mv.category)], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href = url; a.download = `my-automata-mistakes-${targetList.length}q.html`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    document.getElementById("m-print-pdf")?.addEventListener("click", () => {
      const targetList = filtered.length ? filtered : allMistakes;
      if (!targetList.length) return;
      printCleanMcqPdf(targetList, "🎯 My Automata AI 311 Mistakes Review Sheet", "ملخص أخطائي للمراجعة قبل الامتحان", mv.category, `My-Automata-Mistakes-${targetList.length}Q`);
    });
    document.getElementById("m-retry-all")?.addEventListener("click", () => { state.mistakesView.retryAnswers = {}; renderMistakes(); });
    document.getElementById("m-clear-mastered")?.addEventListener("click", () => { masteredNowIds.forEach((id) => removeMistake(id)); renderMistakes(); });
    document.getElementById("m-clear-all")?.addEventListener("click", () => {
      if (confirm("Clear your entire Mistakes Bank?\nهل تريد مسح كل قائمة أخطائي؟")) { state.mistakes = {}; state.mistakesView.retryAnswers = {}; saveState(); updateMistakesBadge(); renderMistakes(); }
    });
    document.getElementById("m-search-input")?.addEventListener("input", (e) => {
      state.mistakesView.search = e.target.value; const pos = e.target.selectionStart; renderMistakes();
      const fresh = document.getElementById("m-search-input"); if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
    });
    document.querySelectorAll("[data-m-cat]").forEach((btn) => btn.addEventListener("click", () => { state.mistakesView.category = btn.dataset.mCat; renderMistakes(); }));
    const byId = new Map(allMistakes.map((e) => [e.item.id, e.item]));
    document.querySelectorAll("[data-m-qid]").forEach((btn) => btn.addEventListener("click", () => {
      const id = btn.dataset.mQid, oIdx = Number(btn.dataset.mOidx), item = byId.get(id);
      if (!item) return; const y = window.scrollY;
      state.mistakesView.retryAnswers[id] = oIdx;
      if (oIdx !== item.correct) recordMistake(id, oIdx);
      renderMistakes(); window.scrollTo(0, y);
    }));
    document.querySelectorAll("[data-m-remove]").forEach((btn) => btn.addEventListener("click", () => { const y = window.scrollY; removeMistake(btn.dataset.mRemove); renderMistakes(); window.scrollTo(0, y); }));
    document.querySelectorAll("[data-m-retry]").forEach((btn) => btn.addEventListener("click", () => { const y = window.scrollY; delete state.mistakesView.retryAnswers[btn.dataset.mRetry]; renderMistakes(); window.scrollTo(0, y); }));
    document.querySelectorAll("[data-m-lesson]").forEach((btn) => btn.addEventListener("click", () => navigate("lesson:" + btn.dataset.mLesson)));
  }

  // ==================== VIEW 7: BILINGUAL FLIP FLASHCARDS ====================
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
      pool = [...fv.order.map((id) => byId.get(id)).filter(Boolean), ...pool.filter((c) => !fv.order.includes(c.id))];
    }

    if (fv.idx >= pool.length) fv.idx = 0;
    if (fv.idx < 0) fv.idx = Math.max(0, pool.length - 1);
    const card = pool[fv.idx] || null;
    const cardStatus = card ? marks[card.id] || "learning" : "learning";

    const printFlashcardsPdf = () => {
      const list = pool.length ? pool : allCards;
      if (!list.length) return;
      const cardsHtml = list.map((c, i) => `
        <article class="pdf-card" style="border-left-color:#7c3aed;">
          <div class="pdf-meta"><span class="pdf-pill" style="background:#7c3aed;color:#fff;">Card #${i + 1}</span><span class="pdf-pill" style="background:#dbeafe;color:#1e40af;">${escapeHtml(c.tag)}</span></div>
          <div class="pdf-q-en">${formatRich(c.qEn)}</div>
          <div class="pdf-q-ar" dir="rtl">${formatRich(c.qAr)}</div>
          <div class="pdf-exp"><div class="pdf-exp-head">✅ Key Answer · الإجابة السريعة</div><div>${formatRich(c.aEn)}</div><div class="pdf-exp-ar" dir="rtl">${formatRich(c.aAr)}</div></div>
        </article>`).join("");
      let sheet = document.getElementById("pdf-print-sheet");
      if (!sheet) { sheet = document.createElement("div"); sheet.id = "pdf-print-sheet"; document.body.appendChild(sheet); }
      sheet.innerHTML = `<header class="pdf-hero" style="background:linear-gradient(135deg,#5b21b6,#0f766e)!important;"><h1>🃏 Automata AI 311 — Rapid-Fire Flashcards</h1><div class="pdf-ar" dir="rtl">بطاقات الحفظ والمراجعة السريعة (${list.length} بطاقة)</div><div class="pdf-sub">Math · DFA/NFA-λ · RE↔FA · Chomsky/CFG · NPDA · BY Kerolos Tadros</div></header>${cardsHtml}<div class="pdf-foot">Automata Study Hub (AI 311) · BY <strong>Kerolos Tadros</strong></div>`;
      const prevTitle = document.title; document.title = `Automata-AI311-Flashcards-${list.length}`;
      document.body.classList.add("printing-pdf-sheet");
      const cleanup = () => { document.body.classList.remove("printing-pdf-sheet"); document.title = prevTitle; };
      window.addEventListener("afterprint", cleanup, { once: true });
      setTimeout(() => { window.print(); setTimeout(cleanup, 4000); }, 80);
    };

    main.innerHTML = `
      <header class="lesson-header">
        <span class="badge badge-purple">🃏 Rapid-Fire Flip Cards · بطاقات الحفظ السريع</span>
        <h1 class="en-block">Automata AI 311 Flashcards (${allCards.length} High-Yield Cards)</h1>
        <div class="lesson-ar-title ar-block">بطاقات المراجعة السريعة (${allCards.length} بطاقة — كل القوانين والتوابلز وخوارزميات التحويل وفخاخ الريكوردات)</div>
        <p class="en-block" style="color:var(--text-muted);font-size:0.88rem;">Click card (or <kbd>Space</kbd>) to flip · <kbd>←</kbd>/<kbd>→</kbd> to navigate · Save PDF for offline phone review!</p>
      </header>
      <div class="mcq-scoreboard">
        <div class="mcq-score-stat"><strong style="color:var(--success);">${knownCount}</strong><span>Known · حفظتها</span></div>
        <div class="mcq-score-stat"><strong style="color:var(--warn);">${learningCount}</strong><span>Learning · مراجعة</span></div>
        <div class="mcq-score-stat"><strong style="color:var(--purple);">${pool.length ? fv.idx + 1 : 0} / ${pool.length}</strong><span>Current Card</span></div>
        <div style="margin-inline-start:auto;display:flex;gap:8px;flex-wrap:wrap;">
          <button id="fc-save-pdf" class="btn btn-sm" style="background:linear-gradient(135deg,#6d28d9,#0f766e);color:#fff;font-weight:800;" type="button">📥 Save PDF (${pool.length})</button>
          <button id="fc-shuffle" class="btn btn-outline btn-sm" type="button">🔀 Shuffle</button>
          <button id="fc-reset-marks" class="btn btn-outline btn-sm" type="button">↺ Reset Marks</button>
        </div>
      </div>
      <section class="search-panel" style="padding:12px 16px;">
        <div class="filter-pills">
          ${[
            ["all", `All (${allCards.length}) · الكل`],
            ["learning", `⏳ Learning (${learningCount})`],
            ["known", `✅ Known (${knownCount})`],
            ["math", `🔢 Sets & Math (${allCards.filter((c) => c.cat === "math").length})`],
            ["fa", `⚙️ DFA / NFA-λ (${allCards.filter((c) => c.cat === "fa").length})`],
            ["re", `✨ RE ↔ FA (${allCards.filter((c) => c.cat === "re").length})`],
            ["cfg", `🌳 Grammars & Chomsky (${allCards.filter((c) => c.cat === "cfg").length})`],
            ["pda", `📚 NPDA & Stack (${allCards.filter((c) => c.cat === "pda").length})`]
          ].map(([val, lbl]) => `<button class="pill-btn ${fv.cat === val ? "active" : ""}" data-fc-cat="${val}" type="button">${lbl}</button>`).join("")}
        </div>
      </section>
      ${card ? `<div class="fc-stage">
        <div class="fc-card ${fv.flipped ? "is-flipped" : ""}" id="fc-card-box" tabindex="0" role="button">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="fc-side-tag">${fv.flipped ? "✅ ANSWER · الإجابة" : "❓ QUESTION · السؤال"}</span>
            <div style="display:flex;gap:6px;"><span class="badge badge-blue">${escapeHtml(card.tag)}</span><span class="badge ${cardStatus === "known" ? "badge-green" : "badge-warn"}">${cardStatus === "known" ? "✓ Known" : "⏳ Learning"}</span></div>
          </div>
          <div class="fc-body">${fv.flipped ? `<div class="en-block">${formatRich(card.aEn)}</div><div class="ar-block" dir="rtl">${formatRich(card.aAr)}</div>` : `<div class="en-block">${formatRich(card.qEn)}</div><div class="ar-block" dir="rtl">${formatRich(card.qAr)}</div>`}</div>
          <div class="fc-hint"><span>${fv.flipped ? "👆 Click (or Space) to show Question" : "👆 Click (or Space) to reveal Answer · اضغط لإظهار الإجابة"}</span><span>Card ${fv.idx + 1} of ${pool.length}</span></div>
        </div>
      </div>
      <div class="fc-controls">
        <button id="fc-prev" class="btn btn-outline btn-sm" type="button">← Previous</button>
        <button id="fc-flip-btn" class="btn btn-primary btn-sm" type="button">🔄 ${fv.flipped ? "Show Question" : "Reveal Answer"}</button>
        <button id="fc-mark-learning" class="btn btn-sm" style="background:var(--warn);color:#fff;font-weight:700;" type="button">🔁 Still Learning</button>
        <button id="fc-mark-known" class="btn btn-sm" style="background:var(--success);color:#fff;font-weight:700;" type="button">✅ Got It! · حفظتها</button>
        <button id="fc-next" class="btn btn-outline btn-sm" type="button">Next →</button>
      </div>` : `<div class="empty-state">🎉 No cards in this filter!</div>`}
    `;

    document.getElementById("fc-save-pdf")?.addEventListener("click", printFlashcardsPdf);
    document.getElementById("fc-shuffle")?.addEventListener("click", () => {
      const ids = pool.map((c) => c.id);
      for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
      fv.order = ids; fv.idx = 0; fv.flipped = false; renderFlashcards();
    });
    document.getElementById("fc-reset-marks")?.addEventListener("click", () => {
      if (confirm("Reset all flashcard marks?")) { state.flashcards = {}; fv.idx = 0; fv.flipped = false; saveState(); renderSidebar(); renderFlashcards(); }
    });
    document.querySelectorAll("[data-fc-cat]").forEach((btn) => btn.addEventListener("click", () => { fv.cat = btn.dataset.fcCat; fv.order = null; fv.idx = 0; fv.flipped = false; renderFlashcards(); }));
    const doFlip = () => { fv.flipped = !fv.flipped; renderFlashcards(); };
    const doStep = (delta) => { if (!pool.length) return; fv.idx = (fv.idx + delta + pool.length) % pool.length; fv.flipped = false; renderFlashcards(); };
    document.getElementById("fc-card-box")?.addEventListener("click", doFlip);
    document.getElementById("fc-flip-btn")?.addEventListener("click", doFlip);
    document.getElementById("fc-prev")?.addEventListener("click", () => doStep(-1));
    document.getElementById("fc-next")?.addEventListener("click", () => doStep(1));
    document.getElementById("fc-mark-known")?.addEventListener("click", () => { if (!card) return; state.flashcards[card.id] = "known"; saveState(); renderSidebar(); doStep(1); });
    document.getElementById("fc-mark-learning")?.addEventListener("click", () => { if (!card) return; state.flashcards[card.id] = "learning"; saveState(); renderSidebar(); doStep(1); });
  }

  // ==================== VIEW 8: SMART BACKLOG & EXAM STUDY PLANNER ====================
  const PLANNER_UNIT_META = {
    lec1: { hrs: 0.75, crashHrs: 0.5, hiRank: 13, tipEn: "Sets, Relations, Induction, Alphabet/Strings & Proof Basics", tipAr: "المجموعات والعلاقات والاستقراء الرياضي وأساسيات الأبجدية والـ Strings" },
    lec2: { hrs: 0.75, crashHrs: 0.5, hiRank: 14, tipEn: "Formal Languages, Grammar Intro & String Operations", tipAr: "اللغات الرسمية ومقدمة الـ Grammars وعمليات الـ Concatenation/Star" },
    lec3: { hrs: 1.25, crashHrs: 1.0, hiRank: 6, tipEn: "DFA 5-Tuple, δ*, Acceptance, Dead States & Midterm 1 Core", tipAr: "أساسيات الـ DFA والـ Dead States وحلول ميدتيرم 1" },
    lec4: { hrs: 1.75, crashHrs: 1.25, hiRank: 4, tipEn: "NFA & Subset Construction Table — Guaranteed Exam Question!", tipAr: "الـ NFA وتحويل NFA → DFA بالجدول — سؤال مضمون في الامتحان!" },
    lec5: { hrs: 1.25, crashHrs: 1.0, hiRank: 5, tipEn: "NFA-λ, λ-Closure(q) & Regular Expressions Rules", tipAr: "الـ NFA-λ وحساب λ-Closure وقوانين الـ Regular Expressions" },
    lec6: { hrs: 2.0, crashHrs: 1.5, hiRank: 3, tipEn: "RE ↔ FA (Thompson & State Elimination) — High-Yield Final!", tipAr: "التحويل RE ↔ FA وخوارزمية State Elimination — ركز عليها جداً!" },
    lec7: { hrs: 1.75, crashHrs: 1.5, hiRank: 1, tipEn: "Grammars, Chomsky Hierarchy, FA ⇔ RG & Final Essay Blueprint!", tipAr: "🔥 أهم محاضرة للفاينال: Chomsky + FA ⇔ RG + خريطة السؤال المقالي (5–6 أجزاء)!" },
    lec8: { hrs: 2.0, crashHrs: 1.5, hiRank: 2, tipEn: "NPDA 7-Tuple, Stack Traces, a^n b^n & Palindromes (TM Excluded!)", tipAr: "🔥 ثاني أهم محاضرة: الـ NPDA والـ Stack والـ Palindromes (الـ TM ملغية!)" },
    sh1: { hrs: 0.5, crashHrs: 0.25, hiRank: 16, tipEn: "Official Sheet 1 — Sets, Relations & Induction Drills", tipAr: "تطبيق سريع على شيت 1 (أساسيات ومفاهيم)" },
    sh2: { hrs: 0.5, crashHrs: 0.25, hiRank: 15, tipEn: "Official Sheet 2 — Languages & Grammar Drills", tipAr: "تطبيق سريع على شيت 2 (اللغات والقواعد)" },
    sh3: { hrs: 0.75, crashHrs: 0.5, hiRank: 12, tipEn: "Official Sheet 3 — DFA Design & Transition Tables", tipAr: "شيت 3: تصميم DFA وجداول الانتقال" },
    sh4: { hrs: 0.75, crashHrs: 0.5, hiRank: 11, tipEn: "Official Sheet 4 — NFA & Subset Construction Practice", tipAr: "شيت 4: تدريبات NFA و Subset Construction" },
    sh5: { hrs: 0.75, crashHrs: 0.5, hiRank: 10, tipEn: "Official Sheet 5 — NFA-λ & Regular Expression Practice", tipAr: "شيت 5: تدريبات λ-Closure والـ Regular Expressions" },
    sh6: { hrs: 0.75, crashHrs: 0.5, hiRank: 9, tipEn: "Official Sheet 6 — RE ↔ FA & State Elimination Drills", tipAr: "شيت 6: مسائل تحويل RE ↔ FA وحذف الحالات" },
    sh7: { hrs: 0.75, crashHrs: 0.5, hiRank: 8, tipEn: "Official Sheet 7 — CFG, Derivations, Trees & FA ⇔ RG", tipAr: "شيت 7: مسائل CFG والـ Parse Trees و FA ⇔ RG" },
    sh8: { hrs: 1.0, crashHrs: 0.75, hiRank: 7, tipEn: "Official Sheet 8 — NPDA Design & Stack Execution Traces", tipAr: "شيت 8: مسائل وتصميم الـ NPDA وتتبع الـ Stack" }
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

    // Build ordered unit pool
    const seqUnits = [];
    const maxLen = Math.max(D.lectures.length, D.sections.length);
    for (let i = 0; i < maxLen; i++) {
      if (D.lectures[i]) seqUnits.push(D.lectures[i]);
      if (cfg.includeSheets && D.sections[i]) seqUnits.push(D.sections[i]);
    }

    let orderedUnits = [...seqUnits];
    if (cfg.priority === "high-yield") {
      orderedUnits.sort((a, b) => ((PLANNER_UNIT_META[a.id] && PLANNER_UNIT_META[a.id].hiRank) || 99) - ((PLANNER_UNIT_META[b.id] && PLANNER_UNIT_META[b.id].hiRank) || 99));
    } else if (cfg.priority === "crash") {
      // Crash mode prioritizes core lectures (lec7, lec8, lec6, lec4, lec5, lec3, lec1, lec2) first
      orderedUnits.sort((a, b) => ((PLANNER_UNIT_META[a.id] && PLANNER_UNIT_META[a.id].hiRank) || 99) - ((PLANNER_UNIT_META[b.id] && PLANNER_UNIT_META[b.id].hiRank) || 99));
    }

    const totalUnitsInScope = orderedUnits.length;
    const alreadyDoneCount = orderedUnits.filter((u) => !!state.completed[u.id] && !plannerSessionKept.has(u.id)).length;

    const activeUnits = orderedUnits.filter((u) => {
      if (cfg.scope === "all") return true;
      return !state.completed[u.id] || plannerSessionKept.has(u.id);
    });

    const studyTasks = activeUnits.map((u) => {
      const meta = PLANNER_UNIT_META[u.id] || { hrs: 1.0, crashHrs: 0.75, tipEn: u.summary, tipAr: u.summaryAr };
      const hrs = cfg.priority === "crash" ? meta.crashHrs : meta.hrs;
      return {
        id: "unit:" + u.id,
        unitId: u.id,
        kind: u.kind,
        hrs,
        titleEn: `${u.badge} — ${u.shortTitle}`,
        titleAr: `${u.kind === "lecture" ? "📚" : "📝"} ${u.shortTitleAr}`,
        subEn: cfg.priority === "crash" ? `⚡ Crash Fast-Track: ${meta.tipEn}` : meta.tipEn,
        subAr: cfg.priority === "crash" ? `⚡ مراجعة سريعة (إنقاذ): ${meta.tipAr}` : meta.tipAr,
        actionType: "lesson",
        actionTarget: u.id,
        actionLabel: "Open →"
      };
    });

    // Review / Mock / Mistakes tasks
    const activeMistakes = getActiveMistakeItems().length;
    const reviewTasks = [];
    if (cfg.includeMocks) {
      reviewTasks.push({
        id: "rev:practice30",
        unitId: null,
        kind: "review",
        hrs: cfg.priority === "crash" ? 0.75 : 1.0,
        titleEn: "🔥 Official 30-Q Practice Sheet (All Exam Traps)",
        titleAr: "🔥 حل الـ Practice Sheet الرسمي (30 سؤال — فخاخ الامتحان)",
        subEn: "Solve every question in MCQ Bank → Practice Sheet filter & review explanations.",
        subAr: "حل الـ 30 سؤال بتوع الدكتور كاملين في بنك الاختياري وركز على شرح كل فخ.",
        actionType: "practice",
        actionTarget: "exams",
        actionLabel: "Start 30Q →"
      });
      reviewTasks.push({
        id: "rev:mocks",
        unitId: null,
        kind: "review",
        hrs: cfg.priority === "crash" ? 0.5 : 0.75,
        titleEn: "⏱️ 2× Timed Mock Exams (15 Qs · 15 Min) + Final Essay Blueprint",
        titleAr: "⏱️ امتحانين تجريبيين بالتايمر + مراجعة شكل السؤال المقالي (5–6 أجزاء)",
        subEn: "Test speed under exam pressure & trace 1 Subset + 1 State Elimination + 1 NPDA on paper.",
        subAr: "جرب تحل بالتايمر وطبق بيدك مسألة Subset + State Elimination + NPDA على ورقة.",
        actionType: "mock",
        actionTarget: "exams",
        actionLabel: "Mock Exam →"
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
        titleEn: "🃏 Rapid Flashcards Flip + Quick Cheatsheet Scan",
        titleAr: "🃏 تقليب بطاقات الحفظ السريع + قراءة ورقة القوانين والـ Tuples",
        subEn: "Zero heavy math — just refresh DFA/NFA/PDA 5-7 tuples, Chomsky 0–3 & FA ⇔ RG.",
        subAr: "مراجعة خفيفة بدون ضغط: Tuples الـ DFA/NFA/PDA وهرم Chomsky وشروط القبول.",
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
        subEn: "Read saved Mistakes PDF + Cheatsheet traps, breathe calmly — you got this!",
        subAr: "اقرأ الـ Cheatsheet وملف أخطائك قبل اللجنة بنص ساعة وادخل مطمن!",
        actionType: "route",
        actionTarget: "cheatsheet",
        actionLabel: "Cheatsheet →"
      }
    ];

    const allWorkTasks = [...studyTasks, ...reviewTasks];
    const totalNeededHrs = Number(allWorkTasks.reduce((s, t) => s + t.hrs, 0).toFixed(2));

    // Create day buckets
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

    // Bin-pack tasks chronologically into studyDays respecting day capacities
    let curDay = 0;
    allWorkTasks.forEach((task) => {
      while (curDay < studyDays.length - 1) {
        const d = studyDays[curDay];
        const effCap = d.cap * scaleFactor;
        // Put task on current day if empty, or if adding it stays within cap (+0.26h small grace so tiny sheets don't spill awkwardly)
        if (d.tasks.length === 0 || d.usedHrs + task.hrs <= effCap + 0.26) {
          break;
        }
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
        <div>⚠️ <span class="en-inline">Selected exam date (${escapeHtml(cfg.examDate)}) has already passed! Pick a new date to build your schedule.</span> <span class="ar-inline" dir="rtl">تاريخ الامتحان المختار فات — اختار تاريخ جديد عشان نعملك الجدول!</span></div>
        <button id="pl-fix-date" class="btn btn-sm btn-primary" type="button">📅 Set +3 Days · اضبط بعد 3 أيام</button>
      </div>`;
    } else if (plan.remainingUnitCount === 0 && cfg.scope === "backlog") {
      statusBannerHtml = `<div class="planner-status-bar ok">
        <div>🎉 <span class="en-inline">Zero backlog! All ${plan.totalUnitsInScope} units are marked Completed — only Practice, Mocks &amp; Light Review remain!</span> <span class="ar-inline" dir="rtl">ممتاز! مفيش أي متراكم عليك — خلصت كل الوحدات ومش فاضل غير حل الامتحانات والمراجعة!</span></div>
        <button id="pl-switch-all" class="btn btn-sm btn-outline" type="button">📚 Plan Full Review · جدول مراجعة شاملة</button>
      </div>`;
    } else if (plan.statusKind === "ok") {
      statusBannerHtml = `<div class="planner-status-bar ok">
        <div>🟢 <span class="en-inline">Comfortable Pace! Needed: ${plan.totalNeededHrs}h · Available: ${plan.totalAvailHrs}h (${plan.diffDays} day${plan.diffDays === 1 ? "" : "s"} until exam).</span> <span class="ar-inline" dir="rtl">الجدول مريح ومناسب جداً! المطلوب ${plan.totalNeededHrs} ساعة ومتاحلك ${plan.totalAvailHrs} ساعة قبل الامتحان.</span></div>
        <span class="badge badge-green">${planPct}% Done · ${donePlanTasks}/${allPlanTasks.length}</span>
      </div>`;
    } else if (plan.statusKind === "warn") {
      statusBannerHtml = `<div class="planner-status-bar warn">
        <div>🟡 <span class="en-inline">Intensive Pace: Needed ${plan.totalNeededHrs}h vs ${plan.totalAvailHrs}h available — balanced across your days (+${(plan.totalNeededHrs - plan.totalAvailHrs).toFixed(1)}h extra).</span> <span class="ar-inline" dir="rtl">جدول مكثف شوية: المطلوب ${plan.totalNeededHrs} ساعة مقابل ${plan.totalAvailHrs} متاح — وزّعناهم بالتساوي على أيامك!</span></div>
        <button id="pl-try-crash" class="btn btn-sm" style="background:var(--warn);color:#fff;font-weight:800;" type="button">⚡ Try Crash Mode · خطة الإنقاذ</button>
      </div>`;
    } else {
      statusBannerHtml = `<div class="planner-status-bar tight">
        <div>🔴 <span class="en-inline">Tight Crunch! Needed ${plan.totalNeededHrs}h vs ${plan.totalAvailHrs}h available. Increase daily hours, uncheck sheets, or switch to Emergency Crash Mode!</span> <span class="ar-inline" dir="rtl">الوقت ضيق (${plan.totalNeededHrs} ساعة محتاجة في ${plan.totalAvailHrs} ساعة متاحة) — فعّل خطة الإنقاذ السريع أو زود ساعات المذاكرة!</span></div>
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
          : `<div class="empty-state" style="padding:14px;">✨ Free / Buffer Day! Use for extra Mock Exams or rest. · يوم فاضي احتياطي للمراجعة أو الراحة!</div>`;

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
                  <div style="font-weight:800;font-size:0.9rem;color:#0f172a;">${escapeHtml(t.titleEn)} <span style="font-size:0.76rem;color:#6d28d9;">(${t.hrs}h)</span></div>
                  <div dir="rtl" style="font-weight:700;font-size:0.86rem;color:#1e40af;">${escapeHtml(t.titleAr)}</div>
                  <div dir="rtl" style="font-size:0.78rem;color:#475569;">${escapeHtml(t.subAr)}</div>
                </div>
              </div>`;
            })
            .join("");
          return `<article class="pdf-card" style="border-left-color:${day.isExamDay ? "#0d9488" : "#d97706"};">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;border-bottom:1px solid #e2e8f0;padding-bottom:6px;">
              <strong style="font-size:0.98rem;color:#0f172a;">${escapeHtml(day.label.tagEn)} — ${escapeHtml(day.label.en)} · ${escapeHtml(day.label.ar)}</strong>
              <span class="pdf-pill" style="background:#fef3c7;color:#92400e;">${day.usedHrs}h · ${day.tasks.length} tasks</span>
            </div>
            ${rows || `<div style="font-size:0.85rem;color:#64748b;">Buffer / Extra Mock Review Day</div>`}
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
        <header class="pdf-hero" style="background:linear-gradient(135deg,#b45309,#5b21b6)!important;">
          <h1>📅 Automata AI 311 — Smart Study &amp; Backlog Plan</h1>
          <div class="pdf-ar" dir="rtl">جدول لمّ المنهج والمتراكم حتى امتحان يوم ${escapeHtml(cfg.examDate)} (${plan.totalNeededHrs} ساعة · ${planPct}% مكتمل)</div>
          <div class="pdf-sub">Generated: ${escapeHtml(nowStr)} · Mode: ${escapeHtml(cfg.scope)} / ${escapeHtml(cfg.priority)} · BY Kerolos Tadros</div>
        </header>
        ${dayCards}
        <div class="pdf-foot">Automata Study Hub (AI 311) · BY <strong>Kerolos Tadros</strong></div>`;
      const prevTitle = document.title;
      document.title = `Automata-AI311-Study-Plan-${cfg.examDate}`;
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
        <h1 class="en-block">Auto-Schedule Your Syllabus &amp; Backlog Before Exam Day</h1>
        <div class="lesson-ar-title ar-block">جدول ذكي يلمّلك المنهج والمتراكم تلقائياً حسب تاريخ امتحانك وساعاتك المتاحة</div>
        <p class="en-block" style="color:var(--text-muted);font-size:0.88rem;">Automatically detects what you haven't finished yet (<strong>${plan.alreadyDoneCount}/${plan.totalUnitsInScope} already done</strong>), respects half-days (e.g. errands today), syncs checkboxes directly with your Study Hub progress, and exports to PDF!</p>
        <p class="ar-block" style="color:var(--text-muted);font-size:0.88rem;">بيقرأ أوتوماتيك إيه اللي لسه مخلصتوش في المادة (<strong>خلصت ${plan.alreadyDoneCount} من ${plan.totalUnitsInScope}</strong>)، وبيقسم المتراكم على الأيام الباقية لحد الامتحان — وأي درس تعلّم عليه هنا بيتحفظ في تقدمك في الموقع كله، وتقدر تحفظ الجدول PDF بضغطة واحدة!</p>
      </header>

      <section class="planner-config">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <strong style="font-size:0.9rem;color:var(--primary);">⚡ Quick Presets · خطط جاهزة بضغطة واحدة:</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" id="pl-preset-mon" type="button">🎯 Exam Plan (4.5h Today · 7.5h/day)</button>
            <button class="btn btn-outline btn-sm" id="pl-preset-crash" type="button">⚡ 24h Emergency Crash</button>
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
              <option value="sequential" ${cfg.priority === "sequential" ? "selected" : ""}>1→8 Sequential · بالترتيب الطبيعي</option>
              <option value="high-yield" ${cfg.priority === "high-yield" ? "selected" : ""}>🎯 High-Yield First · الأهم في الفاينال أولاً</option>
              <option value="crash" ${cfg.priority === "crash" ? "selected" : ""}>⚡ Emergency Crash · إنقاذ سريع للمتراكم</option>
            </select>
          </div>
        </div>

        <div class="planner-checks">
          <label><input id="pl-inc-sheets" type="checkbox" ${cfg.includeSheets ? "checked" : ""} /> 📝 Include Official Sheets 1–8 · ضمّن الشيتات</label>
          <label><input id="pl-inc-mocks" type="checkbox" ${cfg.includeMocks ? "checked" : ""} /> ⏱️ Include Practice 30Q, Mocks &amp; Mistakes · ضمّن الامتحانات والأخطاء</label>
          <label><input id="pl-light-morn" type="checkbox" ${cfg.lightExamMorning ? "checked" : ""} /> ☕ Keep Exam Morning Light · خلّي صبح الامتحان مراجعة خفيفة</label>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="pl-save-pdf" class="btn btn-sm" style="background:linear-gradient(135deg,#d97706,#6d28d9);color:#fff;font-weight:800;" type="button">📥 Save Plan PDF · حفظ الجدول PDF</button>
            <button id="pl-repack" class="btn btn-outline btn-sm" type="button">🔄 Re-pack Remaining Backlog · أعد توزيع المتبقي</button>
            <button id="pl-reset-rev" class="btn btn-outline btn-sm" type="button">↺ Reset Review Checks</button>
          </div>
          <span style="font-size:0.8rem;color:var(--text-soft);font-weight:700;">💾 Auto-synced with Sidebar &amp; Home · متزامن أوتوماتيك مع تقدمك</span>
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

    // Bind config controls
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
      const v = Math.min(16, Math.max(0.5, Number(e.target.value) || 4));
      updateCfg({ todayHours: v });
    });
    document.getElementById("pl-daily-hrs")?.addEventListener("change", (e) => {
      const v = Math.min(16, Math.max(1, Number(e.target.value) || 6));
      updateCfg({ dailyHours: v });
    });
    document.getElementById("pl-scope")?.addEventListener("change", (e) => updateCfg({ scope: e.target.value }));
    document.getElementById("pl-priority")?.addEventListener("change", (e) => updateCfg({ priority: e.target.value }));
    document.getElementById("pl-inc-sheets")?.addEventListener("change", (e) => updateCfg({ includeSheets: e.target.checked }));
    document.getElementById("pl-inc-mocks")?.addEventListener("change", (e) => updateCfg({ includeMocks: e.target.checked }));
    document.getElementById("pl-light-morn")?.addEventListener("change", (e) => updateCfg({ lightExamMorning: e.target.checked }));

    // Presets
    document.getElementById("pl-preset-mon")?.addEventListener("click", () => {
      updateCfg({
        examDate: getDefaultExamDate(),
        todayHours: 4.5,
        dailyHours: 7.5,
        scope: "backlog",
        priority: "sequential",
        includeSheets: true,
        includeMocks: true,
        lightExamMorning: true
      });
    });
    document.getElementById("pl-preset-crash")?.addEventListener("click", () => {
      const now = new Date();
      const tmr = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      updateCfg({
        examDate: toLocalIsoDate(tmr),
        todayHours: 10,
        dailyHours: 10,
        scope: "backlog",
        priority: "crash",
        includeSheets: false,
        includeMocks: true,
        lightExamMorning: true
      });
    });
    document.getElementById("pl-preset-calm")?.addEventListener("click", () => {
      const now = new Date();
      const plus7 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7);
      updateCfg({
        examDate: toLocalIsoDate(plus7),
        todayHours: 2.5,
        dailyHours: 3.5,
        scope: "backlog",
        priority: "sequential",
        includeSheets: true,
        includeMocks: true,
        lightExamMorning: true
      });
    });

    // Status action buttons
    document.getElementById("pl-try-crash")?.addEventListener("click", () => {
      updateCfg({ priority: "crash", includeSheets: false });
    });
    document.getElementById("pl-fix-date")?.addEventListener("click", () => {
      const now = new Date();
      const plus3 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 3);
      updateCfg({ examDate: toLocalIsoDate(plus3) });
    });
    document.getElementById("pl-switch-all")?.addEventListener("click", () => updateCfg({ scope: "all" }));
    document.getElementById("pl-repack")?.addEventListener("click", () => {
      plannerSessionKept.clear();
      renderPlanner();
    });
    document.getElementById("pl-reset-rev")?.addEventListener("click", () => {
      state.planner.doneTasks = {};
      saveState();
      renderPlanner();
    });
    document.getElementById("pl-save-pdf")?.addEventListener("click", printPlannerPdf);

    // Checkboxes (sync directly with state.completed for lessons/sheets!)
    document.querySelectorAll("[data-pl-cb]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const taskId = cb.dataset.plCb;
        const unitId = cb.dataset.plUnit;
        if (unitId) {
          if (cb.checked) {
            state.completed[unitId] = true;
            plannerSessionKept.add(unitId);
          } else {
            delete state.completed[unitId];
          }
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

    // Direct jump buttons
    document.querySelectorAll("[data-pl-go]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [kind, target] = btn.dataset.plGo.split(":");
        if (kind === "lesson") navigate("lesson:" + target);
        else if (kind === "practice") {
          state.qbank.tab = "mcq";
          state.qbank.mcq.category = "practice";
          state.qbank.mcq.unit = "all";
          state.qbank.mcq.level = "all";
          state.qbank.mcq.status = "all";
          state.qbank.mcq.mockIds = null;
          navigate("exams");
        } else if (kind === "mock") {
          state.qbank.tab = "mcq";
          state.qbank.mcq.category = "all";
          state.qbank.mcq.unit = "all";
          state.qbank.mcq.level = "all";
          state.qbank.mcq.status = "all";
          navigate("exams");
        } else {
          navigate(target);
        }
      });
    });
  }

  // ==================== ROUTER & INIT ====================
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

  function init() {
    if (!window.STUDY_DATA) {
      document.getElementById("main-content").innerHTML = `<div class="empty-state">Error: data.js did not load.</div>`;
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

    document.querySelector(".sidebar-nav").addEventListener("click", (e) => {
      const btn = e.target.closest(".nav-item[data-route]");
      if (btn) navigate(btn.dataset.route);
    });
    document.querySelectorAll(".nav-section-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.collapse);
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        target.classList.toggle("collapsed", expanded);
      });
    });
    document.getElementById("brand-home-btn").addEventListener("click", () => navigate("home"));
    document.querySelectorAll(".lang-btn").forEach((btn) => btn.addEventListener("click", () => { state.lang = btn.dataset.lang; saveState(); applyLang(); }));
    document.getElementById("theme-toggle-btn").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; saveState(); applyTheme(); });

    const openBtn = document.getElementById("sidebar-open-btn");
    const closeBtn = document.getElementById("sidebar-close-btn");
    const backdrop = document.getElementById("sidebar-backdrop");
    openBtn.addEventListener("click", () => { document.getElementById("sidebar").classList.add("open"); backdrop.classList.add("show"); });
    closeBtn.addEventListener("click", closeMobileSidebar);
    backdrop.addEventListener("click", closeMobileSidebar);

    if (typeof navigator !== "undefined" && navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }
    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEY) { state = loadState(); applyTheme(); applyLang(); renderSidebar(); renderMain(); }
    });

    const progBar = document.createElement("div");
    progBar.id = "reading-progress-bar";
    progBar.className = "reading-progress-bar no-print";
    document.body.prepend(progBar);

    const topBtn = document.getElementById("scroll-top-btn");
    window.addEventListener("scroll", () => {
      const h = document.documentElement;
      const pct = Math.min(100, Math.max(0, (window.scrollY / Math.max(1, h.scrollHeight - h.clientHeight)) * 100));
      progBar.style.width = (window.scrollY > 10 ? pct : 0) + "%";
      topBtn.classList.toggle("show", window.scrollY > 360);
    }, { passive: true });
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    document.addEventListener("keydown", (e) => {
      if (state.route !== "flashcards") return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "")) return;
      if (e.key === " ") { e.preventDefault(); document.getElementById("fc-flip-btn")?.click(); }
      else if (e.key === "ArrowRight") document.getElementById("fc-next")?.click();
      else if (e.key === "ArrowLeft") document.getElementById("fc-prev")?.click();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
