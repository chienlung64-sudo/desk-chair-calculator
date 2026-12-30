(function () {
  "use strict";

  var templates = window.PrintableTemplates;
  var patterns = window.PrintablePatterns;
  var i18n = window.PrintableI18n;
  if (!templates || !patterns || !i18n) return;

  var root = document.getElementById("printables-app");
  if (!root) return;

  var pageLang = document.documentElement.lang || "zh-TW";
  var ui = i18n.getUi(pageLang);

  var preview = document.getElementById("preview-sheet");
  var previewStatus = document.getElementById("preview-status");
  var titleInput = document.getElementById("sheet-title");
  var titleError = document.getElementById("title-error");
  var labelLang = document.getElementById("label-lang");
  var coloringFields = document.getElementById("coloring-fields");
  var printBtn = document.getElementById("print-btn");
  var previewBtn = document.getElementById("preview-btn");
  var newPatternBtn = document.getElementById("new-pattern-btn");
  var clearBtn = document.getElementById("clear-prefs-btn");
  var prefsStatus = document.getElementById("prefs-status");
  var pageStyle = document.getElementById("page-size-style");

  function storageHasPrefs() {
    try {
      return window.localStorage.getItem(templates.STORAGE_KEY) !== null;
    } catch (err) {
      return false;
    }
  }

  var prefs = loadPrefs();
  if (!storageHasPrefs()) {
    prefs.labelLang = i18n.isLabelLang(pageLang) ? pageLang : "zh-TW";
  }

  function loadPrefs() {
    try {
      return templates.parseStoredPrefs(window.localStorage.getItem(templates.STORAGE_KEY));
    } catch (err) {
      return templates.defaultPrefs();
    }
  }

  function savePrefs() {
    try {
      window.localStorage.setItem(templates.STORAGE_KEY, templates.serializePrefs(prefs));
    } catch (err) {
      /* private mode or blocked storage: keep in-memory prefs */
    }
  }

  function setPressed(selector, attr, value) {
    root.querySelectorAll(selector).forEach(function (btn) {
      var active = btn.getAttribute(attr) === value;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    });
  }

  function setTitleError(show) {
    if (!titleInput || !titleError) return;
    if (!show) {
      titleInput.removeAttribute("aria-invalid");
      titleInput.classList.remove("is-invalid");
      titleError.hidden = true;
      titleError.textContent = "";
      return;
    }
    titleInput.setAttribute("aria-invalid", "true");
    titleInput.classList.add("is-invalid");
    titleError.hidden = false;
    titleError.textContent = ui.titleTooLong;
  }

  function applyPageSize() {
    if (!pageStyle) return;
    pageStyle.textContent = templates.pageCss(prefs.paper);
  }

  function renderControls() {
    setPressed("[data-template]", "data-template", prefs.template);
    setPressed("[data-paper]", "data-paper", prefs.paper);
    setPressed("[data-pattern]", "data-pattern", prefs.pattern);
    if (labelLang) labelLang.value = prefs.labelLang;
    if (titleInput && document.activeElement !== titleInput) {
      titleInput.value = prefs.title;
    }
    if (coloringFields) coloringFields.hidden = prefs.template !== "coloring";
  }

  function renderPreview() {
    var titleCheck = templates.sanitizeTitle(titleInput ? titleInput.value : prefs.title);
    if (!titleCheck.ok) {
      setTitleError(true);
      return false;
    }
    setTitleError(false);
    prefs.title = titleCheck.title;
    var sheet = templates.buildSheet({
      template: prefs.template,
      paper: prefs.paper,
      labelLang: prefs.labelLang,
      title: prefs.title,
      pattern: prefs.pattern,
      seed: prefs.seed,
      labels: i18n.getLabels(prefs.labelLang),
    });
    if (!sheet.ok) {
      setTitleError(true);
      return false;
    }
    if (preview) preview.innerHTML = sheet.html;
    applyPageSize();
    if (previewStatus) previewStatus.textContent = ui.previewReady;
    return true;
  }

  function persistAndRender() {
    savePrefs();
    renderControls();
    renderPreview();
  }

  root.querySelectorAll("[data-template]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      prefs.template = btn.getAttribute("data-template");
      persistAndRender();
    });
  });

  root.querySelectorAll("[data-paper]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      prefs.paper = btn.getAttribute("data-paper");
      persistAndRender();
    });
  });

  root.querySelectorAll("[data-pattern]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      prefs.pattern = btn.getAttribute("data-pattern");
      persistAndRender();
    });
  });

  if (labelLang) {
    labelLang.addEventListener("change", function () {
      prefs.labelLang = labelLang.value;
      persistAndRender();
    });
  }

  if (titleInput) {
    titleInput.addEventListener("input", function () {
      renderPreview();
    });
    titleInput.addEventListener("change", function () {
      var titleCheck = templates.sanitizeTitle(titleInput.value);
      if (!titleCheck.ok) {
        setTitleError(true);
        return;
      }
      prefs.title = titleCheck.title;
      persistAndRender();
    });
  }

  if (previewBtn) {
    previewBtn.addEventListener("click", function () {
      if (!renderPreview()) return;
      prefs.title = templates.sanitizeTitle(titleInput ? titleInput.value : "").title || "";
      savePrefs();
      if (preview) preview.focus();
    });
  }

  if (newPatternBtn) {
    newPatternBtn.addEventListener("click", function () {
      prefs.seed = patterns.normalizeSeed((prefs.seed || 1) + 1 + Math.floor(Math.random() * 50));
      persistAndRender();
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", function () {
      if (!renderPreview()) return;
      savePrefs();
      window.print();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      prefs = templates.defaultPrefs();
      prefs.labelLang = i18n.isLabelLang(pageLang) ? pageLang : "zh-TW";
      try {
        window.localStorage.removeItem(templates.STORAGE_KEY);
      } catch (err) {
        /* ignore */
      }
      if (prefsStatus) prefsStatus.textContent = ui.prefsCleared;
      setTitleError(false);
      renderControls();
      renderPreview();
    });
  }

  renderControls();
  renderPreview();
})();
