// paint-greenhouse.js — Scene 2: Rooftop Greenhouse under a glass dome.
// Sunfruit tree, beehive, seedling trays and Old Tam's workbench.
(function () {
  "use strict";
  var K = (window.Kura = window.Kura || {});
  var A = K.art;

  function paintGlassDome(ctx, t) {
    A.verticalGradient(ctx, 0, 0, 1280, 560,
      [[0, "#7fd4e8"], [0.5, "#c8ecd8"], [1, "#ffe9b8"]]);
    A.paintSunWithRays(ctx, 1080, 96, 46, t);
    A.paintCloud(ctx, 160, 76, 0.85, "rgba(255,255,255,0.9)");
    A.paintCloud(ctx, 640, 52, 0.66, "rgba(255,250,238,0.88)");
    // dome ribs sweeping over the whole scene
    ctx.strokeStyle = "rgba(29,111,122,0.55)";
    ctx.lineWidth = 7;
    for (var i = 0; i < 5; i++) {
      var spread = 180 + i * 190;
      ctx.beginPath();
      ctx.moveTo(640 - spread, 540);
      ctx.quadraticCurveTo(640, -140 - i * 30, 640 + spread, 540);
      ctx.stroke();
    }
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(29,111,122,0.35)";
    for (var ring = 0; ring < 3; ring++) {
      ctx.beginPath();
      ctx.ellipse(640, 150 + ring * 130, 560 - ring * 60, 90, 0, 0.12, Math.PI - 0.12);
      ctx.stroke();
    }
    // glass shine streaks
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.beginPath();
    ctx.moveTo(240, 0);
    ctx.lineTo(420, 0);
    ctx.lineTo(220, 540);
    ctx.lineTo(90, 540);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(900, 0);
    ctx.lineTo(990, 0);
    ctx.lineTo(830, 540);
    ctx.lineTo(770, 540);
    ctx.closePath();
    ctx.fill();
    // hanging planters from the ribs
    var spots = [[300, 210], [520, 150], [760, 150], [980, 216]];
    for (var p = 0; p < spots.length; p++) {
      var px = spots[p][0], py = spots[p][1] + Math.sin(t * 0.0016 + p * 2) * 4;
      ctx.strokeStyle = "rgba(70,40,30,0.7)";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(px, py - 90);
      ctx.lineTo(px, py);
      ctx.stroke();
      A.ellipse(ctx, px, py + 14, 34, 18, "#c65b39");
      A.blob(ctx, px, py - 2, 30, "#4f9a63", 0.3, 300 + p);
      A.flowerPatch(ctx, 400 + p, px - 30, py - 8, 60, 5,
        ["#ff7d9c", "#ffd166", "#c77dff"]);
      ctx.strokeStyle = "#3e7d44";
      ctx.lineWidth = 3;
      for (var vine = -1; vine <= 1; vine++) {
        ctx.beginPath();
        ctx.moveTo(px + vine * 20, py + 22);
        ctx.quadraticCurveTo(px + vine * 30, py + 62, px + vine * 18, py + 96);
        ctx.stroke();
        A.ellipse(ctx, px + vine * 18, py + 96, 9, 6, "#5da86e");
      }
    }
  }

  function paintSunfruitTree(ctx, t, state) {
    var bx = 880, by = 540;
    // terracotta planter ring
    A.ellipse(ctx, bx, by + 26, 150, 34, "rgba(90,45,25,0.3)");
    A.ellipse(ctx, bx, by + 12, 142, 32, "#b85c38");
    A.ellipse(ctx, bx, by + 4, 130, 27, "#8a4a2c");
    A.flowerPatch(ctx, 909, bx - 130, by + 16, 260, 14,
      ["#ffd166", "#ff7d9c", "#ffffff"]);
    // gnarled trunk + branches
    ctx.strokeStyle = "#6b4429";
    ctx.lineCap = "round";
    ctx.lineWidth = 34;
    ctx.beginPath();
    ctx.moveTo(bx, by + 6);
    ctx.quadraticCurveTo(bx - 18, by - 120, bx + 6, by - 216);
    ctx.stroke();
    ctx.lineWidth = 17;
    var branches = [[-128, -300], [-52, -348], [66, -356], [140, -292], [10, -392]];
    for (var i = 0; i < branches.length; i++) {
      ctx.beginPath();
      ctx.moveTo(bx + 4, by - 208);
      ctx.quadraticCurveTo(bx + branches[i][0] * 0.5, by - 280,
        bx + branches[i][0], by + branches[i][1] + 60);
      ctx.stroke();
    }
    // layered canopy blobs
    var canopy = [
      [0, -330, 128, "#3e7d44"], [-118, -282, 92, "#4f9a63"],
      [122, -278, 96, "#4f9a63"], [-58, -368, 88, "#5da86e"],
      [66, -372, 90, "#5da86e"], [0, -300, 104, "#6fbc7c"]
    ];
    for (var c = 0; c < canopy.length; c++) {
      A.blob(ctx, bx + canopy[c][0], by + canopy[c][1], canopy[c][2],
        canopy[c][3], 0.22, 600 + c * 17);
    }
    A.speckleField(ctx, 606, bx - 190, by - 440, 380, 260, 190,
      ["#8fd0a0", "#2f6b3a", "#c8ecd8"], 4);
    // glowing sunfruit, fewer once Pip has picked one
    var fruitSpots = [[-132, -268], [-64, -330], [18, -384], [96, -330],
      [148, -252], [-168, -196], [58, -268], [-24, -262], [170, -320]];
    var picked = state.flags.gotFruit ? 1 : 0;
    for (var f = picked; f < fruitSpots.length; f++) {
      var fx = bx + fruitSpots[f][0];
      var fy = by + fruitSpots[f][1] + Math.sin(t * 0.002 + f * 1.8) * 3;
      var glow = ctx.createRadialGradient(fx, fy, 2, fx, fy, 34);
      glow.addColorStop(0, "rgba(255,190,80,0.75)");
      glow.addColorStop(1, "rgba(255,170,60,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(fx - 34, fy - 34, 68, 68);
      A.ellipse(ctx, fx, fy, 17, 17, "#ff9e2c");
      A.ellipse(ctx, fx - 5, fy - 6, 6, 6, "#ffd166");
      A.ellipse(ctx, fx + 6, fy - 18, 9, 5, "#3e7d44");
    }
    // beehive hanging from the left branch
    var hx = bx - 196, hy = by - 252;
    ctx.strokeStyle = "#6b4429";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(hx, hy - 74);
    ctx.lineTo(hx, hy - 34);
    ctx.stroke();
    var hiveColors = ["#f2c14e", "#e8a93a", "#f2c14e", "#e8a93a", "#d98a2e"];
    for (var band = 0; band < 5; band++) {
      A.ellipse(ctx, hx, hy - 26 + band * 17, 34 - Math.abs(band - 1.6) * 5, 13,
        hiveColors[band]);
    }
    A.ellipse(ctx, hx, hy + 22, 11, 8, "#5d3a1a");
    if (!state.flags.beesAsleep) {
      // busy bees orbiting the hive and the fruit
      for (var bee = 0; bee < 9; bee++) {
        var ang = t * 0.004 + bee * 2.4;
        var rad = 52 + (bee % 3) * 26;
        var ex = hx + Math.cos(ang) * rad;
        var ey = hy + Math.sin(ang * 1.7) * 30;
        A.ellipse(ctx, ex, ey, 7, 5.4, "#ffd166");
        ctx.fillStyle = "#3a2a1a";
        ctx.fillRect(ex - 2, ey - 5, 3.4, 10);
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        A.ellipse(ctx, ex - 1, ey - 8, 6, 3.4, "rgba(255,255,255,0.8)");
      }
    } else {
      ctx.fillStyle = "rgba(70,40,30,0.85)";
      ctx.font = "italic 19px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("z z z", hx + 48, hy - 30 + Math.sin(t * 0.003) * 3);
      // a honeycomb chunk glints at the hive mouth until taken
      if (!state.flags.gotHoney) {
        A.ellipse(ctx, hx + 30, hy + 34, 13, 11, "#ffb703");
        A.ellipse(ctx, hx + 26, hy + 30, 5, 5, "#ffd166");
      }
    }
  }

  function paintSeedlingBench(ctx, t, state) {
    // long bench of seedling trays; they perk up once watered
    A.fillRoundRect(ctx, 120, 470, 430, 26, 8, "#96633a");
    ctx.fillStyle = "#7a4a2a";
    ctx.fillRect(142, 496, 14, 58);
    ctx.fillRect(514, 496, 14, 58);
    var watered = state.flags.watered;
    for (var tray = 0; tray < 4; tray++) {
      var tx = 138 + tray * 106;
      A.fillRoundRect(ctx, tx, 438, 94, 36, 7, "#6b4429");
      A.fillRoundRect(ctx, tx + 5, 442, 84, 14, 5, watered ? "#4a3220" : "#9a7a52");
      for (var sprout = 0; sprout < 4; sprout++) {
        var sx = tx + 16 + sprout * 21;
        var droop = watered ? 0 : 9;
        var sway = Math.sin(t * 0.003 + tray + sprout) * 2;
        ctx.strokeStyle = watered ? "#3e9d4f" : "#8aa653";
        ctx.lineWidth = 3.4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(sx, 446);
        ctx.quadraticCurveTo(sx + sway, 428, sx + sway + droop * 0.6, 416 + droop);
        ctx.stroke();
        A.ellipse(ctx, sx + sway - 7, 420 + droop, 9, 5, watered ? "#5dbb6e" : "#a8b86a");
        A.ellipse(ctx, sx + sway + 8, 416 + droop, 9, 5, watered ? "#79d18a" : "#bcc47e");
        if (watered && (tray + sprout) % 3 === 0) {
          A.ellipse(ctx, sx + sway, 408, 5, 5, "#ff7d9c");
        }
      }
    }
    ctx.fillStyle = "#4a3423";
    ctx.font = "italic 17px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(watered ? "seedlings, perked right up" : "seedlings, thirsty as anything",
      335, 522);
    // clay jug waiting on the bench end until Pip takes it
    if (!state.flags.jugTaken) {
      A.ellipse(ctx, 586, 452, 24, 26, "#c65b39");
      A.fillRoundRect(ctx, 574, 418, 24, 16, 5, "#a84a2e");
      ctx.strokeStyle = "#a84a2e";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(612, 448, 14, -1.2, 1.2);
      ctx.stroke();
      A.ellipse(ctx, 578, 444, 6, 10, "rgba(255,220,190,0.7)");
    }
    // tools: trowel, twine ball, seed packets
    ctx.strokeStyle = "#8a8a96";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(160, 462);
    ctx.lineTo(196, 462);
    ctx.stroke();
    A.ellipse(ctx, 206, 462, 12, 7, "#b8b8c4");
    A.ellipse(ctx, 486, 458, 14, 14, "#d9b380");
    ctx.strokeStyle = "#a87f4e";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(486, 458, 10, 0.4, 4.6);
    ctx.stroke();
    var packets = ["#e63950", "#2a9d8f", "#ffd166"];
    for (var pk = 0; pk < 3; pk++) {
      A.fillRoundRect(ctx, 420 + pk * 26, 428, 22, 32, 3, packets[pk]);
      A.ellipse(ctx, 431 + pk * 26, 442, 6, 6, "#ffffff");
    }
  }

  function paintPlantShelves(ctx, t) {
    // tiered shelves of potted herbs along the back wall
    for (var shelf = 0; shelf < 3; shelf++) {
      var sy = 300 + shelf * 74;
      A.fillRoundRect(ctx, 96, sy, 400, 12, 5, "#96633a");
      var rnd = A.seededRandom(1000 + shelf * 37);
      for (var i = 0; i < 6; i++) {
        var px = 130 + i * 64 + rnd() * 10;
        A.fillRoundRect(ctx, px - 17, sy - 30, 34, 30, 5,
          ["#c65b39", "#2a9d8f", "#e8873a", "#7a4a8c"][Math.floor(rnd() * 4)]);
        A.blob(ctx, px, sy - 44, 24 + rnd() * 8,
          ["#4f9a63", "#5da86e", "#3e7d44"][Math.floor(rnd() * 3)], 0.3, 1100 + shelf * 9 + i);
        if (rnd() > 0.45) {
          A.flowerPatch(ctx, 1200 + shelf * 13 + i, px - 20, sy - 52, 40, 4,
            ["#ff7d9c", "#ffd166", "#ffffff", "#c77dff"]);
        }
      }
    }
    // tall tomato vines on a trellis, right of the shelves
    ctx.strokeStyle = "#7a4a2a";
    ctx.lineWidth = 5;
    for (var post = 0; post < 3; post++) {
      ctx.beginPath();
      ctx.moveTo(548 + post * 44, 500);
      ctx.lineTo(548 + post * 44, 268);
      ctx.stroke();
    }
    for (var cross = 0; cross < 4; cross++) {
      ctx.beginPath();
      ctx.moveTo(540, 300 + cross * 58);
      ctx.lineTo(644, 300 + cross * 58);
      ctx.stroke();
    }
    var vineRnd = A.seededRandom(2024);
    for (var leaf = 0; leaf < 34; leaf++) {
      A.ellipse(ctx, 544 + vineRnd() * 104, 282 + vineRnd() * 210,
        13 + vineRnd() * 9, 8 + vineRnd() * 5,
        leaf % 3 ? "#4f9a63" : "#6fbc7c");
    }
    for (var tom = 0; tom < 8; tom++) {
      var tx2 = 556 + vineRnd() * 88, ty2 = 300 + vineRnd() * 180;
      A.ellipse(ctx, tx2, ty2, 10, 10, "#e63950");
      A.ellipse(ctx, tx2 - 3, ty2 - 4, 3.4, 3.4, "#ffb3c1");
    }
    // butterflies drifting through the warm air
    for (var bf = 0; bf < 4; bf++) {
      var bx = 300 + bf * 240 + Math.sin(t * 0.0009 + bf * 2.4) * 70;
      var by = 250 + (bf % 2) * 90 + Math.cos(t * 0.0016 + bf) * 26;
      var flap = Math.abs(Math.sin(t * 0.02 + bf * 2)) * 9 + 3;
      ctx.fillStyle = ["#ff7d9c", "#c77dff", "#ffd166", "#57c4d6"][bf];
      A.ellipse(ctx, bx - flap * 0.7, by, flap, 7, ctx.fillStyle);
      A.ellipse(ctx, bx + flap * 0.7, by, flap, 7, ctx.fillStyle);
      A.ellipse(ctx, bx, by, 2.6, 7, "#4a3423");
    }
  }

  function paintGreenhouseScene(ctx, t, state) {
    paintGlassDome(ctx, t);
    A.shellGround(ctx, 520, t);
    // stone path tiles to the tree
    ctx.fillStyle = "rgba(247,227,188,0.75)";
    for (var i = 0; i < 6; i++) {
      A.ellipse(ctx, 240 + i * 150, 596 + (i % 2) * 22, 58, 15, "rgba(247,227,188,0.7)");
    }
    paintPlantShelves(ctx, t);
    paintSunfruitTree(ctx, t, state);
    paintSeedlingBench(ctx, t, state);
    // stairs back down to the plaza, far left
    ctx.fillStyle = "#b8734a";
    for (var step = 0; step < 5; step++) {
      ctx.fillRect(8, 470 + step * 26, 96 - step * 6, 15);
    }
    A.fillRoundRect(ctx, 6, 404, 132, 36, 9, "#b3402e");
    ctx.fillStyle = "#fff0e6";
    ctx.font = "bold 19px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("↓ PLAZA", 72, 428);
    A.paperLantern(ctx, 664, 330, 17, "#ffd166", t, 1.6);
    A.paperLantern(ctx, 1120, 356, 17, "#ff7d9c", t, 3.8);
    A.buntingString(ctx, 120, 196, 640, 150, 56,
      ["#2a9d8f", "#ffd166", "#ff7d9c", "#ffffff"], t, 1.1);
  }

  K.paintGreenhouseScene = paintGreenhouseScene;
})();
