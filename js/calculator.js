/**
 * Desk and chair height calculator.
 * Simplified reference formulas (not medical advice):
 *   recommended seat height  ≈ seated popliteal height (with shoes)
 *   recommended desk height  ≈ seated elbow-to-floor height
 *   if current desk is higher: raise chair by (desk − elbow height) and use a footrest of that height
 *   if current desk is lower:  raise the desk by (elbow height − desk)
 *
 * Works in the browser (window.DeskChairCalculator) and in Node (module.exports).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.DeskChairCalculator = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var CM_PER_INCH = 2.54;

  /** Inclusive adult ranges in centimetres. Values outside these are rejected. */
  var LIMITS_CM = {
    popliteal: { min: 30, max: 60 },
    elbow: { min: 45, max: 90 },
    desk: { min: 40, max: 120 },
  };

  function toCm(value, unit) {
    return unit === "in" ? value * CM_PER_INCH : value;
  }

  function fromCm(valueCm, unit) {
    return unit === "in" ? valueCm / CM_PER_INCH : valueCm;
  }

  function roundTo(value, digits) {
    var factor = Math.pow(10, digits);
    return Math.round((value + Number.EPSILON) * factor) / factor;
  }

  function parseNumber(raw) {
    if (raw === null || raw === undefined) {
      return { empty: true };
    }
    var text = String(raw).trim().replace(",", ".");
    if (text === "") {
      return { empty: true };
    }
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text)) {
      return { invalid: true };
    }
    var value = Number(text);
    if (!Number.isFinite(value)) {
      return { invalid: true };
    }
    return { value: value };
  }

  function validateField(raw, field, unit, optional) {
    var parsed = parseNumber(raw);
    if (parsed.empty) {
      if (optional) {
        return { ok: true, empty: true };
      }
      return { ok: false, code: "empty" };
    }
    if (parsed.invalid) {
      return { ok: false, code: "invalid" };
    }
    if (parsed.value < 0) {
      return { ok: false, code: "negative" };
    }
    var valueCm = toCm(parsed.value, unit);
    var limits = LIMITS_CM[field];
    if (valueCm < limits.min || valueCm > limits.max) {
      return {
        ok: false,
        code: "range",
        min: roundTo(fromCm(limits.min, unit), unit === "in" ? 1 : 0),
        max: roundTo(fromCm(limits.max, unit), unit === "in" ? 1 : 0),
      };
    }
    return { ok: true, valueCm: valueCm, value: parsed.value };
  }

  /**
   * @param {object} input
   * @param {string|number} input.popliteal
   * @param {string|number} input.elbow
   * @param {string|number} [input.desk]
   * @param {"cm"|"in"} input.unit
   */
  function calculate(input) {
    var unit = input && input.unit === "in" ? "in" : "cm";
    var errors = {};

    var popliteal = validateField(input && input.popliteal, "popliteal", unit, false);
    var elbow = validateField(input && input.elbow, "elbow", unit, false);
    var desk = validateField(input && input.desk, "desk", unit, true);

    if (!popliteal.ok) errors.popliteal = popliteal;
    if (!elbow.ok) errors.elbow = elbow;
    if (!desk.ok) errors.desk = desk;

    if (popliteal.ok && elbow.ok && elbow.valueCm <= popliteal.valueCm) {
      errors.elbow = { ok: false, code: "elbowBelowKnee" };
    }

    if (Object.keys(errors).length > 0) {
      return { ok: false, errors: errors, unit: unit };
    }

    var digits = unit === "in" ? 1 : 1;
    var seatCm = popliteal.valueCm;
    var deskCm = elbow.valueCm;
    var result = {
      ok: true,
      unit: unit,
      seatHeight: roundTo(fromCm(seatCm, unit), digits),
      deskHeight: roundTo(fromCm(deskCm, unit), digits),
      seatHeightCm: roundTo(seatCm, 1),
      deskHeightCm: roundTo(deskCm, 1),
      deskAdvice: null,
    };

    if (!desk.empty) {
      var deltaCm = desk.valueCm - deskCm;
      var deltaDisplay = roundTo(fromCm(Math.abs(deltaCm), unit), digits);
      if (Math.abs(deltaCm) < 0.05) {
        result.deskAdvice = { type: "match" };
      } else if (deltaCm > 0) {
        result.deskAdvice = {
          type: "raiseChair",
          difference: deltaDisplay,
          differenceCm: roundTo(deltaCm, 1),
          footrestHeight: deltaDisplay,
          adjustedSeatHeight: roundTo(fromCm(seatCm + deltaCm, unit), digits),
        };
      } else {
        result.deskAdvice = {
          type: "raiseDesk",
          difference: deltaDisplay,
          differenceCm: roundTo(-deltaCm, 1),
        };
      }
    }

    return result;
  }

  function convertValue(raw, fromUnit, toUnit) {
    var parsed = parseNumber(raw);
    if (!parsed.value && parsed.value !== 0) {
      return "";
    }
    if (fromUnit === toUnit) {
      return String(parsed.value);
    }
    var cm = toCm(parsed.value, fromUnit);
    var converted = fromCm(cm, toUnit);
    return String(roundTo(converted, toUnit === "in" ? 1 : 1));
  }

  return {
    CM_PER_INCH: CM_PER_INCH,
    LIMITS_CM: LIMITS_CM,
    calculate: calculate,
    convertValue: convertValue,
    parseNumber: parseNumber,
    toCm: toCm,
    fromCm: fromCm,
    roundTo: roundTo,
  };
});
