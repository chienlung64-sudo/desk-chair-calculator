"use strict";

var assert = require("assert");
var patterns = require("../js/patterns.js");
var templates = require("../js/templates.js");

var passed = 0;

function test(name, fn) {
  fn();
  passed += 1;
  console.log("ok  " + name);
}

var LABELS = {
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

test("template, paper, and pattern lists stay fixed", function () {
  assert.deepStrictEqual(templates.TEMPLATES, [
    "weekly",
    "daily",
    "habit",
    "tracker",
    "coloring",
  ]);
  assert.deepStrictEqual(templates.PAPERS, ["a4", "letter"]);
  assert.deepStrictEqual(patterns.PATTERNS, ["mandala", "geometric", "flower", "star"]);
  assert.strictEqual(templates.isTemplate("habit"), true);
  assert.strictEqual(templates.isPaper("letter"), true);
  assert.strictEqual(patterns.isPattern("star"), true);
  assert.strictEqual(patterns.isPattern("clipart"), false);
});

test("paper sizes expose A4 and Letter print CSS", function () {
  assert.strictEqual(templates.PAPER_SIZE.a4.widthMm, 210);
  assert.strictEqual(templates.PAPER_SIZE.a4.heightMm, 297);
  assert.strictEqual(templates.PAPER_SIZE.letter.widthMm, 215.9);
  assert.match(templates.pageCss("a4"), /size: A4/);
  assert.match(templates.pageCss("letter"), /size: letter/);
});

test("optional titles are trimmed, escaped, and length-checked", function () {
  assert.deepStrictEqual(templates.sanitizeTitle("  My week  "), {
    ok: true,
    title: "My week",
  });
  assert.strictEqual(templates.sanitizeTitle("").title, "");
  assert.strictEqual(templates.sanitizeTitle("x".repeat(81)).ok, false);
  assert.strictEqual(templates.escapeHtml('<b>"A&B"</b>'), "&lt;b&gt;&quot;A&amp;B&quot;&lt;/b&gt;");

  var sheet = templates.buildSheet({
    template: "weekly",
    paper: "a4",
    title: '<script>alert(1)</script>',
    labels: LABELS,
  });
  assert.strictEqual(sheet.ok, true);
  assert.match(sheet.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(sheet.html, /<script>/);
});

test("weekly planner prints seven weekday blocks", function () {
  var sheet = templates.buildSheet({
    template: "weekly",
    paper: "a4",
    labels: LABELS,
  });
  assert.strictEqual(sheet.ok, true);
  assert.strictEqual((sheet.html.match(/class="week-day"/g) || []).length, 7);
  assert.match(sheet.html, /Monday/);
  assert.match(sheet.html, /Sunday/);
  assert.match(sheet.html, /Week of/);
});

test("daily to-do sheet has twelve checkbox rows and a notes block", function () {
  var sheet = templates.buildSheet({
    template: "daily",
    paper: "letter",
    labels: LABELS,
  });
  assert.strictEqual((sheet.html.match(/<li>/g) || []).length, 12);
  assert.strictEqual((sheet.html.match(/class="box"/g) || []).length, 12);
  assert.match(sheet.html, /Daily to-do/);
  assert.match(sheet.html, /Notes/);
  assert.strictEqual(sheet.paper, "letter");
});

test("habit tracker covers 30 days across six habit rows", function () {
  var sheet = templates.buildSheet({
    template: "habit",
    paper: "a4",
    labels: LABELS,
  });
  assert.strictEqual(templates.HABIT_DAYS, 30);
  assert.strictEqual((sheet.html.match(/class="habit-row"/g) || []).length, 6);
  assert.strictEqual((sheet.html.match(/class="habit-cell"/g) || []).length, 180);
  assert.match(sheet.html, />1</);
  assert.match(sheet.html, />30</);
  assert.match(sheet.html, /30-day habit tracker/);
});

test("water, stand-up, and break tracker marks each weekday", function () {
  var sheet = templates.buildSheet({
    template: "tracker",
    paper: "a4",
    labels: LABELS,
  });
  assert.match(sheet.html, /Water/);
  assert.match(sheet.html, /Stand up/);
  assert.match(sheet.html, /Break/);
  assert.strictEqual((sheet.html.match(/class="tracker-row"/g) || []).length, 3);
  assert.strictEqual((sheet.html.match(/class="tracker-cell"/g) || []).length, 21);
  var boxes = (sheet.html.match(/class="box"/g) || []).length;
  assert.strictEqual(boxes, 7 * (8 + 8 + 6));
});

test("coloring pages are original SVG with no external images or fonts", function () {
  patterns.PATTERNS.forEach(function (pattern) {
    var built = patterns.buildColoringSvg({
      pattern: pattern,
      seed: 42,
      title: "Coloring page",
    });
    assert.strictEqual(built.pattern, pattern);
    assert.strictEqual(patterns.svgIsOriginal(built.svg), true);
    assert.match(built.svg, /<svg /);
    assert.match(built.svg, /<(circle|ellipse|polygon|path|line) /);
    assert.doesNotMatch(built.svg, /<image/i);
    assert.doesNotMatch(built.svg.replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, ""), /https?:/i);
    assert.doesNotMatch(built.svg, /font-family/i);
  });
});

test("the same seed rebuilds the same coloring page, and a new seed changes it", function () {
  var a = patterns.buildColoringSvg({ pattern: "mandala", seed: 7 });
  var b = patterns.buildColoringSvg({ pattern: "mandala", seed: 7 });
  var c = patterns.buildColoringSvg({ pattern: "mandala", seed: 8 });
  assert.strictEqual(a.svg, b.svg);
  assert.notStrictEqual(a.svg, c.svg);
});

test("mandala rings repeat petals around the center", function () {
  var built = patterns.buildColoringSvg({ pattern: "mandala", seed: 3 });
  var ellipses = (built.svg.match(/<ellipse /g) || []).length;
  assert.ok(ellipses >= 24);
  var sheet = templates.buildSheet({
    template: "coloring",
    paper: "a4",
    pattern: "flower",
    seed: 11,
    labels: LABELS,
  });
  assert.match(sheet.html, /coloring-art/);
  assert.strictEqual(patterns.svgIsOriginal(sheet.svg), true);
});

test("stored preferences keep generator choices and ignore unknown fields", function () {
  var parsed = templates.parseStoredPrefs(
    '{"template":"habit","paper":"letter","labelLang":"ja","title":"June","pattern":"star","seed":9,"email":"hidden@example.com"}'
  );
  assert.strictEqual(parsed.template, "habit");
  assert.strictEqual(parsed.paper, "letter");
  assert.strictEqual(parsed.labelLang, "ja");
  assert.strictEqual(parsed.title, "June");
  assert.strictEqual(parsed.pattern, "star");
  assert.strictEqual(parsed.seed, 9);
  assert.strictEqual(parsed.email, undefined);

  var fallback = templates.parseStoredPrefs("not-json");
  assert.strictEqual(fallback.template, "weekly");
  assert.strictEqual(fallback.paper, "a4");

  var serialized = templates.serializePrefs({
    template: "daily",
    paper: "a4",
    labelLang: "en",
    title: "Today",
    pattern: "geometric",
    seed: 4,
    name: "nope",
  });
  assert.strictEqual(
    serialized,
    '{"template":"daily","paper":"a4","labelLang":"en","title":"Today","pattern":"geometric","seed":4}'
  );
});

test("every printed sheet includes a localized footer line", function () {
  templates.TEMPLATES.forEach(function (template) {
    var sheet = templates.buildSheet({
      template: template,
      paper: "a4",
      labels: LABELS,
    });
    assert.match(sheet.html, /class="sheet-footer"/);
    assert.match(
      sheet.html,
      /General printable material, not medical, educational or professional advice · Home &amp; classroom use only · Do not resell/
    );
  });

  var zh = templates.buildSheet({
    template: "weekly",
    paper: "letter",
    labels: {
      printFooter:
        "一般列印素材，不是醫療、教育或專業建議 · 僅供家庭與課堂使用 · 請勿轉售",
    },
  });
  assert.match(zh.html, /請勿轉售/);
});

test("unknown template or paper values fall back to defaults", function () {
  var sheet = templates.buildSheet({
    template: "invoice",
    paper: "a3",
    labels: LABELS,
  });
  assert.strictEqual(sheet.template, "weekly");
  assert.strictEqual(sheet.paper, "a4");
});

console.log("\n" + passed + " tests passed");
