"use strict";

var assert = require("assert");
var timer = require("../js/timer.js");

var passed = 0;

function test(name, fn) {
  fn();
  passed += 1;
  console.log("ok  " + name);
}

test("presets are 30, 45, 50, and 60 minutes", function () {
  assert.deepStrictEqual(timer.PRESETS, [30, 45, 50, 60]);
  assert.strictEqual(timer.isPreset(45), true);
  assert.strictEqual(timer.isPreset(40), false);
});

test("custom minutes accept 5 through 120 and reject outside that range", function () {
  assert.strictEqual(timer.parseMinutes("5").ok, true);
  assert.strictEqual(timer.parseMinutes("120").ok, true);
  assert.strictEqual(timer.parseMinutes("4").code, "range");
  assert.strictEqual(timer.parseMinutes("121").code, "range");
  assert.strictEqual(timer.parseMinutes("").code, "empty");
  assert.strictEqual(timer.parseMinutes("abc").code, "invalid");
  assert.strictEqual(timer.parseMinutes("-10").code, "negative");
  assert.strictEqual(timer.parseMinutes("45.5").code, "invalid");
});

test("countdown remaining time is the difference between end timestamp and now", function () {
  var startAt = 1_000_000;
  var state = timer.start(timer.createIdle(45), startAt);
  assert.strictEqual(state.status, "running");
  assert.strictEqual(state.endAt, startAt + 45 * 60 * 1000);
  assert.strictEqual(timer.remainingMs(state.endAt, startAt + 90 * 1000), 43.5 * 60 * 1000);

  var later = timer.tick(state, startAt + 90 * 1000);
  assert.strictEqual(later.status, "running");
  assert.strictEqual(later.remainingMs, 43.5 * 60 * 1000);
  assert.strictEqual(later.endAt, state.endAt);
});

test("a delayed tick still uses the end timestamp, matching visibility correction", function () {
  var startAt = 5_000_000;
  var state = timer.start(timer.createIdle(30), startAt);
  var afterBackground = timer.tick(state, startAt + 10 * 60 * 1000);
  assert.strictEqual(afterBackground.remainingMs, 20 * 60 * 1000);

  var overdue = timer.tick(state, startAt + 31 * 60 * 1000);
  assert.strictEqual(overdue.status, "done");
  assert.strictEqual(overdue.remainingMs, 0);
});

test("pause stores remaining time and resume rebuilds the end timestamp", function () {
  var startAt = 2_000_000;
  var running = timer.start(timer.createIdle(50), startAt);
  var paused = timer.pause(running, startAt + 5 * 60 * 1000);
  assert.strictEqual(paused.status, "paused");
  assert.strictEqual(paused.remainingMs, 45 * 60 * 1000);
  assert.strictEqual(paused.endAt, null);

  var stillPaused = timer.tick(paused, startAt + 20 * 60 * 1000);
  assert.strictEqual(stillPaused.status, "paused");
  assert.strictEqual(stillPaused.remainingMs, 45 * 60 * 1000);

  var resumed = timer.resume(paused, startAt + 20 * 60 * 1000);
  assert.strictEqual(resumed.status, "running");
  assert.strictEqual(resumed.endAt, startAt + 20 * 60 * 1000 + 45 * 60 * 1000);
});

test("reset returns to idle with the selected duration", function () {
  var running = timer.start(timer.createIdle(60), 0);
  var idle = timer.reset(running);
  assert.strictEqual(idle.status, "idle");
  assert.strictEqual(idle.minutes, 60);
  assert.strictEqual(idle.remainingMs, 60 * 60 * 1000);
  assert.strictEqual(idle.endAt, null);
});

test("formatCountdown rounds remaining milliseconds up to whole seconds", function () {
  assert.strictEqual(timer.formatCountdown(0), "00:00");
  assert.strictEqual(timer.formatCountdown(1), "00:01");
  assert.strictEqual(timer.formatCountdown(45 * 60 * 1000), "45:00");
  assert.strictEqual(timer.formatCountdown(90 * 1000 + 1), "01:31");
});

test("ics export is a recurring reminder with no personal data fields", function () {
  var now = Date.UTC(2026, 11, 30, 2, 0, 0);
  var ics = timer.buildIcs({
    minutes: 45,
    now: now,
    summary: "Time for a break",
    description: "Stand up and look far away.",
  });
  assert.strictEqual(ics.ok, true);
  assert.strictEqual(ics.filename, "sit-break-reminder-45min.ics");
  assert.match(ics.content, /BEGIN:VCALENDAR/);
  assert.match(ics.content, /RRULE:FREQ=MINUTELY;INTERVAL=45/);
  assert.match(ics.content, /UID:sit-break-45min@chienhomeoffice.com/);
  assert.match(ics.content, /DTSTART:20261230T024500Z/);
  assert.match(ics.content, /BEGIN:VALARM/);
  assert.doesNotMatch(ics.content, /ATTENDEE/i);
  assert.doesNotMatch(ics.content, /ORGANIZER/i);
  assert.doesNotMatch(ics.content, /mailto:/i);
  assert.doesNotMatch(ics.content, /@gmail/i);
});

test("ics export rejects out-of-range minutes", function () {
  var ics = timer.buildIcs({ minutes: 3, now: 0 });
  assert.strictEqual(ics.ok, false);
  assert.strictEqual(ics.error.code, "range");
});

test("ics text escaping covers commas, semicolons, and backslashes", function () {
  assert.strictEqual(timer.escapeIcsText("a,b;c\\d"), "a\\,b\\;c\\\\d");
});

test("stored preferences keep interval and sound, and ignore unknown fields", function () {
  var parsed = timer.parseStoredPrefs('{"minutes":50,"sound":true,"email":"hidden@example.com"}');
  assert.strictEqual(parsed.minutes, 50);
  assert.strictEqual(parsed.sound, true);
  assert.strictEqual(parsed.email, undefined);

  var fallback = timer.parseStoredPrefs("not-json");
  assert.strictEqual(fallback.minutes, 45);
  assert.strictEqual(fallback.sound, false);

  var serialized = timer.serializePrefs({ minutes: 30, sound: false, name: "nope" });
  assert.strictEqual(serialized, '{"minutes":30,"sound":false}');
});

console.log("\n" + passed + " tests passed");
