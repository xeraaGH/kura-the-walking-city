// art-helpers.js — shared painter's toolbox for every scene of Kura.
// Deterministic seeded speckle keeps each painted background identical
// between visits, so the city never shimmers or rearranges itself.
(function () {
  "use strict";
  var K = (window.Kura = window.Kura || {});

  function seededRandom(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function verticalGradient(ctx, x, y, w, h, stops) {
    var g = ctx.createLinearGradient(x, y, x, y + h);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    return g;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function fillRoundRect(ctx, x, y, w, h, r, color) {
    roundRectPath(ctx, x, y, w, h, r);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function ellipse(ctx, x, y, rx, ry, color) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function blob(ctx, x, y, r, color, wobble, seed) {
    var rnd = seededRandom(seed || 7);
    ctx.beginPath();
    var steps = 14;
    for (var i = 0; i <= steps; i++) {
      var a = (i / steps) * Math.PI * 2;
      var rr = r * (1 + (rnd() - 0.5) * (wobble || 0.18));
      var px = x + Math.cos(a) * rr;
      var py = y + Math.sin(a) * rr * 0.82;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function speckleField(ctx, seed, x, y, w, h, count, colors, maxR) {
    var rnd = seededRandom(seed);
    for (var i = 0; i < count; i++) {
      ctx.fillStyle = colors[Math.floor(rnd() * colors.length)];
      ctx.globalAlpha = 0.25 + rnd() * 0.55;
      ctx.beginPath();
      ctx.arc(x + rnd() * w, y + rnd() * h, 1 + rnd() * (maxR || 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function paintCloud(ctx, x, y, scale, color) {
    ctx.fillStyle = color;
    var puffs = [[0, 0, 46], [42, -12, 36], [84, 2, 42], [30, 12, 38], [68, 14, 34]];
    for (var i = 0; i < puffs.length; i++) {
      ctx.beginPath();
      ctx.ellipse(x + puffs[i][0] * scale, y + puffs[i][1] * scale,
        puffs[i][2] * scale, puffs[i][2] * 0.55 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function paintSunWithRays(ctx, x, y, r, t) {
    var glow = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.4);
    glow.addColorStop(0, "rgba(255,236,170,0.95)");
    glow.addColorStop(0.35, "rgba(255,205,110,0.45)");
    glow.addColorStop(1, "rgba(255,190,90,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - r * 3.4, y - r * 3.4, r * 6.8, r * 6.8);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(t * 0.00012) * 0.05);
    ctx.fillStyle = "rgba(255,214,120,0.55)";
    for (var i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.moveTo(r * 1.12, -r * 0.13);
      ctx.lineTo(r * 1.95, 0);
      ctx.lineTo(r * 1.12, r * 0.13);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    ellipse(ctx, x, y, r, r, "#ffe9a8");
    ellipse(ctx, x, y, r * 0.82, r * 0.82, "#fff6d8");
  }

  function buntingString(ctx, x1, y1, x2, y2, sag, colors, t, phase) {
    var sway = Math.sin(t * 0.0016 + (phase || 0)) * 4;
    ctx.strokeStyle = "rgba(70,40,30,0.75)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag + sway, x2, y2);
    ctx.stroke();
    var flags = 11;
    for (var i = 1; i < flags; i++) {
      var u = i / flags;
      var mx = (x1 + x2) / 2, my = Math.max(y1, y2) + sag + sway;
      var px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * mx + u * u * x2;
      var py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * my + u * u * y2;
      var flutter = Math.sin(t * 0.006 + i * 1.7 + (phase || 0)) * 3;
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.moveTo(px - 11, py);
      ctx.lineTo(px + 11, py);
      ctx.lineTo(px + flutter, py + 26);
      ctx.closePath();
      ctx.fill();
    }
  }

  function paperLantern(ctx, x, y, r, color, t, phase) {
    var sway = Math.sin(t * 0.002 + (phase || 0)) * 3;
    ctx.strokeStyle = "rgba(70,40,30,0.8)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y - r * 2.1);
    ctx.lineTo(x + sway, y - r);
    ctx.stroke();
    var glow = ctx.createRadialGradient(x + sway, y, 2, x + sway, y, r * 2.2);
    glow.addColorStop(0, "rgba(255,220,150,0.55)");
    glow.addColorStop(1, "rgba(255,210,130,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x + sway - r * 2.2, y - r * 2.2, r * 4.4, r * 4.4);
    ellipse(ctx, x + sway, y, r * 0.82, r, color);
    ctx.strokeStyle = "rgba(120,50,30,0.45)";
    ctx.lineWidth = 1.6;
    for (var i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(x + sway, y, Math.abs(i) * r * 0.34 + 2, r, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    fillRoundRect(ctx, x + sway - r * 0.34, y - r - 5, r * 0.68, 7, 3, "#7a3b2e");
    fillRoundRect(ctx, x + sway - r * 0.34, y + r - 2, r * 0.68, 7, 3, "#7a3b2e");
  }

  function leafyBranch(ctx, x, y, len, angle, leafColor, seed) {
    var rnd = seededRandom(seed || 31);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.strokeStyle = "#5d4030";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.5, -len * 0.16, len, -len * 0.05);
    ctx.stroke();
    for (var i = 0; i < 16; i++) {
      var u = 0.25 + rnd() * 0.75;
      var lx = len * u;
      var ly = -len * 0.16 * Math.sin(u * Math.PI) + (rnd() - 0.5) * 34;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate((rnd() - 0.5) * 1.6);
      ellipse(ctx, 0, 0, 17 + rnd() * 12, 8 + rnd() * 5, leafColor);
      ctx.restore();
    }
    ctx.restore();
  }

  function flowerPatch(ctx, seed, x, y, w, count, colors) {
    var rnd = seededRandom(seed);
    for (var i = 0; i < count; i++) {
      var fx = x + rnd() * w;
      var fy = y + (rnd() - 0.5) * 26;
      var c = colors[Math.floor(rnd() * colors.length)];
      ctx.strokeStyle = "#3e7d44";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(fx, fy + 12);
      ctx.lineTo(fx, fy);
      ctx.stroke();
      for (var p = 0; p < 5; p++) {
        var a = (p / 5) * Math.PI * 2;
        ellipse(ctx, fx + Math.cos(a) * 5, fy + Math.sin(a) * 5, 5, 5, c);
      }
      ellipse(ctx, fx, fy, 3.4, 3.4, "#fff3b0");
    }
  }

  function shellGround(ctx, baseY, t) {
    // The great domed shell the city rides on: warm stone tiles over green moss.
    verticalGradient(ctx, 0, baseY, 1280, 720 - baseY,
      [[0, "#e8a56b"], [0.35, "#d98a52"], [1, "#a85f3a"]]);
    ctx.fillStyle = "rgba(255,225,180,0.35)";
    ctx.beginPath();
    ctx.ellipse(640, baseY + 6, 760, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    var rnd = seededRandom(99);
    ctx.strokeStyle = "rgba(120,64,36,0.4)";
    ctx.lineWidth = 2;
    for (var row = 0; row < 4; row++) {
      var yy = baseY + 34 + row * 52;
      ctx.beginPath();
      ctx.moveTo(0, yy);
      ctx.quadraticCurveTo(640, yy - 26, 1280, yy);
      ctx.stroke();
      for (var i = 0; i < 9; i++) {
        var xx = ((i + (row % 2) * 0.5) / 9) * 1280 + rnd() * 8;
        ctx.beginPath();
        ctx.moveTo(xx, yy - 14);
        ctx.lineTo(xx - 16, yy + 38);
        ctx.stroke();
      }
    }
    speckleField(ctx, 1234, 0, baseY + 8, 1280, 720 - baseY - 16, 260,
      ["#ffd9a0", "#8a4f2c", "#7fae56", "#f4e3c2"], 3.2);
    flowerPatch(ctx, 555, 30, baseY + 44, 1220, 26,
      ["#ff7d9c", "#ffd166", "#ffffff", "#c77dff"]);
  }

  function distantValley(ctx, horizonY, scroll) {
    // Rolling flower meadow far below the shell rim, drifting when Kura walks.
    verticalGradient(ctx, 0, horizonY, 1280, 720 - horizonY,
      [[0, "#8fd0a0"], [0.5, "#5da86e"], [1, "#3c7d4e"]]);
    var off = (scroll || 0) % 320;
    for (var layer = 0; layer < 3; layer++) {
      ctx.fillStyle = ["#a8dcb0", "#79bd85", "#4f9a63"][layer];
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 30 + layer * 46);
      for (var x = -320; x <= 1600; x += 160) {
        ctx.quadraticCurveTo(x + 80 - off * (0.4 + layer * 0.3),
          horizonY - 16 + layer * 44, x + 160 - off * (0.4 + layer * 0.3),
          horizonY + 30 + layer * 46);
      }
      ctx.lineTo(1280, 720);
      ctx.lineTo(0, 720);
      ctx.closePath();
      ctx.fill();
    }
    speckleField(ctx, 777, 0, horizonY + 40, 1280, 200, 320,
      ["#ffffff", "#ffd166", "#ff9fb2", "#c77dff"], 2.6);
  }

  K.art = {
    seededRandom: seededRandom,
    verticalGradient: verticalGradient,
    roundRectPath: roundRectPath,
    fillRoundRect: fillRoundRect,
    ellipse: ellipse,
    blob: blob,
    speckleField: speckleField,
    paintCloud: paintCloud,
    paintSunWithRays: paintSunWithRays,
    buntingString: buntingString,
    paperLantern: paperLantern,
    leafyBranch: leafyBranch,
    flowerPatch: flowerPatch,
    shellGround: shellGround,
    distantValley: distantValley
  };
})();
