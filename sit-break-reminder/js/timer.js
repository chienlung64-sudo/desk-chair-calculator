/**
 * Sit/break reminder timing and .ics export.
 * Countdown remaining time is always derived from an end timestamp and "now",
 * so a delayed interval or a backgrounded tab can be corrected on the next tick
 * or on visibilitychange.
 *
 * Works in the browser (window.SitBreakTimer) and in Node (module.exports).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.SitBreakTimer = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var PRESETS = [30, 45, 50, 60];
  var MIN_MINUTES = 5;
  var MAX_MINUTES = 120;
  var DEFAULT_MINUTES = 45;
  var STORAGE_KEY = "sit-break-reminder-prefs";

  function isPreset(minutes) {
    return PRESETS.indexOf(minutes) !== -1;
  }

  function parseMinutes(raw) {
    if (raw === null || raw === undefined) {
      return { ok: false, code: "empty" };
    }
    var text = String(raw).trim().replace(",", ".");
    if (text === "") {
      return { ok: false, code: "empty" };
    }
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text)) {
      return { ok: false, code: "invalid" };
    }
    var value = Number(text);
    if (!Number.isFinite(value)) {
      return { ok: false, code: "invalid" };
    }
    if (value < 0) {
      return { ok: false, code: "negative" };
    }
    if (Math.round(value) !== value) {
      return { ok: false, code: "invalid" };
    }
    if (value < MIN_MINUTES || value > MAX_MINUTES) {
      return { ok: false, code: "range", min: MIN_MINUTES, max: MAX_MINUTES };
    }
    return { ok: true, minutes: value };
  }

  function minutesToMs(minutes) {
    return minutes * 60 * 1000;
  }

  function remainingMs(endAt, now) {
    if (typeof endAt !== "number" || typeof now !== "number") {
      return 0;
    }
    return Math.max(0, endAt - now);
  }

  function formatCountdown(ms) {
    var totalSeconds = Math.ceil(Math.max(0, ms) / 1000);
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
  }

  function createIdle(minutes) {
    var parsed = parseMinutes(minutes);
    var value = parsed.ok ? parsed.minutes : DEFAULT_MINUTES;
    return {
      status: "idle",
      minutes: value,
      durationMs: minutesToMs(value),
      remainingMs: minutesToMs(value),
      endAt: null,
    };
  }

  function start(state, now) {
    var minutes = state && state.minutes ? state.minutes : DEFAULT_MINUTES;
    var durationMs = minutesToMs(minutes);
    return {
      status: "running",
      minutes: minutes,
      durationMs: durationMs,
      remainingMs: durationMs,
      endAt: now + durationMs,
    };
  }

  function pause(state, now) {
    if (!state || state.status !== "running") {
      return state;
    }
    var left = remainingMs(state.endAt, now);
    if (left <= 0) {
      return tick(state, now);
    }
    return {
      status: "paused",
      minutes: state.minutes,
      durationMs: state.durationMs,
      remainingMs: left,
      endAt: null,
    };
  }

  function resume(state, now) {
    if (!state || state.status !== "paused") {
      return state;
    }
    var left = Math.max(0, state.remainingMs);
    if (left <= 0) {
      return {
        status: "done",
        minutes: state.minutes,
        durationMs: state.durationMs,
        remainingMs: 0,
        endAt: now,
      };
    }
    return {
      status: "running",
      minutes: state.minutes,
      durationMs: state.durationMs,
      remainingMs: left,
      endAt: now + left,
    };
  }

  function reset(state) {
    return createIdle(state && state.minutes ? state.minutes : DEFAULT_MINUTES);
  }

  function tick(state, now) {
    if (!state) {
      return createIdle(DEFAULT_MINUTES);
    }
    if (state.status !== "running") {
      return state;
    }
    var left = remainingMs(state.endAt, now);
    if (left <= 0) {
      return {
        status: "done",
        minutes: state.minutes,
        durationMs: state.durationMs,
        remainingMs: 0,
        endAt: state.endAt,
      };
    }
    return {
      status: "running",
      minutes: state.minutes,
      durationMs: state.durationMs,
      remainingMs: left,
      endAt: state.endAt,
    };
  }

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function formatIcsUtc(ms) {
    var date = new Date(ms);
    return (
      date.getUTCFullYear() +
      pad2(date.getUTCMonth() + 1) +
      pad2(date.getUTCDate()) +
      "T" +
      pad2(date.getUTCHours()) +
      pad2(date.getUTCMinutes()) +
      pad2(date.getUTCSeconds()) +
      "Z"
    );
  }

  function escapeIcsText(value) {
    return String(value)
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,");
  }

  function foldIcsLine(line) {
    var text = String(line);
    if (text.length <= 75) {
      return text;
    }
    var parts = [];
    parts.push(text.slice(0, 75));
    var rest = text.slice(75);
    while (rest.length > 0) {
      parts.push(" " + rest.slice(0, 74));
      rest = rest.slice(74);
    }
    return parts.join("\r\n");
  }

  /**
   * Build a recurring calendar reminder. Contains no personal data:
   * no names, emails, locations, or device identifiers.
   */
  function buildIcs(options) {
    var opts = options || {};
    var parsed = parseMinutes(opts.minutes);
    if (!parsed.ok) {
      return { ok: false, error: parsed };
    }
    var minutes = parsed.minutes;
    var now = typeof opts.now === "number" ? opts.now : Date.now();
    var startAt = now + minutesToMs(minutes);
    var summary = opts.summary || "Take a sitting break";
    var description =
      opts.description ||
      "Stand up, stretch, or look far away. This reminder contains no personal data.";
    var uid = "sit-break-" + minutes + "min@chienhomeoffice.com";
    var stamp = formatIcsUtc(now);
    var dtStart = formatIcsUtc(startAt);

    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Chien Home Office//Sit Break Reminder//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:" + uid,
      "DTSTAMP:" + stamp,
      "DTSTART:" + dtStart,
      "DURATION:PT5M",
      "RRULE:FREQ=MINUTELY;INTERVAL=" + minutes,
      "SUMMARY:" + escapeIcsText(summary),
      "DESCRIPTION:" + escapeIcsText(description),
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "DESCRIPTION:" + escapeIcsText(summary),
      "TRIGGER:PT0S",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ];

    var body = lines.map(foldIcsLine).join("\r\n") + "\r\n";
    return {
      ok: true,
      minutes: minutes,
      filename: "sit-break-reminder-" + minutes + "min.ics",
      content: body,
    };
  }

  function defaultPrefs() {
    return {
      minutes: DEFAULT_MINUTES,
      sound: false,
    };
  }

  function normalizePrefs(raw) {
    var prefs = defaultPrefs();
    if (!raw || typeof raw !== "object") {
      return prefs;
    }
    var parsed = parseMinutes(raw.minutes);
    if (parsed.ok) {
      prefs.minutes = parsed.minutes;
    }
    prefs.sound = raw.sound === true;
    return prefs;
  }

  function serializePrefs(prefs) {
    var normalized = normalizePrefs(prefs);
    return JSON.stringify({
      minutes: normalized.minutes,
      sound: normalized.sound,
    });
  }

  function parseStoredPrefs(text) {
    if (!text) {
      return defaultPrefs();
    }
    try {
      return normalizePrefs(JSON.parse(text));
    } catch (err) {
      return defaultPrefs();
    }
  }

  return {
    PRESETS: PRESETS,
    MIN_MINUTES: MIN_MINUTES,
    MAX_MINUTES: MAX_MINUTES,
    DEFAULT_MINUTES: DEFAULT_MINUTES,
    STORAGE_KEY: STORAGE_KEY,
    isPreset: isPreset,
    parseMinutes: parseMinutes,
    minutesToMs: minutesToMs,
    remainingMs: remainingMs,
    formatCountdown: formatCountdown,
    createIdle: createIdle,
    start: start,
    pause: pause,
    resume: resume,
    reset: reset,
    tick: tick,
    formatIcsUtc: formatIcsUtc,
    escapeIcsText: escapeIcsText,
    buildIcs: buildIcs,
    defaultPrefs: defaultPrefs,
    normalizePrefs: normalizePrefs,
    serializePrefs: serializePrefs,
    parseStoredPrefs: parseStoredPrefs,
  };
});
