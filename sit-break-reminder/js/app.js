(function () {
  "use strict";

  var timer = window.SitBreakTimer;
  var i18n = window.SitBreakI18n;
  if (!timer || !i18n) return;

  var root = document.getElementById("timer-app");
  if (!root) return;

  var lang = document.documentElement.lang || "zh-TW";
  var pack = i18n.getPack(lang);

  var countdownEl = document.getElementById("countdown");
  var statusEl = document.getElementById("timer-status");
  var customInput = document.getElementById("custom-minutes");
  var customError = document.getElementById("custom-error");
  var presetButtons = root.querySelectorAll("[data-minutes]");
  var startBtn = document.getElementById("start-btn");
  var pauseBtn = document.getElementById("pause-btn");
  var resumeBtn = document.getElementById("resume-btn");
  var resetBtn = document.getElementById("reset-btn");
  var soundBtn = document.getElementById("sound-btn");
  var notifyBtn = document.getElementById("notify-btn");
  var notifyStatus = document.getElementById("notify-status");
  var reminder = document.getElementById("reminder");
  var reminderTip = document.getElementById("reminder-tip");
  var dismissBtn = document.getElementById("dismiss-btn");
  var nextBtn = document.getElementById("next-btn");
  var icsBtn = document.getElementById("ics-btn");
  var icsStatus = document.getElementById("ics-status");
  var clearBtn = document.getElementById("clear-prefs-btn");
  var prefsStatus = document.getElementById("prefs-status");

  var prefs = loadPrefs();
  var state = timer.createIdle(prefs.minutes);
  var tickId = null;
  var tipIndex = 0;
  var audioCtx = null;
  var originalTitle = document.title;

  function loadPrefs() {
    try {
      return timer.parseStoredPrefs(window.localStorage.getItem(timer.STORAGE_KEY));
    } catch (err) {
      return timer.defaultPrefs();
    }
  }

  function savePrefs() {
    try {
      window.localStorage.setItem(timer.STORAGE_KEY, timer.serializePrefs(prefs));
    } catch (err) {
      /* private mode or blocked storage: keep in-memory prefs */
    }
  }

  function setCustomError(error) {
    if (!customInput || !customError) return;
    if (!error) {
      customInput.removeAttribute("aria-invalid");
      customInput.classList.remove("is-invalid");
      customError.hidden = true;
      customError.textContent = "";
      return;
    }
    var message = pack[error.code] || pack.invalid;
    if (error.code === "range") {
      message = i18n.format(pack.range, { min: error.min, max: error.max });
    }
    customInput.setAttribute("aria-invalid", "true");
    customInput.classList.add("is-invalid");
    customError.hidden = false;
    customError.textContent = message;
  }

  function applyMinutes(minutes, persist) {
    prefs.minutes = minutes;
    if (persist) savePrefs();
    if (state.status === "idle" || state.status === "done") {
      state = timer.createIdle(minutes);
    } else {
      state.minutes = minutes;
    }
    render();
  }

  function syncPresetButtons() {
    presetButtons.forEach(function (btn) {
      var value = Number(btn.getAttribute("data-minutes"));
      var active = value === prefs.minutes;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    });
    if (customInput && document.activeElement !== customInput) {
      customInput.value = timer.isPreset(prefs.minutes) ? "" : String(prefs.minutes);
    }
  }

  function stopTicker() {
    if (tickId !== null) {
      window.clearInterval(tickId);
      tickId = null;
    }
  }

  function startTicker() {
    stopTicker();
    tickId = window.setInterval(onTick, 250);
  }

  function playSound() {
    if (!prefs.sound) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = 880;
      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      window.setTimeout(function () {
        osc.stop();
      }, 280);
    } catch (err) {
      /* sound is optional */
    }
  }

  function showSystemNotification() {
    if (!("Notification" in window)) return;
    if (Notification.permission !== "granted") return;
    try {
      new Notification(pack.reminderTitle, {
        body: pack.reminderLead,
        tag: "sit-break-reminder",
      });
    } catch (err) {
      /* fall back to on-screen reminder */
    }
  }

  function pickTip() {
    var tips = pack.tips || [];
    if (!tips.length) return "";
    var tip = tips[tipIndex % tips.length];
    tipIndex += 1;
    return tip;
  }

  function showReminder() {
    if (reminderTip) reminderTip.textContent = pickTip();
    if (reminder) {
      reminder.hidden = false;
      reminder.focus();
    }
    document.title = pack.reminderTitle + " · " + originalTitle;
    playSound();
    showSystemNotification();
  }

  function hideReminder() {
    if (reminder) reminder.hidden = true;
    document.title = originalTitle;
  }

  function onTick() {
    var previous = state.status;
    state = timer.tick(state, Date.now());
    render();
    if (previous === "running" && state.status === "done") {
      stopTicker();
      showReminder();
    }
  }

  function render() {
    if (countdownEl) countdownEl.textContent = timer.formatCountdown(state.remainingMs);
    if (statusEl) statusEl.textContent = pack[state.status] || pack.idle;

    var idle = state.status === "idle";
    var running = state.status === "running";
    var paused = state.status === "paused";
    var done = state.status === "done";

    if (startBtn) startBtn.hidden = !idle;
    if (pauseBtn) pauseBtn.hidden = !running;
    if (resumeBtn) resumeBtn.hidden = !paused;
    if (resetBtn) resetBtn.disabled = idle && state.remainingMs === state.durationMs;
    if (nextBtn) nextBtn.hidden = !done;

    if (soundBtn) {
      soundBtn.setAttribute("aria-pressed", prefs.sound ? "true" : "false");
      soundBtn.textContent = prefs.sound ? pack.soundOn : pack.soundOff;
    }

    syncPresetButtons();
  }

  function applyCustomIfPresent() {
    if (!customInput) return true;
    var raw = customInput.value;
    if (String(raw).trim() === "") {
      setCustomError(null);
      return true;
    }
    var parsed = timer.parseMinutes(raw);
    if (!parsed.ok) {
      setCustomError(parsed);
      customInput.focus();
      return false;
    }
    setCustomError(null);
    applyMinutes(parsed.minutes, true);
    return true;
  }

  function onStart() {
    if (!applyCustomIfPresent()) return;
    hideReminder();
    state = timer.start(timer.createIdle(prefs.minutes), Date.now());
    startTicker();
    render();
  }

  presetButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var minutes = Number(btn.getAttribute("data-minutes"));
      setCustomError(null);
      applyMinutes(minutes, true);
    });
  });

  if (customInput) {
    customInput.addEventListener("change", function () {
      var raw = customInput.value;
      if (String(raw).trim() === "") {
        setCustomError(null);
        return;
      }
      var parsed = timer.parseMinutes(raw);
      if (!parsed.ok) {
        setCustomError(parsed);
        return;
      }
      setCustomError(null);
      applyMinutes(parsed.minutes, true);
    });
  }

  if (startBtn) startBtn.addEventListener("click", onStart);
  if (nextBtn) nextBtn.addEventListener("click", onStart);

  if (pauseBtn) {
    pauseBtn.addEventListener("click", function () {
      state = timer.pause(state, Date.now());
      stopTicker();
      render();
    });
  }

  if (resumeBtn) {
    resumeBtn.addEventListener("click", function () {
      state = timer.resume(state, Date.now());
      if (state.status === "running") startTicker();
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      stopTicker();
      hideReminder();
      state = timer.reset(state);
      render();
    });
  }

  if (dismissBtn) {
    dismissBtn.addEventListener("click", function () {
      hideReminder();
    });
  }

  if (soundBtn) {
    soundBtn.addEventListener("click", function () {
      prefs.sound = !prefs.sound;
      savePrefs();
      render();
    });
  }

  if (notifyBtn) {
    notifyBtn.addEventListener("click", function () {
      if (!("Notification" in window)) {
        if (notifyStatus) notifyStatus.textContent = pack.notifyUnsupported;
        return;
      }
      Notification.requestPermission().then(function (permission) {
        if (!notifyStatus) return;
        notifyStatus.textContent =
          permission === "granted" ? pack.notifyGranted : pack.notifyDenied;
      });
    });
  }

  if (icsBtn) {
    icsBtn.addEventListener("click", function () {
      var ics = timer.buildIcs({
        minutes: prefs.minutes,
        now: Date.now(),
        summary: pack.reminderTitle,
        description: pack.reminderLead + " " + (pack.tips[0] || ""),
      });
      if (!ics.ok) return;
      var blob = new Blob([ics.content], { type: "text/calendar;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = ics.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);
      if (icsStatus) icsStatus.textContent = pack.icsReady;
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      prefs = timer.defaultPrefs();
      try {
        window.localStorage.removeItem(timer.STORAGE_KEY);
      } catch (err) {
        /* ignore */
      }
      if (state.status === "idle" || state.status === "done") {
        state = timer.createIdle(prefs.minutes);
      }
      if (prefsStatus) prefsStatus.textContent = pack.prefsCleared;
      setCustomError(null);
      render();
    });
  }

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && state.status === "running") {
      onTick();
    }
  });

  render();
})();
