// characters.js — Pip and the three NPCs who remember what you did.
// Big silhouettes, painted flat with warm outlines, readable when shrunk.
(function () {
  "use strict";
  var K = (window.Kura = window.Kura || {});
  var A = K.art;

  function groundShadow(ctx, x, y, w) {
    A.ellipse(ctx, x, y + 4, w, w * 0.22, "rgba(80,40,20,0.32)");
  }

  function drawFace(ctx, x, y, skin, opts) {
    opts = opts || {};
    A.ellipse(ctx, x, y, 27, 30, skin);
    // ears
    A.ellipse(ctx, x - 27, y + 2, 7, 9, skin);
    A.ellipse(ctx, x + 27, y + 2, 7, 9, skin);
    // eyes with a highlight; brows lift when surprised
    var browLift = opts.surprised ? -5 : 0;
    A.ellipse(ctx, x - 11, y - 2, 4.2, 5.4, "#2b1c14");
    A.ellipse(ctx, x + 11, y - 2, 4.2, 5.4, "#2b1c14");
    A.ellipse(ctx, x - 12.5, y - 4, 1.6, 1.6, "#ffffff");
    A.ellipse(ctx, x + 9.5, y - 4, 1.6, 1.6, "#ffffff");
    ctx.strokeStyle = "rgba(60,35,20,0.85)";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 17, y - 13 + browLift);
    ctx.quadraticCurveTo(x - 11, y - 17 + browLift, x - 5, y - 13 + browLift);
    ctx.moveTo(x + 5, y - 13 + browLift);
    ctx.quadraticCurveTo(x + 11, y - 17 + browLift, x + 17, y - 13 + browLift);
    ctx.stroke();
    // nose + mouth variants
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x, y + 3);
    ctx.quadraticCurveTo(x + 3, y + 9, x, y + 11);
    ctx.stroke();
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    if (opts.mouth === "grin") {
      ctx.arc(x, y + 12, 11, 0.15, Math.PI - 0.15);
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x - 8, y + 13, 16, 5);
    } else if (opts.mouth === "o") {
      A.ellipse(ctx, x, y + 17, 6, 7.5, "#7a3b2e");
    } else if (opts.mouth === "flat") {
      ctx.moveTo(x - 8, y + 18);
      ctx.lineTo(x + 8, y + 18);
      ctx.stroke();
    } else {
      ctx.arc(x, y + 11, 10, 0.25, Math.PI - 0.25);
      ctx.stroke();
    }
    A.ellipse(ctx, x - 19, y + 11, 7, 4.6, "rgba(255,130,140,0.55)");
    A.ellipse(ctx, x + 19, y + 11, 7, 4.6, "rgba(255,130,140,0.55)");
  }

  // Pip: magenta rain-gardener coat, yellow scarf, teal bobble hat, satchel.
  function drawPip(ctx, x, groundY, facing, walkPhase, moving, t) {
    var bob = moving ? Math.abs(Math.sin(walkPhase)) * 7 : Math.sin(t * 0.0024) * 2;
    var y = groundY - bob;
    groundShadow(ctx, x, groundY, 46);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(facing || 1, 1);
    var swing = moving ? Math.sin(walkPhase) * 22 : 0;
    // legs + boots
    ctx.strokeStyle = "#2e4a66";
    ctx.lineWidth = 17;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-9, -74);
    ctx.lineTo(-11 + swing, -16);
    ctx.moveTo(11, -74);
    ctx.lineTo(13 - swing, -16);
    ctx.stroke();
    ctx.fillStyle = "#7a3b2e";
    A.fillRoundRect(ctx, -24 + swing, -20, 32, 15, 6, "#7a3b2e");
    A.fillRoundRect(ctx, 0 - swing, -20, 32, 15, 6, "#8a4534");
    // magenta coat, flared hem
    ctx.fillStyle = "#c2185b";
    ctx.beginPath();
    ctx.moveTo(-27, -168);
    ctx.quadraticCurveTo(0, -182, 27, -168);
    ctx.lineTo(38, -66);
    ctx.quadraticCurveTo(0, -52, -38, -66);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#a3134e";
    ctx.beginPath();
    ctx.moveTo(4, -176);
    ctx.lineTo(27, -168);
    ctx.lineTo(38, -66);
    ctx.quadraticCurveTo(18, -58, 4, -60);
    ctx.closePath();
    ctx.fill();
    // coat buttons + pocket
    A.ellipse(ctx, 0, -146, 4.6, 4.6, "#ffd166");
    A.ellipse(ctx, 0, -124, 4.6, 4.6, "#ffd166");
    A.ellipse(ctx, 0, -102, 4.6, 4.6, "#ffd166");
    A.fillRoundRect(ctx, -32, -98, 22, 20, 5, "#a3134e");
    // arms swinging against the legs
    ctx.strokeStyle = "#c2185b";
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(-24, -158);
    ctx.quadraticCurveTo(-42, -118, -36 - swing * 0.7, -84);
    ctx.moveTo(24, -158);
    ctx.quadraticCurveTo(42, -118, 36 + swing * 0.7, -84);
    ctx.stroke();
    A.ellipse(ctx, -36 - swing * 0.7, -80, 9, 9, "#8a5a3b");
    A.ellipse(ctx, 36 + swing * 0.7, -80, 9, 9, "#8a5a3b");
    // satchel with a sprout poking out
    ctx.strokeStyle = "#7a4a2a";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-22, -166);
    ctx.lineTo(30, -96);
    ctx.stroke();
    A.fillRoundRect(ctx, 16, -104, 40, 36, 8, "#96633a");
    A.fillRoundRect(ctx, 16, -104, 40, 15, 7, "#7a4a2a");
    A.ellipse(ctx, 36, -92, 5, 5, "#ffd166");
    ctx.strokeStyle = "#3e9d4f";
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(26, -104);
    ctx.quadraticCurveTo(22, -118, 15, -122);
    ctx.moveTo(26, -104);
    ctx.quadraticCurveTo(30, -120, 38, -124);
    ctx.stroke();
    A.ellipse(ctx, 14, -123, 8, 5, "#5dbb6e");
    A.ellipse(ctx, 39, -125, 8, 5, "#79d18a");
    // yellow scarf, tail fluttering behind
    var flutter = Math.sin(t * 0.007) * 6 - (moving ? 12 : 0);
    ctx.fillStyle = "#ffd166";
    ctx.beginPath();
    ctx.moveTo(-16, -172);
    ctx.quadraticCurveTo(-52 + flutter, -158, -58 + flutter, -118);
    ctx.quadraticCurveTo(-38, -126, -24, -140);
    ctx.closePath();
    ctx.fill();
    A.ellipse(ctx, 0, -172, 25, 13, "#f2b705");
    ctx.strokeStyle = "rgba(180,120,10,0.6)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-22, -176);
    ctx.quadraticCurveTo(0, -164, 22, -176);
    ctx.stroke();
    // head: black bob hair under a teal bobble hat
    drawFace(ctx, 0, -206, "#8a5a3b", { mouth: moving ? "o" : "smile" });
    ctx.fillStyle = "#241a20";
    ctx.beginPath();
    ctx.arc(0, -214, 31, Math.PI * 0.95, Math.PI * 2.05);
    ctx.quadraticCurveTo(32, -182, 24, -176);
    ctx.lineTo(20, -206);
    ctx.quadraticCurveTo(0, -222, -20, -206);
    ctx.lineTo(-24, -176);
    ctx.quadraticCurveTo(-32, -182, -31, -214);
    ctx.closePath();
    ctx.fill();
    A.ellipse(ctx, 0, -234, 30, 17, "#1d8a99");
    A.fillRoundRect(ctx, -31, -240, 62, 13, 6, "#146b78");
    A.ellipse(ctx, 0, -254, 11, 11, "#ffd166");
    ctx.restore();
  }

  // Sinta the baker: coral headscarf, cream apron, always kneading.
  function drawSinta(ctx, x, groundY, t, mood) {
    var bob = Math.sin(t * 0.0028) * 2.4;
    groundShadow(ctx, x, groundY, 50);
    ctx.save();
    ctx.translate(x, groundY - bob);
    // skirt + shoes
    ctx.fillStyle = "#7a4a8c";
    ctx.beginPath();
    ctx.moveTo(-24, -118);
    ctx.lineTo(24, -118);
    ctx.lineTo(44, -8);
    ctx.quadraticCurveTo(0, 4, -44, -8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    for (var dot = 0; dot < 8; dot++) {
      A.ellipse(ctx, -28 + (dot % 4) * 18, -88 + Math.floor(dot / 4) * 38, 4, 4,
        "rgba(255,255,255,0.4)");
    }
    A.fillRoundRect(ctx, -34, -14, 28, 12, 5, "#4a2c3a");
    A.fillRoundRect(ctx, 8, -14, 28, 12, 5, "#4a2c3a");
    // blouse + apron with a bun embroidered on the pocket
    A.fillRoundRect(ctx, -30, -176, 60, 66, 16, "#ff8c66");
    ctx.fillStyle = "#fff6e8";
    ctx.beginPath();
    ctx.moveTo(-22, -168);
    ctx.lineTo(22, -168);
    ctx.lineTo(30, -84);
    ctx.quadraticCurveTo(0, -74, -30, -84);
    ctx.closePath();
    ctx.fill();
    A.fillRoundRect(ctx, -16, -112, 32, 26, 6, "#ffe9d2");
    A.ellipse(ctx, 0, -99, 10, 8, "#e8a558");
    A.ellipse(ctx, 0, -104, 5, 3.4, "#ff8c42");
    ctx.strokeStyle = "#e8c9a8";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-22, -168);
    ctx.lineTo(-14, -196);
    ctx.moveTo(22, -168);
    ctx.lineTo(14, -196);
    ctx.stroke();
    // arms kneading an invisible dough ball, faster when rushed-at
    var speed = mood === "rushed" ? 0.016 : 0.009;
    var knead = Math.sin(t * speed) * 9;
    ctx.strokeStyle = "#ff8c66";
    ctx.lineWidth = 15;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-27, -162);
    ctx.quadraticCurveTo(-46, -126, -20, -104 + knead);
    ctx.moveTo(27, -162);
    ctx.quadraticCurveTo(46, -126, 20, -104 - knead);
    ctx.stroke();
    A.ellipse(ctx, -18, -100 + knead, 9.5, 9.5, "#a06a42");
    A.ellipse(ctx, 18, -100 - knead, 9.5, 9.5, "#a06a42");
    A.ellipse(ctx, 0, -94, 22, 13, "#f7e3bc");
    // head + coral headscarf with a knot
    drawFace(ctx, 0, -212, "#a06a42",
      { mouth: mood === "rushed" ? "flat" : "grin" });
    ctx.fillStyle = "#e63950";
    ctx.beginPath();
    ctx.arc(0, -222, 32, Math.PI * 0.92, Math.PI * 2.08);
    ctx.quadraticCurveTo(30, -196, 18, -192);
    ctx.quadraticCurveTo(0, -208, -18, -192);
    ctx.quadraticCurveTo(-30, -196, -32, -222);
    ctx.closePath();
    ctx.fill();
    A.ellipse(ctx, 26, -238, 12, 10, "#c2183f");
    ctx.fillStyle = "#ffd166";
    for (var spot = 0; spot < 5; spot++) {
      A.ellipse(ctx, -20 + spot * 10, -240 + (spot % 2) * 7, 3.2, 3.2, "#ffd166");
    }
    // flour dust on one cheek
    A.ellipse(ctx, -15, -200, 6, 4, "rgba(255,255,255,0.75)");
    ctx.restore();
  }

  // Old Tam the gardener: straw hat, green overalls, watering can in hand.
  function drawTam(ctx, x, groundY, t, watered) {
    var bob = Math.sin(t * 0.0021 + 2) * 2;
    groundShadow(ctx, x, groundY, 48);
    ctx.save();
    ctx.translate(x, groundY - bob);
    // overalls legs + boots
    ctx.strokeStyle = "#2a6b4f";
    ctx.lineWidth = 19;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-12, -86);
    ctx.lineTo(-14, -16);
    ctx.moveTo(13, -86);
    ctx.lineTo(16, -16);
    ctx.stroke();
    A.fillRoundRect(ctx, -30, -20, 34, 15, 6, "#5d3a24");
    A.fillRoundRect(ctx, 2, -20, 34, 15, 6, "#6b4429");
    // shirt + overall bib with seed packets in the pocket
    A.fillRoundRect(ctx, -31, -178, 62, 62, 16, "#f2e3c2");
    A.fillRoundRect(ctx, -24, -168, 48, 88, 10, "#2a6b4f");
    ctx.fillStyle = "#2a6b4f";
    ctx.fillRect(-26, -196, 11, 34);
    ctx.fillRect(15, -196, 11, 34);
    A.ellipse(ctx, -20, -164, 4.6, 4.6, "#ffd166");
    A.ellipse(ctx, 20, -164, 4.6, 4.6, "#ffd166");
    A.fillRoundRect(ctx, -15, -128, 30, 24, 5, "#1f543d");
    A.fillRoundRect(ctx, -11, -142, 9, 16, 2, "#e63950");
    A.fillRoundRect(ctx, 2, -144, 9, 18, 2, "#ffd166");
    // left arm resting on hip, right arm holding the watering can
    ctx.strokeStyle = "#f2e3c2";
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(-28, -166);
    ctx.quadraticCurveTo(-52, -132, -30, -108);
    ctx.stroke();
    A.ellipse(ctx, -28, -104, 9, 9, "#c98a5e");
    var pour = watered ? Math.sin(t * 0.003) * 0.08 : 0;
    ctx.save();
    ctx.translate(30, -160);
    ctx.rotate(0.5 + pour);
    ctx.strokeStyle = "#f2e3c2";
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(26, 44);
    ctx.stroke();
    A.ellipse(ctx, 28, 48, 9, 9, "#c98a5e");
    // watering can
    ctx.translate(34, 58);
    ctx.rotate(-0.5 - pour * 2);
    A.fillRoundRect(ctx, -22, -16, 44, 38, 9, "#2a9d8f");
    ctx.fillStyle = "#1d7a6e";
    ctx.beginPath();
    ctx.moveTo(18, -8);
    ctx.lineTo(52, -30);
    ctx.lineTo(58, -20);
    ctx.lineTo(24, 4);
    ctx.closePath();
    ctx.fill();
    A.ellipse(ctx, 57, -25, 7, 9, "#14665a");
    ctx.strokeStyle = "#1d7a6e";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(-26, 2, 13, 1.1, 4.9);
    ctx.stroke();
    if (watered) {
      ctx.strokeStyle = "rgba(140,220,255,0.85)";
      ctx.lineWidth = 3;
      for (var drop = 0; drop < 4; drop++) {
        var dx = 58 + drop * 7;
        var dy = -14 + ((t * 0.09 + drop * 17) % 44);
        ctx.beginPath();
        ctx.moveTo(dx, dy);
        ctx.lineTo(dx + 3, dy + 11);
        ctx.stroke();
      }
    }
    ctx.restore();
    // head: grey beard, kind eyes, wide straw hat with a sunflower
    drawFace(ctx, 0, -216, "#c98a5e", { mouth: "smile" });
    ctx.fillStyle = "#e8e2d4";
    ctx.beginPath();
    ctx.moveTo(-24, -204);
    ctx.quadraticCurveTo(-20, -158, 0, -150);
    ctx.quadraticCurveTo(20, -158, 24, -204);
    ctx.quadraticCurveTo(10, -190, 0, -192);
    ctx.quadraticCurveTo(-10, -190, -24, -204);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(160,150,130,0.7)";
    ctx.lineWidth = 2.4;
    for (var strand = -2; strand <= 2; strand++) {
      ctx.beginPath();
      ctx.moveTo(strand * 8, -192);
      ctx.quadraticCurveTo(strand * 9, -170, strand * 6, -156);
      ctx.stroke();
    }
    A.ellipse(ctx, 0, -240, 52, 13, "#e8c96a");
    A.ellipse(ctx, 0, -248, 30, 17, "#f2d67c");
    ctx.strokeStyle = "rgba(170,130,40,0.55)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, -240, 44, 10, 0, 0, Math.PI * 2);
    ctx.stroke();
    // sunflower tucked in the hat band
    for (var petal = 0; petal < 8; petal++) {
      var pa = (petal / 8) * Math.PI * 2;
      A.ellipse(ctx, 34 + Math.cos(pa) * 10, -252 + Math.sin(pa) * 10, 7, 4.6, "#ffb703");
    }
    A.ellipse(ctx, 34, -252, 7, 7, "#7a4a1a");
    ctx.restore();
  }

  // Captain Ruma the driver: navy coat, brass buttons, chart in hand.
  function drawRuma(ctx, x, groundY, t, ending) {
    var bob = Math.sin(t * 0.0026 + 4) * 2.2;
    groundShadow(ctx, x, groundY, 50);
    ctx.save();
    ctx.translate(x, groundY - bob);
    // trousers + tall boots
    ctx.strokeStyle = "#33415c";
    ctx.lineWidth = 18;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-11, -88);
    ctx.lineTo(-13, -30);
    ctx.moveTo(12, -88);
    ctx.lineTo(15, -30);
    ctx.stroke();
    A.fillRoundRect(ctx, -28, -38, 30, 34, 7, "#4a2c1a");
    A.fillRoundRect(ctx, 1, -38, 30, 34, 7, "#5d3a24");
    // long navy coat with brass buttons and a rope belt
    ctx.fillStyle = "#22355e";
    ctx.beginPath();
    ctx.moveTo(-30, -182);
    ctx.quadraticCurveTo(0, -196, 30, -182);
    ctx.lineTo(40, -62);
    ctx.quadraticCurveTo(0, -48, -40, -62);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#2c4474";
    ctx.beginPath();
    ctx.moveTo(-30, -182);
    ctx.quadraticCurveTo(-12, -190, -4, -188);
    ctx.lineTo(-8, -56);
    ctx.quadraticCurveTo(-26, -56, -40, -62);
    ctx.closePath();
    ctx.fill();
    for (var btn = 0; btn < 4; btn++) {
      A.ellipse(ctx, -9, -164 + btn * 24, 4.4, 4.4, "#f2c14e");
      A.ellipse(ctx, 9, -164 + btn * 24, 4.4, 4.4, "#f2c14e");
    }
    ctx.strokeStyle = "#c9a86a";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-34, -104);
    ctx.quadraticCurveTo(0, -94, 34, -104);
    ctx.stroke();
    A.ellipse(ctx, 30, -96, 8, 12, "#a87f4e");
    // coral neckerchief
    ctx.fillStyle = "#ff7d5c";
    ctx.beginPath();
    ctx.moveTo(-17, -186);
    ctx.lineTo(17, -186);
    ctx.lineTo(0, -152);
    ctx.closePath();
    ctx.fill();
    A.ellipse(ctx, 0, -184, 8, 8, "#e85d3d");
    // left arm pointing at the valley (or waving once Kura walks)
    ctx.strokeStyle = "#22355e";
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(-27, -170);
    if (ending) {
      var wave = Math.sin(t * 0.01) * 14;
      ctx.quadraticCurveTo(-56, -206, -62 + wave, -240);
      ctx.stroke();
      A.ellipse(ctx, -62 + wave, -244, 9.5, 9.5, "#6e4526");
    } else {
      ctx.quadraticCurveTo(-58, -150, -78, -128);
      ctx.stroke();
      A.ellipse(ctx, -80, -126, 9.5, 9.5, "#6e4526");
      ctx.strokeStyle = "#6e4526";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-86, -130);
      ctx.lineTo(-102, -138);
      ctx.stroke();
    }
    // right arm holding the rolled chart
    ctx.strokeStyle = "#22355e";
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(27, -170);
    ctx.quadraticCurveTo(48, -134, 40, -100);
    ctx.stroke();
    A.ellipse(ctx, 40, -96, 9.5, 9.5, "#6e4526");
    ctx.save();
    ctx.translate(46, -92);
    ctx.rotate(0.7);
    A.fillRoundRect(ctx, -11, -44, 22, 88, 9, "#f7e3bc");
    A.ellipse(ctx, 0, -44, 11, 6, "#e8d2a8");
    ctx.strokeStyle = "#c9a86a";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-11, -8);
    ctx.lineTo(11, -8);
    ctx.stroke();
    ctx.restore();
    // head: deep skin, silver-streaked braids, captain's cap
    drawFace(ctx, 0, -218, "#6e4526",
      { mouth: ending ? "grin" : "smile" });
    ctx.strokeStyle = "#241a20";
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(-27, -232);
    ctx.quadraticCurveTo(-40, -186, -34, -150);
    ctx.moveTo(27, -232);
    ctx.quadraticCurveTo(40, -186, 34, -150);
    ctx.stroke();
    ctx.strokeStyle = "#cfd4dc";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-31, -220);
    ctx.quadraticCurveTo(-41, -186, -36, -158);
    ctx.stroke();
    A.ellipse(ctx, -34, -146, 7, 7, "#f2c14e");
    A.ellipse(ctx, 34, -146, 7, 7, "#f2c14e");
    ctx.fillStyle = "#22355e";
    ctx.beginPath();
    ctx.arc(0, -238, 31, Math.PI, 0);
    ctx.quadraticCurveTo(0, -226, -31, -238);
    ctx.closePath();
    ctx.fill();
    A.fillRoundRect(ctx, -34, -242, 68, 11, 5, "#16233f");
    A.ellipse(ctx, 0, -252, 9, 9, "#f2c14e");
    ctx.fillStyle = "#16233f";
    ctx.font = "bold 11px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("K", 0, -248);
    // gold hoop earring
    ctx.strokeStyle = "#f2c14e";
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(28, -206, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  K.characters = {
    drawPip: drawPip,
    drawSinta: drawSinta,
    drawTam: drawTam,
    drawRuma: drawRuma
  };
})();
