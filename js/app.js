(function () {
  "use strict";

  var calc = window.DeskChairCalculator;
  var i18n = window.DeskChairI18n;
  if (!calc || !i18n) return;

  var form = document.getElementById("calc-form");
  if (!form) return;

  var lang = document.documentElement.lang || "zh-TW";
  var pack = i18n.getPack(lang);
  var unit = "cm";

  var poplitealInput = document.getElementById("popliteal");
  var elbowInput = document.getElementById("elbow");
  var deskInput = document.getElementById("desk");
  var unitButtons = form.querySelectorAll("[data-unit]");
  var unitLabels = document.querySelectorAll("[data-unit-label]");
  var results = document.getElementById("results");
  var resultsBody = document.getElementById("results-body");
  var resetBtn = document.getElementById("reset-btn");

  function unitWord() {
    return unit === "in" ? pack.unitIn : pack.unitCm;
  }

  function setUnitLabels() {
    unitLabels.forEach(function (el) {
      el.textContent = unitWord();
    });
    unitButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-unit") === unit;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    });
  }

  function fieldErrorEl(name) {
    return document.getElementById(name + "-error");
  }

  function clearErrors() {
    ["popliteal", "elbow", "desk"].forEach(function (name) {
      var input = document.getElementById(name);
      var err = fieldErrorEl(name);
      if (input) {
        input.removeAttribute("aria-invalid");
        input.classList.remove("is-invalid");
      }
      if (err) {
        err.hidden = true;
        err.textContent = "";
      }
    });
  }

  function showError(name, error) {
    var input = document.getElementById(name);
    var err = fieldErrorEl(name);
    var message = pack[error.code] || pack.invalid;
    if (error.code === "range") {
      message = i18n.format(pack.range, {
        min: error.min,
        max: error.max,
        unit: unitWord(),
      });
    }
    if (input) {
      input.setAttribute("aria-invalid", "true");
      input.classList.add("is-invalid");
    }
    if (err) {
      err.hidden = false;
      err.textContent = message;
    }
  }

  function hideResults() {
    results.hidden = true;
    resultsBody.innerHTML = "";
  }

  function renderResults(result) {
    var u = unitWord();
    var html = "";
    html += '<div class="result-card">';
    html += "<h3>" + pack.seatLabel + "</h3>";
    html += '<p class="result-value">' + result.seatHeight + " <span>" + u + "</span></p>";
    html += '<p class="result-hint">' + pack.seatHint + "</p>";
    html += "</div>";
    html += '<div class="result-card">';
    html += "<h3>" + pack.deskLabel + "</h3>";
    html += '<p class="result-value">' + result.deskHeight + " <span>" + u + "</span></p>";
    html += '<p class="result-hint">' + pack.deskHint + "</p>";
    html += "</div>";

    if (result.deskAdvice) {
      html += '<div class="result-advice" role="status">';
      if (result.deskAdvice.type === "match") {
        html += "<p>" + pack.match + "</p>";
      } else if (result.deskAdvice.type === "raiseChair") {
        html +=
          "<p>" +
          i18n.format(pack.raiseChair, {
            diff: result.deskAdvice.difference,
            seat: result.deskAdvice.adjustedSeatHeight,
            unit: u,
          }) +
          "</p>";
      } else if (result.deskAdvice.type === "raiseDesk") {
        html +=
          "<p>" +
          i18n.format(pack.raiseDesk, {
            diff: result.deskAdvice.difference,
            unit: u,
          }) +
          "</p>";
      }
      html += "</div>";
    }

    html += '<p class="formula-note">' + pack.formulaNote + "</p>";
    resultsBody.innerHTML = html;
    results.hidden = false;
    results.focus();
  }

  function readForm() {
    return {
      popliteal: poplitealInput.value,
      elbow: elbowInput.value,
      desk: deskInput.value,
      unit: unit,
    };
  }

  function onSubmit(event) {
    event.preventDefault();
    clearErrors();
    var result = calc.calculate(readForm());
    if (!result.ok) {
      hideResults();
      var firstInvalid = null;
      ["popliteal", "elbow", "desk"].forEach(function (name) {
        if (result.errors[name]) {
          showError(name, result.errors[name]);
          if (!firstInvalid) firstInvalid = document.getElementById(name);
        }
      });
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    renderResults(result);
  }

  function convertInputs(nextUnit) {
    [poplitealInput, elbowInput, deskInput].forEach(function (input) {
      if (!input.value.trim()) return;
      var converted = calc.convertValue(input.value, unit, nextUnit);
      if (converted !== "") input.value = converted;
    });
  }

  unitButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-unit");
      if (next === unit) return;
      convertInputs(next);
      unit = next;
      setUnitLabels();
      clearErrors();
      hideResults();
    });
  });

  form.addEventListener("submit", onSubmit);

  resetBtn.addEventListener("click", function () {
    form.reset();
    unit = "cm";
    setUnitLabels();
    clearErrors();
    hideResults();
    poplitealInput.focus();
  });

  setUnitLabels();
})();
