// paint-harness.js — Scene 3: Harness Deck beside Kura's great head.
// The steering bell, its rope and oil can fittings, driver Ruma,
// and the Blooming Valley waiting far below.
(function () {
  "use strict";
  var K = (window.Kura = window.Kura || {});
  var A = K.art;

  function paintTurtleHead(ctx, t, state) {
    var bob = Math.sin(t * 0.0009) * 7;
    var hx = 1010, hy = 330 + bob;
    // neck sweeping in from the shell edge
    ctx.fillStyle = "#5da86e";
    ctx.beginPath();
    ctx.moveTo(1280, 210);
    ctx.quadraticCurveTo(1120, 250 + bob, hx + 90, hy - 40);
    ctx.lineTo(hx + 120, hy + 120);
    ctx.quadraticCurveTo(1180, 520, 1280, 560);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(62,125,68,0.55)";
    ctx.beginPath();
    ctx.moveTo(1280, 470);
    ctx.quadraticCurveTo(1160, 470 + bob, hx + 110, hy + 90);
    ctx.lineTo(hx + 120, hy + 120);
    ctx.quadraticCurveTo(1180, 520, 1280, 560);
    ctx.closePath();
    ctx.fill();
    // head: broad, kind, unmistakably a turtle
    A.ellipse(ctx, hx, hy, 148, 112, "#6fbc7c");
    A.ellipse(ctx, hx - 30, hy + 34, 112, 76, "#8fd0a0");
    A.ellipse(ctx, hx - 108, hy + 26, 52, 44, "#79bd85");
    // shell-pattern spots on the crown
    var spots = [[-40, -72, 30], [34, -84, 24], [88, -52, 20], [-96, -34, 18], [10, -40, 16]];
    for (var i = 0; i < spots.length; i++) {
      A.ellipse(ctx, hx + spots[i][0], hy + spots[i][1], spots[i][2], spots[i][2] * 0.72,
        "rgba(62,125,68,0.5)");
    }
    A.speckleField(ctx, 3131, hx - 140, hy - 100, 280, 200, 90,
      ["#a8dcb0", "#4f9a63"], 3.4);
    // the great eye: slow blink, looks toward Pip's side of the deck
    var blink = (t % 5200) > 4980 ? 0.12 : 1;
    A.ellipse(ctx, hx - 66, hy - 22, 24, 24 * blink, "#ffffff");
    if (blink > 0.5) {
      A.ellipse(ctx, hx - 74, hy - 20, 12.5, 12.5, "#173f4d");
      A.ellipse(ctx, hx - 81, hy - 27, 5.4, 5.4, "#ffffff");
      ctx.strokeStyle = "rgba(40,90,50,0.8)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(hx - 66, hy - 26, 26, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }
    // nostril + gentle mouth, opens in a yawn once she walks
    A.ellipse(ctx, hx - 142, hy + 6, 6, 8, "#3e7d44");
    ctx.strokeStyle = "#3e7d44";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    if (state.flags.ending) {
      ctx.arc(hx - 104, hy + 52, 26, 0.15, Math.PI - 0.4);
      ctx.stroke();
      A.ellipse(ctx, hx - 104, hy + 62, 20, 10, "#c65b6e");
    } else {
      ctx.moveTo(hx - 146, hy + 48);
      ctx.quadraticCurveTo(hx - 96, hy + 66, hx - 44, hy + 50);
      ctx.stroke();
    }
    // rosy cheek + festival ribbon tied by the harness crew
    A.ellipse(ctx, hx - 20, hy + 38, 26, 16, "rgba(255,140,160,0.5)");
    ctx.save();
    ctx.translate(hx + 96, hy - 96);
    ctx.rotate(Math.sin(t * 0.003) * 0.16);
    ctx.fillStyle = "#e63950";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-38, -20);
    ctx.lineTo(-30, 14);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(38, -24);
    ctx.lineTo(34, 12);
    ctx.closePath();
    ctx.fill();
    A.ellipse(ctx, 0, 0, 10, 10, "#ffd166");
    ctx.restore();
    // leather harness straps over the neck, brass rings
    ctx.strokeStyle = "#7a4a2a";
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(1188, 238 + bob);
    ctx.quadraticCurveTo(1128, 400 + bob, 1196, 548);
    ctx.stroke();
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(1096, 268 + bob);
    ctx.quadraticCurveTo(1052, 400 + bob, 1108, 540);
    ctx.stroke();
    ctx.strokeStyle = "#f2c14e";
    ctx.lineWidth = 6;
    var rings = [[1152, 356], [1078, 392], [1172, 470]];
    for (var r = 0; r < rings.length; r++) {
      ctx.beginPath();
      ctx.arc(rings[r][0], rings[r][1] + bob, 17, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function paintSteeringBell(ctx, t, state) {
    var bx = 430, by = 300;
    var swing = state.flags.bellRinging
      ? Math.sin(t * 0.014) * 0.24
      : Math.sin(t * 0.0012) * 0.02;
    // timber A-frame
    ctx.strokeStyle = "#6b4429";
    ctx.lineCap = "round";
    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.moveTo(bx - 168, 560);
    ctx.lineTo(bx - 40, 168);
    ctx.moveTo(bx + 168, 560);
    ctx.lineTo(bx + 40, 168);
    ctx.stroke();
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(bx - 196, 176);
    ctx.lineTo(bx + 196, 176);
    ctx.stroke();
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(bx - 128, 420);
    ctx.lineTo(bx + 128, 420);
    ctx.stroke();
    // carved sun disc on the crossbeam
    A.ellipse(ctx, bx, 176, 30, 30, "#f2c14e");
    A.ellipse(ctx, bx, 176, 21, 21, "#ffd166");
    ctx.fillStyle = "#8a5a1a";
    ctx.font = "bold 17px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("KURA", bx, 182);
    // the bell itself, swinging from the beam
    ctx.save();
    ctx.translate(bx, 196);
    ctx.rotate(swing);
    ctx.fillStyle = "#8a5a1a";
    ctx.fillRect(-13, -16, 26, 30);
    var bellGrad = ctx.createLinearGradient(-96, 0, 96, 0);
    bellGrad.addColorStop(0, "#b87a1e");
    bellGrad.addColorStop(0.32, "#f2c14e");
    bellGrad.addColorStop(0.55, "#ffe29a");
    bellGrad.addColorStop(0.8, "#e8a93a");
    bellGrad.addColorStop(1, "#9a6414");
    ctx.fillStyle = bellGrad;
    ctx.beginPath();
    ctx.moveTo(-34, 12);
    ctx.quadraticCurveTo(-78, 44, -84, 118);
    ctx.quadraticCurveTo(-98, 152, -104, 168);
    ctx.lineTo(104, 168);
    ctx.quadraticCurveTo(98, 152, 84, 118);
    ctx.quadraticCurveTo(78, 44, 34, 12);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(122,74,20,0.65)";
    ctx.lineWidth = 3.4;
    var bands = [58, 104, 146];
    for (var i = 0; i < bands.length; i++) {
      ctx.beginPath();
      ctx.moveTo(-86 + i * 4, bands[i]);
      ctx.quadraticCurveTo(0, bands[i] + 20, 86 - i * 4, bands[i]);
      ctx.stroke();
    }
    // engraved wave + flower row
    ctx.strokeStyle = "rgba(122,74,20,0.8)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (var w = -72; w <= 72; w += 8) {
      var wy = 126 + Math.sin(w * 0.16) * 6;
      if (w === -72) ctx.moveTo(w, wy); else ctx.lineTo(w, wy);
    }
    ctx.stroke();
    for (var f = -2; f <= 2; f++) {
      A.ellipse(ctx, f * 34, 82, 7, 7, "rgba(180,64,46,0.85)");
      A.ellipse(ctx, f * 34, 82, 3, 3, "#ffe29a");
    }
    // mouth shadow, clapper ball when fitted
    A.ellipse(ctx, 0, 170, 102, 17, "#6b4420");
    if (state.flags.clapperFitted) {
      var sway = Math.sin(t * (state.flags.bellRinging ? 0.016 : 0.002)) * 14;
      ctx.strokeStyle = "#5d3a1a";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(0, 158);
      ctx.lineTo(sway, 196);
      ctx.stroke();
      A.ellipse(ctx, sway, 206, 19, 19, "#d98a2e");
      A.ellipse(ctx, sway - 6, 199, 6, 6, "#ffe29a");
    } else {
      ctx.fillStyle = "rgba(255,240,210,0.92)";
      ctx.font = "italic 18px Georgia, serif";
      ctx.fillText("no clapper…", 0, 206);
    }
    ctx.restore();
    // bell rope: frayed stub, or the new coil rope once fitted
    if (state.flags.ropeFitted) {
      ctx.strokeStyle = "#c9a86a";
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(bx + 150, 196);
      ctx.quadraticCurveTo(bx + 186, 330, bx + 168, 468);
      ctx.stroke();
      ctx.strokeStyle = "rgba(140,105,55,0.8)";
      ctx.lineWidth = 3;
      for (var twist = 0; twist < 9; twist++) {
        var ty = 224 + twist * 28;
        ctx.beginPath();
        ctx.moveTo(bx + 158 + Math.sin(twist) * 8, ty);
        ctx.lineTo(bx + 178 + Math.sin(twist) * 8, ty + 12);
        ctx.stroke();
      }
      A.ellipse(ctx, bx + 168, 482, 15, 19, "#a87f4e");
    } else {
      ctx.strokeStyle = "#a8905e";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(bx + 150, 196);
      ctx.quadraticCurveTo(bx + 172, 262, bx + 158, 318);
      ctx.stroke();
      ctx.lineWidth = 3;
      for (var strand = -2; strand <= 2; strand++) {
        ctx.beginPath();
        ctx.moveTo(bx + 158, 318);
        ctx.quadraticCurveTo(bx + 158 + strand * 9, 342, bx + 150 + strand * 13, 360);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(74,52,35,0.9)";
      ctx.font = "italic 17px Georgia, serif";
      ctx.fillText("frayed rope", bx + 196, 336);
    }
    // oil sheen on the pivot once oiled; squeak marks before
    if (state.flags.bellOiled) {
      A.ellipse(ctx, bx - 52, 196, 12, 7, "rgba(255,236,170,0.95)");
      ctx.fillStyle = "rgba(74,52,35,0.9)";
      ctx.font = "italic 17px Georgia, serif";
      ctx.fillText("oiled ✓", bx - 120, 200);
    } else {
      ctx.fillStyle = "rgba(74,52,35,0.9)";
      ctx.font = "italic 17px Georgia, serif";
      ctx.fillText("dry pivot — squeak!", bx - 168, 200);
    }
    // sound arcs while ringing
    if (state.flags.bellRinging) {
      ctx.strokeStyle = "rgba(255,214,90,0.85)";
      ctx.lineWidth = 5;
      for (var arc = 0; arc < 3; arc++) {
        var ar = 130 + ((t * 0.14 + arc * 46) % 140);
        ctx.globalAlpha = 1 - (ar - 130) / 160;
        ctx.beginPath();
        ctx.arc(bx, by + 40, ar, -0.7, 0.7);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(bx, by + 40, ar, Math.PI - 0.7, Math.PI + 0.7);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  }

  function paintHarnessScene(ctx, t, state) {
    A.verticalGradient(ctx, 0, 0, 1280, 520,
      [[0, "#4fb3cf"], [0.45, "#9adcd2"], [0.8, "#ffe3ae"], [1, "#ffc98a"]]);
    A.paintSunWithRays(ctx, 150, 100, 50, t);
    A.paintCloud(ctx, 420, 70, 0.8, "rgba(255,255,255,0.92)");
    A.paintCloud(ctx, 820, 110, 0.62, "rgba(255,250,238,0.88)");
    // the Blooming Valley far below, a river of flowers to the horizon
    A.distantValley(ctx, 330, state.flags.ending ? t * 0.09 : 0);
    ctx.strokeStyle = "rgba(120,220,240,0.85)";
    ctx.lineWidth = 17;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-20, 520);
    ctx.bezierCurveTo(300, 430, 520, 540, 820, 452);
    ctx.bezierCurveTo(1020, 398, 1160, 452, 1300, 410);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-20, 512);
    ctx.bezierCurveTo(300, 422, 520, 532, 820, 444);
    ctx.stroke();
    // deck platform over the shell edge
    A.shellGround(ctx, 512, t);
    ctx.fillStyle = "#96633a";
    ctx.fillRect(0, 512, 1280, 18);
    ctx.strokeStyle = "rgba(90,45,20,0.5)";
    ctx.lineWidth = 3;
    for (var plank = 0; plank < 16; plank++) {
      ctx.beginPath();
      ctx.moveTo(plank * 84, 512);
      ctx.lineTo(plank * 84 - 22, 640);
      ctx.stroke();
    }
    // safety rail with rope swags
    ctx.fillStyle = "#7a4a2a";
    for (var post = 0; post < 7; post++) ctx.fillRect(30 + post * 120, 452, 11, 66);
    ctx.strokeStyle = "#c9a86a";
    ctx.lineWidth = 5;
    for (var swag = 0; swag < 6; swag++) {
      ctx.beginPath();
      ctx.moveTo(36 + swag * 120, 460);
      ctx.quadraticCurveTo(96 + swag * 120, 494, 156 + swag * 120, 460);
      ctx.stroke();
    }
    paintTurtleHead(ctx, t, state);
    paintSteeringBell(ctx, t, state);
    // signal-flag pole + windsock showing the valley breeze
    ctx.fillStyle = "#6b4429";
    ctx.fillRect(96, 238, 10, 290);
    var flagColors = ["#e63950", "#ffd166", "#2a9d8f"];
    for (var fl = 0; fl < 3; fl++) {
      var wave = Math.sin(t * 0.008 + fl * 1.6) * 7;
      ctx.fillStyle = flagColors[fl];
      ctx.beginPath();
      ctx.moveTo(106, 248 + fl * 40);
      ctx.quadraticCurveTo(150, 240 + fl * 40 + wave, 188, 254 + fl * 40 + wave);
      ctx.quadraticCurveTo(150, 268 + fl * 40 + wave, 106, 276 + fl * 40);
      ctx.closePath();
      ctx.fill();
    }
    ctx.save();
    ctx.translate(150, 398);
    ctx.rotate(Math.sin(t * 0.0022) * 0.1 - 0.12);
    ctx.fillStyle = "#ff8c42";
    ctx.beginPath();
    ctx.moveTo(0, -15);
    ctx.lineTo(96, -5);
    ctx.lineTo(96, 7);
    ctx.lineTo(0, 15);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#fff3e0";
    ctx.fillRect(30, -11, 18, 24);
    ctx.fillRect(66, -8, 16, 18);
    ctx.restore();
    // driver’s chart table with the valley map
    A.fillRoundRect(ctx, 648, 470, 150, 18, 6, "#7a4a2a");
    ctx.fillStyle = "#6b4429";
    ctx.fillRect(662, 488, 12, 62);
    ctx.fillRect(772, 488, 12, 62);
    A.fillRoundRect(ctx, 656, 428, 134, 46, 5, "#f7e3bc");
    ctx.strokeStyle = "#2a9d8f";
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(666, 462);
    ctx.bezierCurveTo(700, 436, 736, 466, 780, 440);
    ctx.stroke();
    A.ellipse(ctx, 780, 440, 8, 8, "#e63950");
    A.ellipse(ctx, 668, 460, 7, 7, "#5da86e");
    ctx.fillStyle = "#4a3423";
    ctx.font = "bold 14px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("BLOOMING VALLEY", 723, 422);
    // back to plaza sign
    A.fillRoundRect(ctx, 18, 548, 150, 36, 9, "#1d6f7a");
    ctx.fillStyle = "#eafffa";
    ctx.font = "bold 19px Georgia, serif";
    ctx.fillText("← PLAZA", 93, 572);
    A.buntingString(ctx, 110, 220, 700, 150, 60,
      ["#e63950", "#ffd166", "#2a9d8f", "#ff8c42"], t, 0.7);
    A.paperLantern(ctx, 250, 300, 17, "#ffd166", t, 2.0);
    A.paperLantern(ctx, 640, 262, 17, "#ff7d9c", t, 4.2);
    if (state.flags.ending) {
      // petals streaming past as Kura strides
      var rnd = A.seededRandom(60606);
      for (var petal = 0; petal < 42; petal++) {
        var px = ((rnd() * 1400 + t * (0.12 + rnd() * 0.2)) % 1400) - 60;
        var py = 120 + rnd() * 420 + Math.sin(t * 0.004 + petal) * 16;
        A.ellipse(ctx, px, py, 8, 5,
          ["#ff9fb2", "#ffd166", "#ffffff", "#c77dff"][petal % 4]);
      }
    }
  }

  K.paintHarnessScene = paintHarnessScene;
})();
