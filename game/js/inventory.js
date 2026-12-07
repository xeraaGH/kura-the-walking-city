// inventory.js — Pip's pocket: item definitions, painted icons, the strip.
// Click an item to select it, then click a hotspot to use it there.
// Double-click (or right-click) an item to look at it closely.
(function () {
  "use strict";
  var K = (window.Kura = window.Kura || {});
  var A = K.art;

  var ITEMS = {
    clayJug: {
      name: "clay jug",
      look: "Tam's clay jug. Empty, and lighter than it looks. The fountain would fix that."
    },
    jugWater: {
      name: "jug of fountain water",
      look: "Fountain water, cold enough to make the jug sweat. Seedlings first, questions later."
    },
    smokeBundle: {
      name: "lavender smoke bundle",
      look: "Dried lavender tied with twine. Tam swears bees nap through it. Tam swears a lot of things."
    },
    sunfruit: {
      name: "sunfruit",
      look: "Warm as a held hand. It smells like orange peel and late afternoon."
    },
    honeycomb: {
      name: "honeycomb chunk",
      look: "Still soft from the hive. One corner is already missing. Pip has no comment."
    },
    bentSpoon: {
      name: "bent spoon",
      look: "Sinta bent it herself, years ago, fishing a wedding ring out of that same drain. It knows the way."
    },
    festivalBun: {
      name: "festival bun",
      look: "Sunfruit glaze, still steaming. Saving it for when Kura walks feels right."
    },
    brassClapper: {
      name: "brass bell clapper",
      look: "Heavier than it looks, with a wave engraved round its belly. This is Kura's alarm clock."
    },
    ropeCoil: {
      name: "new bell rope",
      look: "Kite-dock rope, waxed against the weather. Strong enough to argue with a bell."
    },
    oilCan: {
      name: "oil can",
      look: "Half full, spout like a heron's beak. One squeeze ends a squeak."
    }
  };

  function paintItemIcon(ctx, id, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    if (id === "clayJug" || id === "jugWater") {
      A.ellipse(ctx, 0, 8, 21, 24, "#c65b39");
      A.fillRoundRect(ctx, -11, -24, 22, 15, 5, "#a84a2e");
      ctx.strokeStyle = "#a84a2e";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(24, 4, 13, -1.2, 1.2);
      ctx.stroke();
      A.ellipse(ctx, -7, 2, 6, 11, "rgba(255,220,190,0.7)");
      if (id === "jugWater") {
        A.ellipse(ctx, 0, -22, 10, 4.6, "#63d2e0");
        ctx.fillStyle = "#63d2e0";
        ctx.beginPath();
        ctx.moveTo(26, -6);
        ctx.quadraticCurveTo(34, 8, 27, 16);
        ctx.quadraticCurveTo(21, 8, 26, -6);
        ctx.fill();
      }
    } else if (id === "smokeBundle") {
      ctx.strokeStyle = "#7a8c4f";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      for (var stem = -2; stem <= 2; stem++) {
        ctx.beginPath();
        ctx.moveTo(stem * 4, 26);
        ctx.quadraticCurveTo(stem * 8, 0, stem * 11, -22);
        ctx.stroke();
        A.ellipse(ctx, stem * 11, -27, 7, 11, "#9a7bc8");
        A.ellipse(ctx, stem * 11 - 2, -31, 3, 5, "#c4a8e8");
      }
      ctx.strokeStyle = "#a87f4e";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-13, 14);
      ctx.lineTo(13, 14);
      ctx.stroke();
    } else if (id === "sunfruit") {
      var glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 38);
      glow.addColorStop(0, "rgba(255,190,80,0.8)");
      glow.addColorStop(1, "rgba(255,170,60,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(-38, -38, 76, 76);
      A.ellipse(ctx, 0, 4, 24, 24, "#ff9e2c");
      A.ellipse(ctx, -8, -5, 8, 8, "#ffd166");
      ctx.strokeStyle = "#7a4a2a";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.quadraticCurveTo(3, -28, 9, -31);
      ctx.stroke();
      A.ellipse(ctx, 16, -27, 12, 6.4, "#3e9d4f");
    } else if (id === "honeycomb") {
      ctx.fillStyle = "#ffb703";
      ctx.beginPath();
      ctx.moveTo(-24, -14);
      ctx.lineTo(14, -24);
      ctx.lineTo(26, 4);
      ctx.lineTo(8, 26);
      ctx.lineTo(-20, 18);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(160,100,10,0.7)";
      ctx.lineWidth = 2.6;
      var cells = [[-12, -6], [4, -12], [14, 4], [-4, 8], [-16, 10]];
      for (var c = 0; c < cells.length; c++) {
        ctx.beginPath();
        for (var side = 0; side < 6; side++) {
          var ang = (side / 6) * Math.PI * 2 + 0.5;
          var px = cells[c][0] + Math.cos(ang) * 8;
          var py = cells[c][1] + Math.sin(ang) * 8;
          if (side === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
      A.ellipse(ctx, 18, 24, 5, 8, "#f2a007");
    } else if (id === "bentSpoon") {
      ctx.save();
      ctx.rotate(-0.6);
      A.ellipse(ctx, 0, -24, 15, 19, "#c9c9d4");
      A.ellipse(ctx, -3, -27, 9, 13, "#e8e8f0");
      ctx.strokeStyle = "#a8a8b8";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.quadraticCurveTo(14, 10, 2, 34);
      ctx.stroke();
      ctx.restore();
    } else if (id === "festivalBun") {
      A.ellipse(ctx, 0, 8, 27, 20, "#e8a558");
      A.ellipse(ctx, 0, -2, 23, 15, "#f2b25c");
      A.ellipse(ctx, 0, -10, 13, 8, "#ff8c42");
      A.ellipse(ctx, -6, -13, 5, 3.4, "#ffd166");
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-8, -22);
      ctx.bezierCurveTo(-14, -32, -2, -36, -6, -46);
      ctx.moveTo(9, -22);
      ctx.bezierCurveTo(3, -32, 15, -36, 11, -46);
      ctx.stroke();
    } else if (id === "brassClapper") {
      ctx.strokeStyle = "#7a4a1a";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(0, -12);
      ctx.stroke();
      A.ellipse(ctx, 0, -38, 9, 9, "#b87a1e");
      var grad = ctx.createRadialGradient(-9, 2, 4, 0, 12, 30);
      grad.addColorStop(0, "#ffe29a");
      grad.addColorStop(0.6, "#f2c14e");
      grad.addColorStop(1, "#b87a1e");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 12, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(122,74,20,0.8)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (var w = -20; w <= 20; w += 5) {
        var wy = 16 + Math.sin(w * 0.3) * 4;
        if (w === -20) ctx.moveTo(w, wy); else ctx.lineTo(w, wy);
      }
      ctx.stroke();
    } else if (id === "ropeCoil") {
      ctx.strokeStyle = "#c9a86a";
      ctx.lineWidth = 9;
      for (var coil = 0; coil < 3; coil++) {
        ctx.beginPath();
        ctx.ellipse(0, 14 - coil * 11, 27 - coil * 5, 13 - coil * 2, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = "#a87f4e";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(22, 2);
      ctx.quadraticCurveTo(38, -14, 30, -32);
      ctx.stroke();
    } else if (id === "oilCan") {
      A.fillRoundRect(ctx, -21, -4, 42, 36, 8, "#2a7d8c");
      A.fillRoundRect(ctx, -21, 10, 42, 12, 4, "#ffd166");
      ctx.fillStyle = "#1d5a66";
      ctx.beginPath();
      ctx.moveTo(6, -4);
      ctx.lineTo(34, -38);
      ctx.lineTo(42, -32);
      ctx.lineTo(19, 0);
      ctx.closePath();
      ctx.fill();
      A.ellipse(ctx, 41, -35, 4.6, 4.6, "#f2c14e");
      ctx.strokeStyle = "#1d5a66";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(-26, 13, 12, 1.2, 4.6);
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 14px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("OIL", 0, 20);
    }
    ctx.restore();
  }

  var STRIP = { x: 0, y: 632, h: 88, slotW: 104, slotH: 72, startX: 196 };

  function slotRect(index) {
    return {
      x: STRIP.startX + index * (STRIP.slotW + 10),
      y: STRIP.y + 8,
      w: STRIP.slotW,
      h: STRIP.slotH
    };
  }

  function inventoryItemAt(state, mx, my) {
    for (var i = 0; i < state.inventory.length; i++) {
      var r = slotRect(i);
      if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h) {
        return state.inventory[i];
      }
    }
    return null;
  }

  function drawInventoryStrip(ctx, state, t) {
    // warm wooden strip along the bottom, always visible
    A.verticalGradient(ctx, 0, STRIP.y, 1280, STRIP.h,
      [[0, "#5d3a24"], [0.14, "#7a4a2a"], [1, "#4a2c18"]]);
    ctx.fillStyle = "#f2c14e";
    ctx.fillRect(0, STRIP.y, 1280, 4);
    ctx.strokeStyle = "rgba(40,20,10,0.5)";
    ctx.lineWidth = 2;
    for (var plank = 0; plank < 12; plank++) {
      ctx.beginPath();
      ctx.moveTo(plank * 116, STRIP.y + 6);
      ctx.lineTo(plank * 116 - 14, 720);
      ctx.stroke();
    }
    // pocket label with a little satchel glyph
    ctx.fillStyle = "#ffe9bd";
    ctx.font = "bold 21px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText("Pip's pocket", 26, STRIP.y + 40);
    ctx.font = "italic 15.5px Georgia, serif";
    ctx.fillStyle = "#e8c9a8";
    ctx.fillText(state.selected
      ? "using: " + ITEMS[state.selected].name
      : "click item, then hotspot", 26, STRIP.y + 64);
    if (!state.inventory.length) {
      ctx.font = "italic 18px Georgia, serif";
      ctx.fillStyle = "rgba(255,233,189,0.75)";
      ctx.fillText("(empty — the plaza is full of useful things)", STRIP.startX + 8, STRIP.y + 50);
    }
    for (var i = 0; i < state.inventory.length; i++) {
      var id = state.inventory[i];
      var r = slotRect(i);
      var chosen = state.selected === id;
      var lift = chosen ? Math.sin(t * 0.008) * 2.4 - 3 : 0;
      A.fillRoundRect(ctx, r.x, r.y + lift, r.w, r.h, 12,
        chosen ? "#fff3d6" : "rgba(255,243,214,0.92)");
      ctx.strokeStyle = chosen ? "#e63950" : "#c9a86a";
      ctx.lineWidth = chosen ? 4.4 : 2.4;
      A.roundRectPath(ctx, r.x, r.y + lift, r.w, r.h, 12);
      ctx.stroke();
      paintItemIcon(ctx, id, r.x + r.w / 2, r.y + 30 + lift, 0.72);
      ctx.fillStyle = "#4a3423";
      var label = ITEMS[id].name;
      ctx.font = label.length > 14 ? "bold 11.5px Georgia, serif" : "bold 13.5px Georgia, serif";
      ctx.textAlign = "center";
      if (label.length > 17) label = label.slice(0, 16) + "…";
      ctx.fillText(label, r.x + r.w / 2, r.y + r.h - 7 + lift);
      if (chosen) {
        ctx.fillStyle = "#e63950";
        ctx.font = "bold 14px Georgia, serif";
        ctx.fillText("▼ use on…", r.x + r.w / 2, r.y - 4 + lift);
      }
    }
    // journal + mute reminders, right end of the strip
    ctx.textAlign = "right";
    ctx.fillStyle = "#ffe9bd";
    ctx.font = "bold 17px Georgia, serif";
    ctx.fillText("J journal · H labels", 1256, STRIP.y + 36);
    ctx.font = "15.5px Georgia, serif";
    ctx.fillStyle = "#e8c9a8";
    ctx.fillText(state.muted ? "M sound: off" : "M sound: on", 1256, STRIP.y + 60);
  }

  K.inventory = {
    ITEMS: ITEMS,
    paintItemIcon: paintItemIcon,
    drawInventoryStrip: drawInventoryStrip,
    inventoryItemAt: inventoryItemAt,
    STRIP: STRIP
  };
})();
