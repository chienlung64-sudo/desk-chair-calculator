/**
 * Printable planner and coloring-page templates.
 * Builds HTML for on-screen preview and window.print().
 *
 * Works in the browser (window.PrintableTemplates) and in Node (module.exports).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(
      typeof require === "function" ? require("./patterns.js") : root.PrintablePatterns
    );
  } else {
    root.PrintableTemplates = factory(root.PrintablePatterns);
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (patterns) {
  "use strict";

  var TEMPLATES = ["weekly", "daily", "habit", "tracker", "coloring"];
  var PAPERS = ["a4", "letter"];
  var LABEL_LANGS = ["zh-TW", "en", "ja", "id", "vi", "tl"];
  var STORAGE_KEY = "printables-prefs";
  var TITLE_MAX = 80;
  var HABIT_DAYS = 30;
  var HABIT_ROWS = 6;
  var TODO_ROWS = 12;
  var WATER_GLASSES = 8;
  var STAND_SLOTS = 8;
  var BREAK_SLOTS = 6;

  var PAPER_SIZE = {
    a4: { id: "a4", css: "A4", widthMm: 210, heightMm: 297 },
    letter: { id: "letter", css: "letter", widthMm: 215.9, heightMm: 279.4 },
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isTemplate(name) {
    return TEMPLATES.indexOf(name) !== -1;
  }

  function isPaper(name) {
    return PAPERS.indexOf(name) !== -1;
  }

  function isLabelLang(lang) {
    return LABEL_LANGS.indexOf(lang) !== -1;
  }

  function sanitizeTitle(raw) {
    if (raw === null || raw === undefined) {
      return { ok: true, title: "" };
    }
    var text = String(raw).replace(/\s+/g, " ").trim();
    if (text.length > TITLE_MAX) {
      return { ok: false, code: "titleTooLong", title: text.slice(0, TITLE_MAX) };
    }
    return { ok: true, title: text };
  }

  function defaultLabels() {
    return {
      weekly: "Weekly planner",
      daily: "Daily to-do",
      habit: "30-day habit tracker",
      tracker: "Water / stand-up / break tracker",
      coloring: "Coloring page",
      weekOf: "Week of",
      date: "Date",
      notes: "Notes",
      todo: "To-do",
      habitName: "Habit",
      day: "Day",
      water: "Water",
      stand: "Stand up",
      rest: "Break",
      glasses: "glasses",
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
      weekdays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      weekdaysShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      printFooter:
        "General printable material, not medical, educational or professional advice · Home & classroom use only · Do not resell",
    };
  }

  function sheetFooter(labels) {
    var text =
      (labels && labels.printFooter) || defaultLabels().printFooter;
    return '<p class="sheet-footer">' + escapeHtml(text) + "</p>";
  }

  function checkbox() {
    return '<span class="box" aria-hidden="true"></span>';
  }

  function lineField(label) {
    return (
      '<p class="write-line"><span>' +
      escapeHtml(label) +
      '</span><span class="rule"></span></p>'
    );
  }

  function sheetTitle(customTitle, fallback) {
    var title = customTitle || fallback;
    return '<h2 class="sheet-title">' + escapeHtml(title) + "</h2>";
  }

  function buildWeekly(labels, title) {
    var days = labels.weekdays || defaultLabels().weekdays;
    var html = sheetTitle(title, labels.weekly);
    html += lineField(labels.weekOf);
    html += '<div class="week-grid">';
    var i;
    for (i = 0; i < 7; i += 1) {
      html +=
        '<section class="week-day"><h3>' +
        escapeHtml(days[i]) +
        '</h3><div class="day-lines"><span></span><span></span><span></span><span></span></div></section>';
    }
    html += "</div>";
    html += '<section class="notes-block"><h3>' + escapeHtml(labels.notes) + "</h3>";
    html += '<div class="day-lines"><span></span><span></span><span></span></div></section>';
    return html;
  }

  function buildDaily(labels, title) {
    var html = sheetTitle(title, labels.daily);
    html += lineField(labels.date);
    html += '<ol class="todo-list">';
    var i;
    for (i = 0; i < TODO_ROWS; i += 1) {
      html += "<li>" + checkbox() + '<span class="rule"></span></li>';
    }
    html += "</ol>";
    html += '<section class="notes-block"><h3>' + escapeHtml(labels.notes) + "</h3>";
    html += '<div class="day-lines"><span></span><span></span><span></span><span></span></div></section>';
    return html;
  }

  function dayCells(from, to) {
    var html = "";
    var d;
    for (d = from; d <= to; d += 1) {
      html += '<span class="habit-cell"><span class="habit-num">' + d + "</span></span>";
    }
    return html;
  }

  function buildHabit(labels, title) {
    var html = sheetTitle(title, labels.habit);
    html += lineField(labels.date);
    html += '<div class="habit-table">';
    var r;
    for (r = 0; r < HABIT_ROWS; r += 1) {
      html +=
        '<div class="habit-row"><p class="habit-name">' +
        escapeHtml(labels.habitName) +
        " " +
        (r + 1) +
        '</p><div class="habit-days">' +
        dayCells(1, 15) +
        '</div><div class="habit-days">' +
        dayCells(16, HABIT_DAYS) +
        "</div></div>";
    }
    html += "</div>";
    return html;
  }

  function markRow(count) {
    var html = '<div class="mark-row">';
    var i;
    for (i = 0; i < count; i += 1) {
      html += checkbox();
    }
    html += "</div>";
    return html;
  }

  function buildTracker(labels, title) {
    var days = labels.weekdaysShort || defaultLabels().weekdaysShort;
    var html = sheetTitle(title, labels.tracker);
    html += lineField(labels.weekOf);
    html += '<div class="tracker-table">';
    html +=
      '<div class="tracker-head"><span></span>' +
      days
        .map(function (day) {
          return "<span>" + escapeHtml(day) + "</span>";
        })
        .join("") +
      "</div>";
    html +=
      '<div class="tracker-row"><span class="tracker-label">' +
      escapeHtml(labels.water) +
      " · " +
      WATER_GLASSES +
      " " +
      escapeHtml(labels.glasses) +
      "</span>";
    var i;
    for (i = 0; i < 7; i += 1) {
      html += '<span class="tracker-cell">' + markRow(WATER_GLASSES) + "</span>";
    }
    html += "</div>";
    html +=
      '<div class="tracker-row"><span class="tracker-label">' +
      escapeHtml(labels.stand) +
      "</span>";
    for (i = 0; i < 7; i += 1) {
      html += '<span class="tracker-cell">' + markRow(STAND_SLOTS) + "</span>";
    }
    html += "</div>";
    html +=
      '<div class="tracker-row"><span class="tracker-label">' +
      escapeHtml(labels.rest) +
      "</span>";
    for (i = 0; i < 7; i += 1) {
      html += '<span class="tracker-cell">' + markRow(BREAK_SLOTS) + "</span>";
    }
    html += "</div></div>";
    html +=
      '<p class="sheet-hint">' +
      escapeHtml(labels.morning) +
      " · " +
      escapeHtml(labels.afternoon) +
      " · " +
      escapeHtml(labels.evening) +
      "</p>";
    return html;
  }

  function buildColoring(labels, title, pattern, seed) {
    var built = patterns.buildColoringSvg({
      pattern: pattern,
      seed: seed,
      title: title || labels.coloring,
    });
    return {
      html:
        sheetTitle(title, labels.coloring) +
        '<div class="coloring-art">' +
        built.svg +
        "</div>",
      pattern: built.pattern,
      seed: built.seed,
      svg: built.svg,
    };
  }

  function defaultPrefs() {
    return {
      template: "weekly",
      paper: "a4",
      labelLang: "zh-TW",
      title: "",
      pattern: "mandala",
      seed: 1,
    };
  }

  function normalizePrefs(raw) {
    var prefs = defaultPrefs();
    if (!raw || typeof raw !== "object") return prefs;
    if (isTemplate(raw.template)) prefs.template = raw.template;
    if (isPaper(raw.paper)) prefs.paper = raw.paper;
    if (isLabelLang(raw.labelLang)) prefs.labelLang = raw.labelLang;
    var title = sanitizeTitle(raw.title);
    prefs.title = title.ok ? title.title : "";
    if (patterns.isPattern(raw.pattern)) prefs.pattern = raw.pattern;
    prefs.seed = patterns.normalizeSeed(raw.seed);
    return prefs;
  }

  function serializePrefs(prefs) {
    var normalized = normalizePrefs(prefs);
    return JSON.stringify({
      template: normalized.template,
      paper: normalized.paper,
      labelLang: normalized.labelLang,
      title: normalized.title,
      pattern: normalized.pattern,
      seed: normalized.seed,
    });
  }

  function parseStoredPrefs(text) {
    if (!text) return defaultPrefs();
    try {
      return normalizePrefs(JSON.parse(text));
    } catch (err) {
      return defaultPrefs();
    }
  }

  function pageCss(paper) {
    var size = PAPER_SIZE[isPaper(paper) ? paper : "a4"];
    return "@page { size: " + size.css + "; margin: 10mm; }";
  }

  function buildSheet(options) {
    var opts = options || {};
    var prefs = normalizePrefs(opts);
    var labels = opts.labels || defaultLabels();
    var titleInfo = sanitizeTitle(opts.title !== undefined ? opts.title : prefs.title);
    if (!titleInfo.ok) {
      return { ok: false, code: "titleTooLong" };
    }
    var title = titleInfo.title;
    var body;
    var extra = {};
    if (prefs.template === "daily") body = buildDaily(labels, title);
    else if (prefs.template === "habit") body = buildHabit(labels, title);
    else if (prefs.template === "tracker") body = buildTracker(labels, title);
    else if (prefs.template === "coloring") {
      extra = buildColoring(labels, title, prefs.pattern, prefs.seed);
      body = extra.html;
    } else {
      body = buildWeekly(labels, title);
    }
    var html =
      '<article class="print-sheet paper-' +
      prefs.paper +
      '" data-template="' +
      prefs.template +
      '" data-paper="' +
      prefs.paper +
      '">' +
      body +
      sheetFooter(labels) +
      "</article>";
    return {
      ok: true,
      template: prefs.template,
      paper: prefs.paper,
      labelLang: prefs.labelLang,
      title: title,
      pattern: prefs.pattern,
      seed: prefs.seed,
      html: html,
      svg: extra.svg || "",
      pageCss: pageCss(prefs.paper),
    };
  }

  return {
    TEMPLATES: TEMPLATES,
    PAPERS: PAPERS,
    LABEL_LANGS: LABEL_LANGS,
    STORAGE_KEY: STORAGE_KEY,
    TITLE_MAX: TITLE_MAX,
    HABIT_DAYS: HABIT_DAYS,
    HABIT_ROWS: HABIT_ROWS,
    TODO_ROWS: TODO_ROWS,
    WATER_GLASSES: WATER_GLASSES,
    PAPER_SIZE: PAPER_SIZE,
    escapeHtml: escapeHtml,
    isTemplate: isTemplate,
    isPaper: isPaper,
    isLabelLang: isLabelLang,
    sanitizeTitle: sanitizeTitle,
    defaultPrefs: defaultPrefs,
    normalizePrefs: normalizePrefs,
    serializePrefs: serializePrefs,
    parseStoredPrefs: parseStoredPrefs,
    pageCss: pageCss,
    buildSheet: buildSheet,
  };
});
