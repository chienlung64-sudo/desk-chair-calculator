"use strict";

var assert = require("assert");
var calc = require("../js/calculator.js");

var passed = 0;

function test(name, fn) {
  fn();
  passed += 1;
  console.log("ok  " + name);
}

test("seat height equals popliteal height; desk height equals elbow height", function () {
  var result = calc.calculate({
    popliteal: "42",
    elbow: "68",
    desk: "",
    unit: "cm",
  });
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.seatHeight, 42);
  assert.strictEqual(result.deskHeight, 68);
  assert.strictEqual(result.deskAdvice, null);
});

test("higher desk suggests raising the chair and using a matching footrest", function () {
  var result = calc.calculate({
    popliteal: 42,
    elbow: 68,
    desk: 74,
    unit: "cm",
  });
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.deskAdvice.type, "raiseChair");
  assert.strictEqual(result.deskAdvice.difference, 6);
  assert.strictEqual(result.deskAdvice.footrestHeight, 6);
  assert.strictEqual(result.deskAdvice.adjustedSeatHeight, 48);
});

test("lower desk suggests raising the desk", function () {
  var result = calc.calculate({
    popliteal: 42,
    elbow: 68,
    desk: 64,
    unit: "cm",
  });
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.deskAdvice.type, "raiseDesk");
  assert.strictEqual(result.deskAdvice.difference, 4);
});

test("matching desk reports no change", function () {
  var result = calc.calculate({
    popliteal: 42,
    elbow: 68,
    desk: 68,
    unit: "cm",
  });
  assert.strictEqual(result.deskAdvice.type, "match");
});

test("inch input is converted with 1 inch = 2.54 cm", function () {
  var result = calc.calculate({
    popliteal: "16.5",
    elbow: "26.8",
    desk: "",
    unit: "in",
  });
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.seatHeightCm, 41.9);
  assert.strictEqual(result.deskHeightCm, 68.1);
  assert.strictEqual(result.seatHeight, 16.5);
  assert.strictEqual(result.deskHeight, 26.8);
});

test("empty required fields fail and produce no result", function () {
  var result = calc.calculate({
    popliteal: "",
    elbow: "68",
    desk: "",
    unit: "cm",
  });
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.errors.popliteal.code, "empty");
  assert.strictEqual(result.seatHeight, undefined);
});

test("negative values fail", function () {
  var result = calc.calculate({
    popliteal: "-40",
    elbow: "68",
    desk: "-70",
    unit: "cm",
  });
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.errors.popliteal.code, "negative");
  assert.strictEqual(result.errors.desk.code, "negative");
});

test("out-of-range values fail", function () {
  var result = calc.calculate({
    popliteal: "20",
    elbow: "100",
    desk: "30",
    unit: "cm",
  });
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.errors.popliteal.code, "range");
  assert.strictEqual(result.errors.elbow.code, "range");
  assert.strictEqual(result.errors.desk.code, "range");
});

test("non-numeric values fail", function () {
  var result = calc.calculate({
    popliteal: "abc",
    elbow: "68",
    unit: "cm",
  });
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.errors.popliteal.code, "invalid");
});

test("elbow height must be above popliteal height", function () {
  var result = calc.calculate({
    popliteal: "50",
    elbow: "48",
    unit: "cm",
  });
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.errors.elbow.code, "elbowBelowKnee");
});

test("comma decimals are accepted", function () {
  var result = calc.calculate({
    popliteal: "42,5",
    elbow: "68,0",
    unit: "cm",
  });
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.seatHeight, 42.5);
});

test("optional desk may be omitted", function () {
  var result = calc.calculate({
    popliteal: "40",
    elbow: "65",
    unit: "cm",
  });
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.deskAdvice, null);
});

test("unit conversion helper", function () {
  assert.strictEqual(calc.convertValue("42", "cm", "in"), "16.5");
  assert.strictEqual(calc.convertValue("16.5", "in", "cm"), "41.9");
});

console.log("\n" + passed + " tests passed");
