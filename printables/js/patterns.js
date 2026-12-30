/**
 * Original procedural coloring-page SVG.
 * Every shape is drawn by this file. There are no images, fonts, or clip art.
 *
 * Works in the browser (window.PrintablePatterns) and in Node (module.exports).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.PrintablePatterns = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var PATTERNS = ["mandala", "geometric", "flower", "star"];
  var VIEW_W = 800;
  var VIEW_H = 1000;
  var CX = 400;
  var CY = 500;

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function normalizeSeed(seed) {
    var n = Number(seed);
    if (!Number.isFinite(n)) return 1;
    n = Math.floor(Math.abs(n));
    if (n === 0) return 1;
    return n % 1000000007;
  }

  function pick(rng, list) {
    return list[Math.floor(rng() * list.length) % list.length];
  }

  function range(rng, min, max) {
    return min + rng() * (max - min);
  }

  function irange(rng, min, max) {
    return Math.floor(range(rng, min, max + 1));
  }

  function fmt(n) {
    return (Math.round(n * 100) / 100).toString();
  }

  function circle(cx, cy, r, extra) {
    return (
      '<circle cx="' +
      fmt(cx) +
      '" cy="' +
      fmt(cy) +
      '" r="' +
      fmt(r) +
      '"' +
      (extra || "") +
      "/>"
    );
  }

  function ellipse(cx, cy, rx, ry, rotate, extra) {
    var transform =
      rotate ? ' transform="rotate(' + fmt(rotate) + " " + fmt(cx) + " " + fmt(cy) + ')"' : "";
    return (
      '<ellipse cx="' +
      fmt(cx) +
      '" cy="' +
      fmt(cy) +
      '" rx="' +
      fmt(rx) +
      '" ry="' +
      fmt(ry) +
      '"' +
      transform +
      (extra || "") +
      "/>"
    );
  }

  function line(x1, y1, x2, y2) {
    return (
      '<line x1="' +
      fmt(x1) +
      '" y1="' +
      fmt(y1) +
      '" x2="' +
      fmt(x2) +
      '" y2="' +
      fmt(y2) +
      '"/>'
    );
  }

  function polygon(points) {
    return '<polygon points="' + points + '"/>';
  }

  function path(d) {
    return '<path d="' + d + '"/>';
  }

  function polar(cx, cy, r, deg) {
    var rad = ((deg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  }

  function regularPolygon(cx, cy, r, sides, rotate) {
    var pts = [];
    var i;
    for (i = 0; i < sides; i += 1) {
      var p = polar(cx, cy, r, rotate + (360 / sides) * i);
      pts.push(fmt(p.x) + "," + fmt(p.y));
    }
    return polygon(pts.join(" "));
  }

  function starPolygon(cx, cy, outer, inner, points, rotate) {
    var pts = [];
    var i;
    var total = points * 2;
    for (i = 0; i < total; i += 1) {
      var r = i % 2 === 0 ? outer : inner;
      var p = polar(cx, cy, r, rotate + (360 / total) * i);
      pts.push(fmt(p.x) + "," + fmt(p.y));
    }
    return polygon(pts.join(" "));
  }

  function petalRing(cx, cy, count, radius, rx, ry, rotate) {
    var parts = [];
    var i;
    for (i = 0; i < count; i += 1) {
      var deg = rotate + (360 / count) * i;
      var p = polar(cx, cy, radius, deg);
      parts.push(ellipse(p.x, p.y, rx, ry, deg));
    }
    return parts.join("");
  }

  function spokeRing(cx, cy, count, inner, outer, rotate) {
    var parts = [];
    var i;
    for (i = 0; i < count; i += 1) {
      var deg = rotate + (360 / count) * i;
      var a = polar(cx, cy, inner, deg);
      var b = polar(cx, cy, outer, deg);
      parts.push(line(a.x, a.y, b.x, b.y));
    }
    return parts.join("");
  }

  function wrapSvg(inner, title) {
    var safeTitle = String(title || "Coloring page")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      VIEW_W +
      " " +
      VIEW_H +
      '" role="img" aria-label="' +
      safeTitle +
      '">' +
      "<title>" +
      safeTitle +
      "</title>" +
      '<rect x="24" y="24" width="752" height="952" fill="none" stroke="#111" stroke-width="3"/>' +
      '<g fill="none" stroke="#111" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">' +
      inner +
      "</g></svg>"
    );
  }

  function drawMandala(rng) {
    var parts = [];
    var rings = irange(rng, 4, 6);
    var petals = pick(rng, [8, 10, 12, 16]);
    var rotate = range(rng, 0, 20);
    var i;
    parts.push(circle(CX, CY, 28));
    parts.push(circle(CX, CY, 52));
    parts.push(regularPolygon(CX, CY, 70, petals, rotate));
    for (i = 0; i < rings; i += 1) {
      var radius = 96 + i * 42;
      var rx = 14 + (i % 3) * 3;
      var ry = 24 + i * 2;
      parts.push(circle(CX, CY, radius - 16));
      parts.push(petalRing(CX, CY, petals, radius, rx, ry, rotate + i * 8));
      if (i % 2 === 0) {
        parts.push(spokeRing(CX, CY, petals, radius - 18, radius + 14, rotate));
      } else {
        parts.push(petalRing(CX, CY, petals, radius + 8, 7, 7, rotate + 180 / petals));
      }
    }
    var outer = 96 + (rings - 1) * 42 + 36;
    parts.push(circle(CX, CY, outer));
    parts.push(petalRing(CX, CY, petals * 2, Math.min(outer + 18, 338), 9, 14, rotate));
    parts.push(circle(CX, CY, 348));
    return parts.join("");
  }

  function drawGeometric(rng) {
    var parts = [];
    var sides = pick(rng, [3, 4, 5, 6, 8]);
    var rotate = range(rng, 0, 30);
    var i;
    var j;
    for (i = 0; i < 6; i += 1) {
      parts.push(regularPolygon(CX, CY, 70 + i * 48, sides, rotate + i * 12));
      parts.push(circle(CX, CY, 58 + i * 48));
    }
    var cells = pick(rng, [4, 5, 6]);
    var size = 92;
    var originX = CX - ((cells - 1) * size) / 2;
    var originY = 168;
    for (i = 0; i < cells; i += 1) {
      for (j = 0; j < cells; j += 1) {
        var x = originX + j * size;
        var y = originY + i * size + 40;
        if (Math.abs(x - CX) < 40 && Math.abs(y - CY) < 40) continue;
        parts.push(regularPolygon(x, y, 28, 4, 45));
        parts.push(circle(x, y, 10));
      }
    }
    parts.push(regularPolygon(CX, CY, 340, 8, rotate));
    return parts.join("");
  }

  function drawFlower(rng) {
    var parts = [];
    var blooms = pick(rng, [1, 3]);
    var positions =
      blooms === 1
        ? [{ x: CX, y: 430, s: 1 }]
        : [
            { x: CX, y: 360, s: 0.92 },
            { x: 250, y: 620, s: 0.62 },
            { x: 550, y: 620, s: 0.62 },
          ];
    var b;
    for (b = 0; b < positions.length; b += 1) {
      var bloom = positions[b];
      var petals = pick(rng, [6, 8, 10, 12]);
      var rotate = range(rng, 0, 24);
      var scale = bloom.s;
      parts.push(circle(bloom.x, bloom.y, 36 * scale));
      parts.push(circle(bloom.x, bloom.y, 58 * scale));
      parts.push(petalRing(bloom.x, bloom.y, petals, 110 * scale, 34 * scale, 70 * scale, rotate));
      parts.push(petalRing(bloom.x, bloom.y, petals, 78 * scale, 18 * scale, 36 * scale, rotate + 180 / petals));
      parts.push(circle(bloom.x, bloom.y, 168 * scale));
    }
    parts.push(path("M400 620 C 392 740, 408 820, 400 910"));
    parts.push(ellipse(332, 760, 54, 22, -28));
    parts.push(ellipse(468, 800, 54, 22, 28));
    parts.push(ellipse(348, 860, 42, 18, -18));
    parts.push(line(120, 930, 680, 930));
    return parts.join("");
  }

  function drawStar(rng) {
    var parts = [];
    var points = pick(rng, [5, 6, 7, 8]);
    var rotate = range(rng, 0, 18);
    var i;
    parts.push(starPolygon(CX, CY, 250, 108, points, rotate));
    parts.push(starPolygon(CX, CY, 188, 82, points, rotate + 180 / points));
    parts.push(starPolygon(CX, CY, 120, 52, points, rotate));
    parts.push(circle(CX, CY, 36));
    parts.push(circle(CX, CY, 268));
    parts.push(spokeRing(CX, CY, points * 2, 268, 318, rotate));
    var satellites = pick(rng, [6, 8]);
    for (i = 0; i < satellites; i += 1) {
      var p = polar(CX, CY, 340, rotate + (360 / satellites) * i);
      parts.push(starPolygon(p.x, p.y, 36, 16, 5, rotate + i * 12));
    }
    parts.push(regularPolygon(CX, CY, 372, 12, rotate));
    return parts.join("");
  }

  function isPattern(name) {
    return PATTERNS.indexOf(name) !== -1;
  }

  function buildColoringSvg(options) {
    var opts = options || {};
    var pattern = isPattern(opts.pattern) ? opts.pattern : "mandala";
    var seed = normalizeSeed(opts.seed);
    var rng = mulberry32(seed + PATTERNS.indexOf(pattern) * 97);
    var inner;
    if (pattern === "geometric") inner = drawGeometric(rng);
    else if (pattern === "flower") inner = drawFlower(rng);
    else if (pattern === "star") inner = drawStar(rng);
    else inner = drawMandala(rng);
    var svg = wrapSvg(inner, opts.title || "Coloring page");
    return {
      pattern: pattern,
      seed: seed,
      svg: svg,
    };
  }

  function svgIsOriginal(svg) {
    var text = String(svg || "");
    if (text.indexOf("<svg") === -1) return false;
    if (/<image[\s>]/i.test(text)) return false;
    if (/<script[\s>]/i.test(text)) return false;
    if (/xlink:href|href\s*=\s*["']https?:/i.test(text)) return false;
    if (/url\(/i.test(text)) return false;
    if (/@import/i.test(text)) return false;
    var withoutNs = text.replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, "");
    if (/https?:/i.test(withoutNs)) return false;
    return true;
  }

  return {
    PATTERNS: PATTERNS,
    VIEW_W: VIEW_W,
    VIEW_H: VIEW_H,
    mulberry32: mulberry32,
    normalizeSeed: normalizeSeed,
    isPattern: isPattern,
    buildColoringSvg: buildColoringSvg,
    svgIsOriginal: svgIsOriginal,
  };
});
