// paint-rim.js — Scene 4: Kite Dock on the shell rim, above the clouds.
// Kites, rope coils, the oil can, wind chimes and Kura's great foot below.
(function () {
  "use strict";
  var K = (window.Kura = window.Kura || {});
  var A = K.art;

  function paintKite(ctx, x, y, size, colors, t, phase, tailLen) {
    var bobX = Math.sin(t * 0.0016 + phase) * 16;
    var bobY = Math.cos(t * 0.0021 + phase * 1.7) * 12;
    var kx = x + bobX, ky = y + bobY;
    ctx.save();
    ctx.translate(kx, ky);
    ctx.rotate(Math.sin(t * 0.0019 + phase) * 0.14);
    // diamond sail in four coloured quarters
    var quarters = [
      [[0, -size], [size * 0.72, 0], [0, 0], colors[0]],
      [[size * 0.72, 0], [0, size * 1.25], [0, 0], colors[1]],
      [[0, size * 1.25], [-size * 0.72, 0], [0, 0], colors[2]],
      [[-size * 0.72, 0], [0, -size], [0, 0], colors[3]]
    ];
    for (var q = 0; q < 4; q++) {
      ctx.fillStyle = quarters[q][3];
      ctx.beginPath();
      ctx.moveTo(quarters[q][0][0], quarters[q][0][1]);
      ctx.lineTo(quarters[q][1][0], quarters[q][1][1]);
      ctx.lineTo(quarters[q][2][0], quarters[q][2][1]);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = "rgba(70,40,30,0.65)";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.72, 0);
    ctx.lineTo(0, size * 1.25);
    ctx.lineTo(-size * 0.72, 0);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(0, size * 1.25);
    ctx.moveTo(-size * 0.72, 0);
    ctx.lineTo(size * 0.72, 0);
    ctx.stroke();
    A.ellipse(ctx, 0, 0, size * 0.16, size * 0.16, "#fff3e0");
    ctx.restore();
    // ribbon tail snaking down
    ctx.strokeStyle = "rgba(70,40,30,0.7)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(kx, ky + size * 1.25);
    for (var seg = 1; seg <= 6; seg++) {
      ctx.lineTo(kx + Math.sin(t * 0.004 + phase + seg * 1.1) * 20,
        ky + size * 1.25 + seg * (tailLen / 6));
    }
    ctx.stroke();
    for (var bow = 1; bow <= 5; bow++) {
      var bx2 = kx + Math.sin(t * 0.004 + phase + bow * 1.1) * 20;
      var by2 = ky + size * 1.25 + bow * (tailLen / 6);
      ctx.fillStyle = colors[bow % 4];
      ctx.beginPath();
      ctx.moveTo(bx2, by2);
      ctx.lineTo(bx2 - 13, by2 - 7);
      ctx.lineTo(bx2 - 11, by2 + 8);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(bx2, by2);
      ctx.lineTo(bx2 + 13, by2 - 7);
      ctx.lineTo(bx2 + 11, by2 + 8);
      ctx.closePath();
      ctx.fill();
    }
    return { x: kx, y: ky + size * 0.4 };
  }

  function paintRimScene(ctx, t, state) {
    A.verticalGradient(ctx, 0, 0, 1280, 720,
      [[0, "#3fa8c9"], [0.4, "#8fd8d8"], [0.72, "#ffe0ac"], [1, "#ffb37a"]]);
    A.paintSunWithRays(ctx, 1160, 92, 48, t);
    // valley glimpse between cloud banks
    A.distantValley(ctx, 470, state.flags.ending ? t * 0.09 : 0);
    // Kura's great leg and foot far below, mid-stride when she walks
    var stride = state.flags.ending ? Math.sin(t * 0.004) * 46 : 0;
    ctx.fillStyle = "#4f9a63";
    ctx.beginPath();
    ctx.moveTo(880, 520);
    ctx.quadraticCurveTo(920 + stride, 640, 900 + stride, 720);
    ctx.lineTo(1060 + stride, 720);
    ctx.quadraticCurveTo(1040 + stride, 620, 1020, 520);
    ctx.closePath();
    ctx.fill();
    A.speckleField(ctx, 7171, 890, 540, 150, 170, 60, ["#79bd85", "#3e7d44"], 4);
    for (var toe = 0; toe < 4; toe++) {
      A.ellipse(ctx, 916 + stride + toe * 38, 712, 20, 15, "#f7e3bc");
    }
    ctx.fillStyle = "rgba(29,80,90,0.85)";
    ctx.font = "italic 18px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(state.flags.ending ? "she's walking!" : "Kura's foot, resting",
      968, 512);
    // cloud sea rolling under the rim
    for (var bank = 0; bank < 7; bank++) {
      var cx = ((bank * 230 + (state.flags.ending ? t * 0.05 : t * 0.008)) % 1500) - 120;
      A.paintCloud(ctx, cx, 556 + (bank % 3) * 52, 1.25,
        "rgba(255,250,240,0.94)");
    }
    A.paintCloud(ctx, 120, 120, 0.9, "rgba(255,255,255,0.92)");
    A.paintCloud(ctx, 560, 76, 0.66, "rgba(255,250,238,0.88)");
    // the shell rim itself: a curved stone lip with moss and flowers
    ctx.fillStyle = "#d98a52";
    ctx.beginPath();
    ctx.moveTo(0, 470);
    ctx.quadraticCurveTo(430, 408, 860, 470);
    ctx.quadraticCurveTo(1080, 502, 1280, 486);
    ctx.lineTo(1280, 720);
    ctx.lineTo(0, 720);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#e8a56b";
    ctx.beginPath();
    ctx.moveTo(0, 470);
    ctx.quadraticCurveTo(430, 408, 860, 470);
    ctx.quadraticCurveTo(1080, 502, 1280, 486);
    ctx.lineTo(1280, 540);
    ctx.quadraticCurveTo(640, 486, 0, 528);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(120,64,36,0.45)";
    ctx.lineWidth = 3;
    for (var tile = 0; tile < 10; tile++) {
      ctx.beginPath();
      ctx.moveTo(tile * 140, 500 + Math.sin(tile) * 14);
      ctx.quadraticCurveTo(tile * 140 + 40, 580, tile * 140 + 16, 700);
      ctx.stroke();
    }
    A.speckleField(ctx, 8181, 0, 470, 1280, 240, 300,
      ["#ffd9a0", "#7fae56", "#8a4f2c", "#f4e3c2"], 3.4);
    A.flowerPatch(ctx, 919, 40, 500, 900, 30,
      ["#ff7d9c", "#ffd166", "#ffffff", "#c77dff"]);
    // dock posts with moored kite strings running up to the kites
    var kiteA = paintKite(ctx, 330, 168, 62, ["#e63950", "#ffd166", "#2a9d8f", "#fff3e0"], t, 0.4, 150);
    var kiteB = paintKite(ctx, 690, 118, 48, ["#c77dff", "#57c4d6", "#ff8c42", "#ffe9a8"], t, 2.6, 118);
    var kiteC = paintKite(ctx, 980, 210, 40, ["#2a9d8f", "#ff7d9c", "#ffd166", "#ffffff"], t, 4.8, 96);
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 1.8;
    var anchors = [[300, 520, kiteA], [660, 512, kiteB], [952, 528, kiteC]];
    for (var s = 0; s < anchors.length; s++) {
      ctx.beginPath();
      ctx.moveTo(anchors[s][0], anchors[s][1]);
      ctx.quadraticCurveTo((anchors[s][0] + anchors[s][2].x) / 2 + 30,
        (anchors[s][1] + anchors[s][2].y) / 2,
        anchors[s][2].x, anchors[s][2].y);
      ctx.stroke();
      ctx.fillStyle = "#6b4429";
      ctx.fillRect(anchors[s][0] - 7, anchors[s][1] - 8, 14, 62);
      A.ellipse(ctx, anchors[s][0], anchors[s][1] - 12, 13, 13, "#96633a");
      // string spool on the post
      A.ellipse(ctx, anchors[s][0] + 22, anchors[s][1] + 18, 12, 15, "#f7e3bc");
      ctx.strokeStyle = "#c9a86a";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(anchors[s][0] + 22, anchors[s][1] + 18, 12, 6, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.75)";
      ctx.lineWidth = 1.8;
    }
    // kite frames leaning on a rack, spare sails folded beside them
    ctx.strokeStyle = "#7a4a2a";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(96, 560);
    ctx.lineTo(300, 560);
    ctx.moveTo(116, 560);
    ctx.lineTo(116, 452);
    ctx.moveTo(280, 560);
    ctx.lineTo(280, 452);
    ctx.stroke();
    var sailColors = [["#ff8c42", "#fff3e0"], ["#57c4d6", "#ffd166"], ["#ff7d9c", "#c77dff"]];
    for (var frame = 0; frame < 3; frame++) {
      var fx = 148 + frame * 58;
      ctx.fillStyle = sailColors[frame][0];
      ctx.beginPath();
      ctx.moveTo(fx, 448);
      ctx.lineTo(fx + 34, 500);
      ctx.lineTo(fx, 556);
      ctx.lineTo(fx - 34, 500);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = sailColors[frame][1];
      ctx.beginPath();
      ctx.moveTo(fx, 448);
      ctx.lineTo(fx + 34, 500);
      ctx.lineTo(fx, 500);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(70,40,30,0.6)";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(fx, 448);
      ctx.lineTo(fx, 556);
      ctx.moveTo(fx - 34, 500);
      ctx.lineTo(fx + 34, 500);
      ctx.stroke();
    }
    ctx.fillStyle = "#4a3423";
    ctx.font = "bold 17px Georgia, serif";
    ctx.fillText("FESTIVAL KITES", 198, 592);
    // supply crates: rope coil and oil can until Pip takes them
    A.fillRoundRect(ctx, 470, 512, 96, 76, 8, "#96633a");
    A.fillRoundRect(ctx, 580, 528, 84, 60, 8, "#a87344");
    ctx.strokeStyle = "rgba(80,45,20,0.55)";
    ctx.lineWidth = 3;
    ctx.strokeRect(470, 512, 96, 76);
    ctx.strokeRect(580, 528, 84, 60);
    ctx.beginPath();
    ctx.moveTo(470, 512);
    ctx.lineTo(566, 588);
    ctx.moveTo(566, 512);
    ctx.lineTo(470, 588);
    ctx.stroke();
    if (!state.flags.ropeTaken) {
      ctx.strokeStyle = "#c9a86a";
      ctx.lineWidth = 10;
      for (var coil = 0; coil < 3; coil++) {
        ctx.beginPath();
        ctx.ellipse(518, 500 - coil * 9, 40 - coil * 7, 15 - coil * 2, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = "#a87f4e";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(552, 492);
      ctx.quadraticCurveTo(596, 478, 612, 506);
      ctx.stroke();
    }
    if (!state.flags.oilTaken) {
      var ox = 622, oy = 486;
      A.fillRoundRect(ctx, ox - 24, oy - 6, 48, 48, 9, "#2a7d8c");
      A.fillRoundRect(ctx, ox - 24, oy + 12, 48, 13, 4, "#ffd166");
      ctx.fillStyle = "#1d5a66";
      ctx.beginPath();
      ctx.moveTo(ox + 8, oy - 6);
      ctx.lineTo(ox + 40, oy - 44);
      ctx.lineTo(ox + 48, oy - 38);
      ctx.lineTo(ox + 22, oy - 2);
      ctx.closePath();
      ctx.fill();
      A.ellipse(ctx, ox + 47, oy - 41, 5, 5, "#f2c14e");
      ctx.strokeStyle = "#1d5a66";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(ox - 30, oy + 16, 13, 1.2, 4.6);
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 15px Georgia, serif";
      ctx.fillText("OIL", ox, oy + 22);
    }
    // wind chimes on a bamboo tripod, swaying and glinting
    ctx.strokeStyle = "#a87f4e";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(760, 580);
    ctx.lineTo(812, 420);
    ctx.moveTo(864, 580);
    ctx.lineTo(812, 420);
    ctx.moveTo(812, 580);
    ctx.lineTo(812, 420);
    ctx.stroke();
    var sway = Math.sin(t * 0.0026) * 6;
    ctx.strokeStyle = "rgba(70,40,30,0.7)";
    ctx.lineWidth = 2;
    for (var tube = -2; tube <= 2; tube++) {
      var tx = 812 + tube * 17 + sway * (1 + Math.abs(tube) * 0.2);
      ctx.beginPath();
      ctx.moveTo(812 + tube * 17, 424);
      ctx.lineTo(tx, 452);
      ctx.stroke();
      A.fillRoundRect(ctx, tx - 6, 452, 12, 52 - Math.abs(tube) * 7, 5,
        tube % 2 ? "#c9c9d4" : "#f2c14e");
    }
    A.ellipse(ctx, 812 + sway, 532, 13, 17, "#e63950");
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px Georgia, serif";
    ctx.fillText("風", 812 + sway, 537);
    // ladder back up to the plaza + sign
    ctx.strokeStyle = "#6b4429";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(78, 720);
    ctx.lineTo(96, 572);
    ctx.moveTo(132, 720);
    ctx.lineTo(144, 572);
    ctx.stroke();
    ctx.lineWidth = 5;
    for (var rung = 0; rung < 5; rung++) {
      ctx.beginPath();
      ctx.moveTo(92 - rung * 3, 600 + rung * 27);
      ctx.lineTo(142 - rung * 2, 600 + rung * 27);
      ctx.stroke();
    }
    A.fillRoundRect(ctx, 36, 524, 150, 36, 9, "#7a4a8c");
    ctx.fillStyle = "#f6eaff";
    ctx.font = "bold 19px Georgia, serif";
    ctx.fillText("↑ PLAZA", 111, 548);
    A.buntingString(ctx, 180, 404, 760, 360, 52,
      ["#e63950", "#ffd166", "#2a9d8f", "#c77dff"], t, 1.4);
    A.paperLantern(ctx, 430, 438, 16, "#ff8c42", t, 0.9);
    A.paperLantern(ctx, 700, 420, 16, "#ffd166", t, 3.3);
  }

  K.paintRimScene = paintRimScene;
})();
