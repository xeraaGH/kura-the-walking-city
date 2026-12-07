// paint-plaza.js — Scene 1: Festival Plaza on Kura's shell.
// Bakery stall, turtle fountain, notice board, stairs to the greenhouse,
// the harness arch and the rim ladder all read at a glance.
(function () {
  "use strict";
  var K = (window.Kura = window.Kura || {});
  var A = K.art;

  function paintHouse(ctx, x, y, w, h, wall, roof, seed) {
    A.fillRoundRect(ctx, x, y, w, h, 10, wall);
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(x - 14, y + 8);
    ctx.quadraticCurveTo(x + w / 2, y - h * 0.42, x + w + 14, y + 8);
    ctx.quadraticCurveTo(x + w / 2, y + h * 0.1, x - 14, y + 8);
    ctx.fill();
    ctx.strokeStyle = "rgba(90,40,25,0.35)";
    ctx.lineWidth = 2;
    for (var i = 1; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(x - 8 + i * (w + 16) / 5, y + 4);
      ctx.quadraticCurveTo(x + w / 2, y - h * 0.3, x + w + 8 - (5 - i) * (w + 16) / 5, y + 4);
      ctx.stroke();
    }
    var rnd = A.seededRandom(seed);
    for (var win = 0; win < 3; win++) {
      var wx = x + 18 + win * (w - 40) / 2;
      A.fillRoundRect(ctx, wx, y + h * 0.34, 30, 42, 12, "#ffe9a8");
      ctx.strokeStyle = "#7a4a30";
      ctx.lineWidth = 3;
      A.roundRectPath(ctx, wx, y + h * 0.34, 30, 42, 12);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(wx + 15, y + h * 0.34);
      ctx.lineTo(wx + 15, y + h * 0.34 + 42);
      ctx.stroke();
      if (rnd() > 0.4) A.flowerPatch(ctx, seed + win, wx - 4, y + h * 0.34 + 50, 38, 4,
        ["#ff7d9c", "#ffd166", "#ffffff"]);
    }
    A.speckleField(ctx, seed + 50, x + 6, y + h * 0.55, w - 12, h * 0.4, 40,
      ["rgba(160,90,50,0.5)", "rgba(255,240,210,0.6)"], 2.4);
  }

  function paintStallAwning(ctx, x, y, w, colors) {
    for (var i = 0; i < 8; i++) {
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.moveTo(x + i * w / 8, y);
      ctx.lineTo(x + (i + 1) * w / 8, y);
      ctx.lineTo(x + (i + 1) * w / 8 + 12, y + 44);
      ctx.quadraticCurveTo(x + (i + 0.5) * w / 8 + 6, y + 58, x + i * w / 8 + 12, y + 44);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = "rgba(90,40,25,0.4)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, 4);
  }

  function paintBakeryStall(ctx, t, state) {
    // Sinta's stall: striped awning, bread shelves, bun tray, hanging sign.
    ctx.fillStyle = "#8a5a36";
    ctx.fillRect(806, 356, 12, 190);
    ctx.fillRect(1108, 356, 12, 190);
    A.fillRoundRect(ctx, 792, 452, 342, 96, 10, "#a06a3e");
    A.fillRoundRect(ctx, 792, 452, 342, 20, 8, "#c98a52");
    paintStallAwning(ctx, 786, 306, 356, ["#e63950", "#fff3e0"]);
    ctx.save();
    ctx.translate(964, 292);
    ctx.rotate(Math.sin(t * 0.0018) * 0.04);
    A.fillRoundRect(ctx, -86, -26, 172, 44, 10, "#5d3a24");
    ctx.fillStyle = "#ffe9bd";
    ctx.font = "bold 25px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("SINTA'S BUNS", 0, 5);
    ctx.restore();
    // bread loaves on two shelves
    var rnd = A.seededRandom(4242);
    for (var shelf = 0; shelf < 2; shelf++) {
      var sy = 486 + shelf * 34;
      ctx.fillStyle = "#7a4a2a";
      ctx.fillRect(806, sy + 12, 314, 6);
      for (var i = 0; i < 7; i++) {
        var bx = 830 + i * 44 + rnd() * 6;
        A.ellipse(ctx, bx, sy, 19, 12, shelf ? "#e8a558" : "#d98a3e");
        ctx.strokeStyle = "rgba(120,64,25,0.65)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx - 9, sy - 6);
        ctx.lineTo(bx - 3, sy + 2);
        ctx.moveTo(bx + 2, sy - 7);
        ctx.lineTo(bx + 8, sy + 1);
        ctx.stroke();
      }
    }
    // festival bun tray with sunfruit glaze, steam curls
    A.fillRoundRect(ctx, 1018, 420, 104, 16, 6, "#6b4429");
    for (var b = 0; b < 4; b++) {
      A.ellipse(ctx, 1038 + b * 26, 414, 13, 10, "#f2b25c");
      A.ellipse(ctx, 1038 + b * 26, 408, 6, 4, "#ff8c42");
      ctx.strokeStyle = "rgba(255,255,255,0.75)";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      var sx = 1038 + b * 26;
      ctx.moveTo(sx, 398);
      ctx.bezierCurveTo(sx - 6, 386, sx + 6, 378, sx + Math.sin(t * 0.004 + b) * 4, 366);
      ctx.stroke();
    }
    if (state.flags.gotSpoon) {
      ctx.fillStyle = "#fff3e0";
      ctx.font = "italic 17px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("sunfruit buns!", 1070, 462);
    }
    A.paperLantern(ctx, 824, 392, 17, "#ffb703", t, 1.2);
    A.paperLantern(ctx, 1104, 392, 17, "#ff7d9c", t, 3.1);
  }

  function paintFruitStall(ctx, t) {
    ctx.fillStyle = "#8a5a36";
    ctx.fillRect(196, 372, 11, 168);
    ctx.fillRect(430, 372, 11, 168);
    A.fillRoundRect(ctx, 184, 462, 270, 82, 10, "#96633a");
    paintStallAwning(ctx, 178, 326, 282, ["#2a9d8f", "#fff3e0"]);
    var fruits = ["#ff8c42", "#e63950", "#ffd166", "#90be6d", "#c77dff"];
    var rnd = A.seededRandom(8181);
    for (var crate = 0; crate < 3; crate++) {
      var cx = 206 + crate * 86;
      A.fillRoundRect(ctx, cx, 478, 76, 44, 6, "#7a4a2a");
      for (var i = 0; i < 9; i++) {
        A.ellipse(ctx, cx + 12 + rnd() * 52, 476 + rnd() * 14, 10, 10,
          fruits[Math.floor(rnd() * fruits.length)]);
      }
    }
    ctx.fillStyle = "#ffe9bd";
    ctx.font = "bold 20px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("VALLEY FRUIT", 319, 316);
    A.paperLantern(ctx, 214, 402, 15, "#2a9d8f", t, 5.0);
  }

  function paintFountain(ctx, t, state) {
    var cx = 622, cy = 512;
    A.ellipse(ctx, cx, cy + 44, 168, 40, "rgba(90,45,25,0.35)");
    A.ellipse(ctx, cx, cy + 30, 162, 42, "#b8734a");
    A.ellipse(ctx, cx, cy + 18, 152, 38, "#d98a52");
    A.ellipse(ctx, cx, cy + 14, 138, 32, "#3fb6c9");
    A.ellipse(ctx, cx, cy + 12, 120, 26, "#63d2e0");
    // ripples + sparkle
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 2;
    for (var i = 0; i < 4; i++) {
      var rr = ((t * 0.03 + i * 34) % 120) + 12;
      ctx.globalAlpha = 1 - rr / 150;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 14, rr, rr * 0.24, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // little stone turtle spouting from the middle
    A.ellipse(ctx, cx, cy - 26, 44, 30, "#5da86e");
    A.ellipse(ctx, cx, cy - 34, 34, 22, "#79bd85");
    ctx.strokeStyle = "rgba(40,90,50,0.6)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(cx, cy - 34, 20, 13, 0, 0, Math.PI * 2);
    ctx.stroke();
    A.ellipse(ctx, cx + 48, cy - 38, 15, 13, "#8fd0a0");
    A.ellipse(ctx, cx + 53, cy - 42, 3, 3, "#173f4d");
    A.ellipse(ctx, cx - 34, cy - 4, 12, 8, "#5da86e");
    A.ellipse(ctx, cx + 34, cy - 4, 12, 8, "#5da86e");
    // water arc from its mouth
    ctx.strokeStyle = "rgba(190,240,255,0.9)";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx + 60, cy - 34);
    ctx.quadraticCurveTo(cx + 104, cy - 74, cx + 118, cy + 8);
    ctx.stroke();
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx + 60, cy - 30);
    ctx.quadraticCurveTo(cx + 92, cy - 58, cx + 102, cy + 10);
    ctx.stroke();
    for (var d = 0; d < 7; d++) {
      var u = ((t * 0.0009 + d / 7) % 1);
      var dx = cx + 60 + u * 58;
      var dy = cy - 34 - Math.sin(u * Math.PI) * 44 + u * u * 48;
      A.ellipse(ctx, dx, dy, 3.4, 4.6, "rgba(210,245,255,0.95)");
    }
    // drain grate with a brass glint until the clapper is fished out
    A.fillRoundRect(ctx, cx - 128, cy + 22, 58, 26, 8, "#4a4a55");
    ctx.strokeStyle = "#22222c";
    ctx.lineWidth = 3;
    for (var bar = 0; bar < 5; bar++) {
      ctx.beginPath();
      ctx.moveTo(cx - 118 + bar * 12, cy + 24);
      ctx.lineTo(cx - 118 + bar * 12, cy + 46);
      ctx.stroke();
    }
    if (!state.flags.clapperGot) {
      var glint = 0.55 + Math.sin(t * 0.006) * 0.45;
      ctx.fillStyle = "rgba(255,214,90," + glint.toFixed(2) + ")";
      ctx.beginPath();
      var gx = cx - 99, gy = cy + 34;
      ctx.moveTo(gx, gy - 13);
      ctx.lineTo(gx + 4, gy - 3);
      ctx.lineTo(gx + 14, gy);
      ctx.lineTo(gx + 4, gy + 3);
      ctx.lineTo(gx, gy + 13);
      ctx.lineTo(gx - 4, gy + 3);
      ctx.lineTo(gx - 14, gy);
      ctx.lineTo(gx - 4, gy - 3);
      ctx.closePath();
      ctx.fill();
    }
    A.flowerPatch(ctx, 222, cx - 170, cy + 58, 340, 12,
      ["#ff7d9c", "#ffd166", "#ffffff"]);
  }

  function paintNoticeBoard(ctx, t, state) {
    ctx.fillStyle = "#6b4429";
    ctx.fillRect(96, 392, 12, 150);
    ctx.fillRect(238, 392, 12, 150);
    A.fillRoundRect(ctx, 78, 262, 192, 148, 10, "#8a5a36");
    A.fillRoundRect(ctx, 90, 274, 168, 124, 8, "#f7e3bc");
    ctx.fillStyle = "#b3402e";
    ctx.font = "bold 21px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("FESTIVAL TODAY!", 174, 302);
    ctx.fillStyle = "#4a3423";
    ctx.font = "16px Georgia, serif";
    ctx.fillText("Kura walks to the", 174, 328);
    ctx.fillText("Blooming Valley", 174, 350);
    ctx.font = "bold 15.5px Georgia, serif";
    ctx.fillStyle = "#1d6f7a";
    ctx.fillText("LONG · LONG · short", 174, 378);
    // pinned notes + a child's drawing of the turtle
    A.fillRoundRect(ctx, 98, 386, 44, 34, 3, "#ffffff");
    A.ellipse(ctx, 120, 402, 14, 9, "#79bd85");
    A.ellipse(ctx, 136, 398, 6, 5, "#8fd0a0");
    A.fillRoundRect(ctx, 206, 386, 44, 34, 3, "#ffe9a8");
    ctx.fillStyle = "#4a3423";
    ctx.font = "12px Georgia, serif";
    ctx.fillText("lost:", 228, 400);
    ctx.fillText("clapper!", 228, 414);
    ctx.fillStyle = "#e63950";
    A.ellipse(ctx, 174, 282, 6, 6, "#e63950");
    if (state.flags.readBoard) {
      ctx.fillStyle = "rgba(29,111,122,0.9)";
      ctx.font = "italic 15px Georgia, serif";
      ctx.fillText("(in your journal: J)", 174, 432);
    }
    A.paperLantern(ctx, 86, 246, 15, "#ffd166", t, 2.4);
    A.paperLantern(ctx, 262, 246, 15, "#ff7d9c", t, 4.4);
  }

  function paintPlazaScene(ctx, t, state) {
    A.verticalGradient(ctx, 0, 0, 1280, 560,
      [[0, "#57c4d6"], [0.45, "#a8e0d8"], [0.78, "#ffe3ae"], [1, "#ffc98a"]]);
    A.paintSunWithRays(ctx, 1146, 104, 52, t);
    A.paintCloud(ctx, 90, 84, 1.0, "rgba(255,255,255,0.92)");
    A.paintCloud(ctx, 520, 56, 0.75, "rgba(255,250,238,0.9)");
    A.paintCloud(ctx, 880, 128, 0.62, "rgba(255,255,255,0.85)");
    // birds wheeling over the shell
    ctx.strokeStyle = "rgba(40,70,90,0.75)";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    for (var b = 0; b < 5; b++) {
      var bx = 240 + b * 150 + Math.sin(t * 0.0006 + b * 2) * 26;
      var by = 120 + (b % 3) * 34 + Math.cos(t * 0.0011 + b) * 8;
      var flap = Math.sin(t * 0.012 + b * 1.9) * 7;
      ctx.beginPath();
      ctx.moveTo(bx - 14, by + flap);
      ctx.quadraticCurveTo(bx - 4, by - 6, bx, by);
      ctx.quadraticCurveTo(bx + 4, by - 6, bx + 14, by + flap);
      ctx.stroke();
    }
    // back row of shell houses
    paintHouse(ctx, 292, 238, 210, 210, "#ffe8c8", "#e4572e", 11);
    paintHouse(ctx, 512, 206, 236, 242, "#ffd9c0", "#c73e54", 22);
    paintHouse(ctx, 756, 232, 204, 216, "#fff0d6", "#e8873a", 33);
    // windmill silhouette behind the roofs, turning lazily
    ctx.save();
    ctx.translate(1052, 196);
    ctx.fillStyle = "#8a5a36";
    ctx.beginPath();
    ctx.moveTo(-16, 150);
    ctx.lineTo(-7, 0);
    ctx.lineTo(7, 0);
    ctx.lineTo(16, 150);
    ctx.closePath();
    ctx.fill();
    ctx.rotate(t * 0.00045);
    ctx.fillStyle = "#fff3e0";
    for (var sail = 0; sail < 4; sail++) {
      ctx.rotate(Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(16, -74);
      ctx.lineTo(34, -70);
      ctx.lineTo(10, 0);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    A.ellipse(ctx, 1052, 196, 10, 10, "#5d3a24");
    // harness arch, left of the houses
    ctx.fillStyle = "#7a4a2a";
    ctx.fillRect(452, 330, 16, 180);
    ctx.fillRect(560, 330, 16, 180);
    ctx.beginPath();
    ctx.arc(514, 332, 66, Math.PI, 0);
    ctx.lineWidth = 20;
    ctx.strokeStyle = "#96633a";
    ctx.stroke();
    A.fillRoundRect(ctx, 446, 238, 138, 36, 9, "#1d6f7a");
    ctx.fillStyle = "#eafffa";
    ctx.font = "bold 16.5px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("HARNESS DECK →", 515, 262);
    // greenhouse stairs, far right
    ctx.fillStyle = "#b8734a";
    for (var step = 0; step < 6; step++) {
      ctx.fillRect(1162 + step * 4, 508 - step * 30, 118 - step * 4, 16);
    }
    ctx.strokeStyle = "#7a4a2a";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(1166, 470);
    ctx.lineTo(1268, 322);
    ctx.stroke();
    A.fillRoundRect(ctx, 1146, 282, 128, 36, 9, "#2a7d4f");
    ctx.fillStyle = "#eaffea";
    ctx.font = "bold 19px Georgia, serif";
    ctx.fillText("GREENHOUSE ↑", 1210, 306);
    A.leafyBranch(ctx, 1278, 250, 150, 2.75, "#4f9a63", 91);
    A.leafyBranch(ctx, 2, 210, 170, 0.35, "#5da86e", 92);
    A.shellGround(ctx, 498, t);
    // bunting + lanterns strung over the plaza
    A.buntingString(ctx, 60, 196, 640, 158, 74,
      ["#e63950", "#ffd166", "#2a9d8f", "#ff8c42", "#c77dff"], t, 0);
    A.buntingString(ctx, 640, 158, 1230, 200, 80,
      ["#2a9d8f", "#ff7d9c", "#ffd166", "#e4572e", "#57c4d6"], t, 2.2);
    A.paperLantern(ctx, 420, 252, 19, "#ff8c42", t, 0.6);
    A.paperLantern(ctx, 700, 236, 19, "#ffd166", t, 2.8);
    A.paperLantern(ctx, 980, 256, 19, "#2a9d8f", t, 4.9);
    paintFruitStall(ctx, t);
    paintNoticeBoard(ctx, t, state);
    paintFountain(ctx, t, state);
    paintBakeryStall(ctx, t, state);
    // crates, barrels, a sleeping cat on a cushion
    A.fillRoundRect(ctx, 36, 520, 62, 52, 6, "#96633a");
    A.fillRoundRect(ctx, 48, 478, 52, 46, 6, "#a87344");
    ctx.strokeStyle = "rgba(80,45,20,0.55)";
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 520, 62, 52);
    ctx.strokeRect(48, 478, 52, 46);
    A.ellipse(ctx, 1150, 560, 30, 36, "#8a5a36");
    A.ellipse(ctx, 1150, 528, 28, 10, "#a87344");
    ctx.strokeStyle = "#5d3a24";
    ctx.beginPath();
    ctx.ellipse(1150, 556, 30, 9, 0, 0, Math.PI);
    ctx.stroke();
    A.ellipse(ctx, 340, 592, 44, 14, "#c73e54");
    A.ellipse(ctx, 340, 580, 34, 16, "#f2a65a");
    A.ellipse(ctx, 368, 574, 14, 12, "#f2a65a");
    ctx.fillStyle = "#f2a65a";
    ctx.beginPath();
    ctx.moveTo(358, 566); ctx.lineTo(362, 552); ctx.lineTo(368, 564);
    ctx.moveTo(372, 564); ctx.lineTo(379, 552); ctx.lineTo(381, 566);
    ctx.fill();
    ctx.strokeStyle = "#c97b3a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(312, 580, 16, 2.6, 5.6);
    ctx.stroke();
    ctx.fillStyle = "rgba(70,40,30,0.8)";
    ctx.font = "italic 16px Georgia, serif";
    ctx.fillText("z z", 392, 556 + Math.sin(t * 0.003) * 3);
    // rim ladder, front left, going down the shell curve
    ctx.strokeStyle = "#6b4429";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(128, 556);
    ctx.lineTo(112, 700);
    ctx.moveTo(176, 556);
    ctx.lineTo(164, 700);
    ctx.stroke();
    ctx.lineWidth = 5;
    for (var rung = 0; rung < 5; rung++) {
      ctx.beginPath();
      ctx.moveTo(126 - rung * 3, 582 + rung * 28);
      ctx.lineTo(174 - rung * 2, 582 + rung * 28);
      ctx.stroke();
    }
    A.fillRoundRect(ctx, 78, 512, 128, 34, 9, "#7a4a8c");
    ctx.fillStyle = "#f6eaff";
    ctx.font = "bold 18px Georgia, serif";
    ctx.fillText("↓ KITE DOCK", 142, 535);
  }

  K.paintPlazaScene = paintPlazaScene;
})();
