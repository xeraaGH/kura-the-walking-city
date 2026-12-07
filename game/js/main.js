// main.js — game state, render loop, input, dialogue UI, journal, save.
// Kura, the Walking City: a complete point and click tale in four scenes.
(function () {
  "use strict";
  var K = window.Kura;
  var A = K.art;
  var canvas = document.getElementById("game-canvas");
  var ctx = canvas.getContext("2d");
  var W = 1280, H = 720;

  var SCENE_NAMES = {
    plaza: "Festival Plaza",
    greenhouse: "Rooftop Greenhouse",
    harness: "Harness Deck",
    rim: "Kite Dock"
  };
  var GROUND_Y = { plaza: 594, greenhouse: 594, harness: 598, rim: 602 };
  var NPC_SPOTS = {
    plaza: [{ who: "sinta", x: 884, ground: 566 }],
    greenhouse: [{ who: "tam", x: 648, ground: 584 }],
    harness: [{ who: "ruma", x: 852, ground: 588 }],
    rim: []
  };

  function freshState() {
    return {
      scene: "plaza",
      flags: { wrongRings: 0 },
      inventory: [],
      selected: null,
      journal: ["Festival day. Kura has stopped, and the Blooming Valley is waiting."],
      dialogue: null,
      journalOpen: false,
      showLabels: true,
      muted: false,
      playerX: 420,
      targetX: null,
      pending: null,
      facing: 1,
      walkPhase: 0,
      moving: false,
      hover: null,
      focusIndex: -1,
      mouse: { x: 640, y: 360 },
      toast: null,
      startedAt: Date.now()
    };
  }

  var state = freshState();
  var shotMode = null;

  function saveGame() {
    if (shotMode) return;
    try {
      localStorage.setItem("kura-walking-city-v1", JSON.stringify({
        scene: state.scene,
        flags: state.flags,
        inventory: state.inventory,
        journal: state.journal,
        playerX: state.playerX,
        muted: state.muted
      }));
    } catch (err) { /* private mode: the city walks on without a save */ }
  }

  function loadGame() {
    try {
      var raw = localStorage.getItem("kura-walking-city-v1");
      if (!raw) return false;
      var data = JSON.parse(raw);
      if (!data || !SCENE_NAMES[data.scene]) return false;
      state.scene = data.scene;
      state.flags = data.flags || { wrongRings: 0 };
      state.inventory = data.inventory || [];
      state.journal = data.journal || state.journal;
      state.playerX = data.playerX || 420;
      state.muted = !!data.muted;
      return true;
    } catch (err) {
      return false;
    }
  }

  var api = {
    say: function (speaker, text, choices) {
      state.dialogue = { speaker: speaker, text: text, choices: choices || null };
    },
    give: function (id) {
      if (state.inventory.indexOf(id) < 0) state.inventory.push(id);
      state.toast = { text: "Got: " + K.inventory.ITEMS[id].name, until: performance.now() + 2600 };
      saveGame();
    },
    take: function (id) {
      var i = state.inventory.indexOf(id);
      if (i >= 0) state.inventory.splice(i, 1);
      if (state.selected === id) state.selected = null;
      saveGame();
    },
    has: function (id) { return state.inventory.indexOf(id) >= 0; },
    journal: function (line) {
      if (state.journal.indexOf(line) < 0) state.journal.push(line);
      saveGame();
    },
    sound: function (name) { K.audio.playSound(name); },
    gotoScene: function (scene, entryX) {
      state.scene = scene;
      state.playerX = entryX || 300;
      state.targetX = null;
      state.pending = null;
      state.focusIndex = -1;
      api.sound("step");
      saveGame();
    },
    refuse: function (itemId, targetName) {
      var name = K.inventory.ITEMS[itemId] ? K.inventory.ITEMS[itemId].name : itemId;
      api.say("Pip",
        "The " + name + " and " + targetName + "? No. Even on festival day, some combinations are just littering.");
      state.selected = null;
    },
    winGame: function () {
      state.flags.ending = true;
      state.flags.bellRinging = true;
      api.sound("bellSong");
      setTimeout(function () { api.sound("festival"); }, 2400);
      setTimeout(function () { state.flags.bellRinging = false; }, 5200);
      api.journal("LONG, LONG, short. Kura walks. Festival saved.");
      api.say("Captain Ruma", K.dialogue.endingLines(state));
      saveGame();
    }
  };

  function wrapText(text, maxWidth, font) {
    ctx.font = font;
    var words = text.split(" ");
    var lines = [];
    var line = "";
    for (var i = 0; i < words.length; i++) {
      var trial = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(trial).width > maxWidth && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = trial;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function drawObjectiveRibbon(t) {
    ctx.fillStyle = "rgba(18,52,64,0.92)";
    ctx.fillRect(0, 0, W, 56);
    ctx.fillStyle = "#f2c14e";
    ctx.fillRect(0, 56, W, 4);
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffd166";
    ctx.font = "bold 23px Georgia, serif";
    ctx.fillText("KURA, THE WALKING CITY", 22, 37);
    ctx.fillStyle = "#eafffa";
    ctx.font = "19px Georgia, serif";
    var objective = K.puzzles.currentObjective(state);
    var lines = wrapText("▸ " + objective, 700, "19px Georgia, serif");
    ctx.fillText(lines[0], 356, 37);
    ctx.textAlign = "right";
    ctx.fillStyle = "#a8e0d8";
    ctx.font = "bold 19px Georgia, serif";
    ctx.fillText(SCENE_NAMES[state.scene], 1258, 37);
    if (state.flags.ending) {
      var pulse = 0.75 + Math.sin(t * 0.006) * 0.25;
      ctx.fillStyle = "rgba(230,57,80," + pulse.toFixed(2) + ")";
      A.fillRoundRect(ctx, 470, 70, 340, 42, 12, ctx.fillStyle);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 24px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("★ KURA WALKS AGAIN ★", 640, 99);
    }
  }

  function drawHotspotMarkers(t) {
    var spots = K.puzzles.hotspotsForScene(state);
    for (var i = 0; i < spots.length; i++) {
      var h = spots[i];
      var isHover = state.hover === h || state.focusIndex === i;
      var pulse = 1 + Math.sin(t * 0.005 + i * 1.3) * 0.08;
      var r = (isHover ? 30 : 22) * pulse;
      ctx.strokeStyle = isHover ? "#e63950" : "rgba(255,209,102,0.95)";
      ctx.lineWidth = isHover ? 5 : 3.6;
      ctx.beginPath();
      ctx.arc(h.x, h.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = isHover ? "#e63950" : "#ffd166";
      ctx.beginPath();
      ctx.arc(h.x, h.y, isHover ? 7 : 5.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(h.x, h.y, r + 6, -0.6, 0.9);
      ctx.stroke();
      if (state.showLabels || isHover) {
        var label = h.verb + " " + h.label;
        ctx.font = "bold 16.5px Georgia, serif";
        var w = ctx.measureText(label).width + 22;
        var lx = Math.max(8, Math.min(W - w - 8, h.x - w / 2));
        var ly = h.labelY !== undefined
          ? h.labelY
          : Math.max(66, h.y - r - 40);
        A.fillRoundRect(ctx, lx, ly, w, 27, 13,
          isHover ? "rgba(230,57,80,0.96)" : "rgba(18,52,64,0.88)");
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.fillText(label, lx + w / 2, ly + 19);
      }
    }
  }

  function drawDialogueBox(t) {
    if (!state.dialogue) return;
    var d = state.dialogue;
    var x = 24, w = 800;
    var choiceCount = d.choices ? d.choices.length : 0;
    var bodyLines = wrapText(d.text, w - 52, "21px Georgia, serif");
    var shownLines = Math.min(bodyLines.length, choiceCount ? 3 : 5);
    var h = 66 + shownLines * 27 + (choiceCount ? choiceCount * 34 + 14 : 22);
    var y = 624 - h;
    ctx.fillStyle = "rgba(40,24,16,0.45)";
    A.fillRoundRect(ctx, x + 6, y + 8, w, h, 18, "rgba(40,24,16,0.45)");
    A.fillRoundRect(ctx, x, y, w, h, 18, "rgba(255,248,232,0.97)");
    ctx.strokeStyle = "#b3402e";
    ctx.lineWidth = 3.4;
    A.roundRectPath(ctx, x, y, w, h, 18);
    ctx.stroke();
    // speaker name plate
    ctx.font = "bold 20px Georgia, serif";
    var nameW = ctx.measureText(d.speaker).width + 34;
    A.fillRoundRect(ctx, x + 18, y - 17, nameW, 36, 12, "#b3402e");
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(d.speaker, x + 18 + nameW / 2, y + 8);
    // body text
    ctx.textAlign = "left";
    ctx.fillStyle = "#3a281a";
    ctx.font = "21px Georgia, serif";
    var lines = bodyLines;
    var maxLines = shownLines;
    for (var i = 0; i < Math.min(lines.length, maxLines); i++) {
      ctx.fillText(lines[i], x + 26, y + 48 + i * 27);
    }
    if (d.choices) {
      var cy = y + 48 + Math.min(lines.length, maxLines) * 27 + 8;
      for (var c = 0; c < d.choices.length; c++) {
        var rowY = cy + c * 34;
        var hoverChoice = state.mouse.x > x + 18 && state.mouse.x < x + w - 18 &&
          state.mouse.y > rowY - 22 && state.mouse.y < rowY + 8;
        A.fillRoundRect(ctx, x + 18, rowY - 23, w - 36, 31, 9,
          hoverChoice ? "#ffe3ae" : "rgba(242,193,78,0.28)");
        ctx.fillStyle = "#7a2c1e";
        ctx.font = "bold 19px Georgia, serif";
        ctx.fillText((c + 1) + ".  " + d.choices[c].label, x + 34, rowY);
      }
      d.choiceRows = { x: x + 18, w: w - 36, top: cy - 23, rowH: 34 };
    } else {
      ctx.fillStyle = "rgba(122,74,42,0.85)";
      ctx.font = "italic 16px Georgia, serif";
      ctx.textAlign = "right";
      var blink = Math.sin(t * 0.006) > -0.2;
      if (blink) ctx.fillText("click / Space ▸", x + w - 24, y + h - 16);
      d.choiceRows = null;
    }
  }

  function drawJournal() {
    if (!state.journalOpen) return;
    ctx.fillStyle = "rgba(14,36,44,0.62)";
    ctx.fillRect(0, 0, W, H);
    var x = 300, y = 92, w = 680, h = 520;
    A.fillRoundRect(ctx, x + 8, y + 10, w, h, 16, "rgba(40,24,16,0.5)");
    A.fillRoundRect(ctx, x, y, w, h, 16, "#fdf3d8");
    ctx.strokeStyle = "#b3402e";
    ctx.lineWidth = 3.4;
    A.roundRectPath(ctx, x, y, w, h, 16);
    ctx.stroke();
    ctx.fillStyle = "#b3402e";
    ctx.font = "bold 29px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText("Pip's journal", x + 34, y + 52);
    ctx.fillStyle = "#7a4a2a";
    ctx.font = "italic 17px Georgia, serif";
    ctx.fillText("clues, promises, and one song (J to close)", x + 34, y + 80);
    ctx.strokeStyle = "rgba(180,140,90,0.6)";
    ctx.lineWidth = 2;
    var ly = y + 116;
    ctx.font = "18.5px Georgia, serif";
    var entries = state.journal.slice(-11);
    for (var i = 0; i < entries.length; i++) {
      var lines = wrapText("• " + entries[i], w - 76, "18.5px Georgia, serif");
      for (var j = 0; j < lines.length && ly < y + h - 108; j++) {
        ctx.fillStyle = "#3a281a";
        ctx.fillText(lines[j], x + 38, ly);
        ly += 25;
      }
      ly += 7;
      ctx.beginPath();
      ctx.moveTo(x + 34, ly - 12);
      ctx.lineTo(x + w - 34, ly - 12);
      ctx.stroke();
    }
    A.fillRoundRect(ctx, x + 26, y + h - 92, w - 52, 66, 12, "rgba(42,157,143,0.2)");
    ctx.fillStyle = "#14665a";
    ctx.font = "bold 18px Georgia, serif";
    var hintLines = wrapText("Hint: " + K.puzzles.currentHint(state), w - 92, "bold 18px Georgia, serif");
    for (var k = 0; k < Math.min(2, hintLines.length); k++) {
      ctx.fillText(hintLines[k], x + 46, y + h - 58 + k * 24);
    }
  }

  function drawToast(t) {
    if (!state.toast || t > state.toast.until) return;
    ctx.font = "bold 21px Georgia, serif";
    var w = ctx.measureText(state.toast.text).width + 44;
    var x = (W - w) / 2;
    A.fillRoundRect(ctx, x, 122, w, 42, 14, "rgba(18,52,64,0.94)");
    ctx.strokeStyle = "#ffd166";
    ctx.lineWidth = 2.6;
    A.roundRectPath(ctx, x, 122, w, 42, 14);
    ctx.stroke();
    ctx.fillStyle = "#ffe9bd";
    ctx.textAlign = "center";
    ctx.fillText(state.toast.text, W / 2, 150);
  }

  function drawVerbCursor() {
    if (!state.hover || state.dialogue) return;
    var label = (state.selected
      ? "Use " + K.inventory.ITEMS[state.selected].name + " on "
      : state.hover.verb + " ") + state.hover.label;
    ctx.font = "bold 17px Georgia, serif";
    var w = ctx.measureText(label).width + 26;
    var x = Math.min(W - w - 10, state.mouse.x + 18);
    var y = Math.max(66, state.mouse.y - 44);
    A.fillRoundRect(ctx, x, y, w, 30, 10, "rgba(255,248,232,0.97)");
    ctx.strokeStyle = "#b3402e";
    ctx.lineWidth = 2.4;
    A.roundRectPath(ctx, x, y, w, 30, 10);
    ctx.stroke();
    ctx.fillStyle = "#7a2c1e";
    ctx.textAlign = "center";
    ctx.fillText(label, x + w / 2, y + 21);
  }

  function paintScene(t) {
    if (state.scene === "plaza") K.paintPlazaScene(ctx, t, state);
    else if (state.scene === "greenhouse") K.paintGreenhouseScene(ctx, t, state);
    else if (state.scene === "harness") K.paintHarnessScene(ctx, t, state);
    else K.paintRimScene(ctx, t, state);
  }

  function drawCharacters(t) {
    var npcs = NPC_SPOTS[state.scene];
    var drawnPip = false;
    for (var i = 0; i < npcs.length; i++) {
      if (!drawnPip && state.playerX < npcs[i].x) {
        K.characters.drawPip(ctx, state.playerX, GROUND_Y[state.scene],
          state.facing, state.walkPhase, state.moving, t);
        drawnPip = true;
      }
      if (npcs[i].who === "sinta") {
        K.characters.drawSinta(ctx, npcs[i].x, npcs[i].ground, t, state.flags.sintaMood);
      } else if (npcs[i].who === "tam") {
        K.characters.drawTam(ctx, npcs[i].x, npcs[i].ground, t, state.flags.watered);
      } else if (npcs[i].who === "ruma") {
        K.characters.drawRuma(ctx, npcs[i].x, npcs[i].ground, t, state.flags.ending);
      }
    }
    if (!drawnPip) {
      K.characters.drawPip(ctx, state.playerX, GROUND_Y[state.scene],
        state.facing, state.walkPhase, state.moving, t);
    }
  }

  var lastTime = performance.now();
  var stepTimer = 0;
  function frame(now) {
    var dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    // walking toward a target, then using the pending hotspot
    state.moving = false;
    if (state.targetX !== null && !state.dialogue) {
      var dx = state.targetX - state.playerX;
      if (Math.abs(dx) < 8) {
        state.playerX = state.targetX;
        state.targetX = null;
        if (state.pending) {
          var pending = state.pending;
          state.pending = null;
          pending.hotspot.action(state, api, pending.itemId);
          saveGame();
        }
      } else {
        var speed = 360;
        state.facing = dx > 0 ? 1 : -1;
        state.playerX += Math.sign(dx) * Math.min(Math.abs(dx), speed * dt);
        state.walkPhase += dt * 11;
        state.moving = true;
        stepTimer += dt;
        if (stepTimer > 0.34) {
          stepTimer = 0;
          if (!shotMode) K.audio.playSound("step");
        }
      }
    }
    paintScene(now);
    drawCharacters(now);
    drawHotspotMarkers(now);
    drawObjectiveRibbon(now);
    K.inventory.drawInventoryStrip(ctx, state, now);
    drawDialogueBox(now);
    drawJournal();
    drawToast(now);
    drawVerbCursor();
    requestAnimationFrame(frame);
  }

  function canvasPos(event) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (W / rect.width),
      y: (event.clientY - rect.top) * (H / rect.height)
    };
  }

  function hotspotAt(mx, my) {
    var spots = K.puzzles.hotspotsForScene(state);
    var best = null;
    var bestDist = 1e9;
    for (var i = 0; i < spots.length; i++) {
      var d = Math.hypot(mx - spots[i].x, my - spots[i].y);
      if (d < spots[i].r + 18 && d < bestDist) {
        best = spots[i];
        bestDist = d;
      }
    }
    return best;
  }

  function useHotspot(hotspot) {
    var itemId = state.selected;
    state.selected = null;
    state.dialogue = null;
    if (Math.abs(state.playerX - hotspot.walkX) < 26) {
      hotspot.action(state, api, itemId);
      saveGame();
    } else {
      state.targetX = hotspot.walkX;
      state.pending = { hotspot: hotspot, itemId: itemId };
    }
  }

  canvas.addEventListener("mousemove", function (event) {
    var pos = canvasPos(event);
    state.mouse = pos;
    state.hover = pos.y < K.inventory.STRIP.y ? hotspotAt(pos.x, pos.y) : null;
    canvas.style.cursor = state.hover ? "pointer" : "default";
  });

  canvas.addEventListener("click", function (event) {
    K.audio.ensureAudio();
    var pos = canvasPos(event);
    state.mouse = pos;
    if (state.journalOpen) {
      state.journalOpen = false;
      return;
    }
    if (state.dialogue) {
      var d = state.dialogue;
      if (d.choices && d.choiceRows) {
        var rows = d.choiceRows;
        if (pos.x >= rows.x && pos.x <= rows.x + rows.w && pos.y >= rows.top) {
          var index = Math.floor((pos.y - rows.top) / rows.rowH);
          if (index >= 0 && index < d.choices.length) {
            var choice = d.choices[index];
            state.dialogue = null;
            choice.run();
            saveGame();
          }
        }
      } else {
        state.dialogue = null;
      }
      return;
    }
    if (pos.y >= K.inventory.STRIP.y) {
      var itemId = K.inventory.inventoryItemAt(state, pos.x, pos.y);
      if (itemId) {
        if (state.selected === itemId) {
          api.say("Pip", K.inventory.ITEMS[itemId].look);
          state.selected = null;
        } else {
          state.selected = itemId;
          api.sound("pop");
        }
      }
      return;
    }
    var hotspot = hotspotAt(pos.x, pos.y);
    if (hotspot) {
      useHotspot(hotspot);
      return;
    }
    state.selected = null;
    state.targetX = Math.max(70, Math.min(1210, pos.x));
    state.pending = null;
  });

  canvas.addEventListener("contextmenu", function (event) {
    event.preventDefault();
    var pos = canvasPos(event);
    var itemId = K.inventory.inventoryItemAt(state, pos.x, pos.y);
    if (itemId) api.say("Pip", K.inventory.ITEMS[itemId].look);
  });

  document.addEventListener("keydown", function (event) {
    var key = event.key.toLowerCase();
    if (key === "j") {
      state.journalOpen = !state.journalOpen;
      return;
    }
    if (state.journalOpen) {
      if (key === "escape") state.journalOpen = false;
      return;
    }
    if (key === "m") {
      state.muted = !state.muted;
      K.audio.setMuted(state.muted);
      saveGame();
      return;
    }
    if (key === "h") {
      state.showLabels = !state.showLabels;
      return;
    }
    if (event.shiftKey && key === "r") {
      try { localStorage.removeItem("kura-walking-city-v1"); } catch (err) {}
      state = freshState();
      api.say("Pip",
        "Festival day, and Kura has stopped. Ruma will know why — harness deck, through the arch.");
      return;
    }
    if (state.dialogue) {
      if (state.dialogue.choices && ["1", "2", "3", "4"].indexOf(key) >= 0) {
        var index = Number(key) - 1;
        if (index < state.dialogue.choices.length) {
          var choice = state.dialogue.choices[index];
          state.dialogue = null;
          choice.run();
          saveGame();
        }
      } else if (key === " " || key === "enter") {
        if (!state.dialogue.choices) state.dialogue = null;
        event.preventDefault();
      }
      return;
    }
    if (key === "a" || key === "arrowleft") {
      state.targetX = Math.max(70, state.playerX - 190);
      state.pending = null;
    } else if (key === "d" || key === "arrowright") {
      state.targetX = Math.min(1210, state.playerX + 190);
      state.pending = null;
    } else if (key === "tab") {
      event.preventDefault();
      var spots = K.puzzles.hotspotsForScene(state);
      state.focusIndex = (state.focusIndex + 1) % spots.length;
      state.hover = spots[state.focusIndex];
      state.mouse = { x: spots[state.focusIndex].x, y: spots[state.focusIndex].y };
    } else if (key === "enter" && state.focusIndex >= 0) {
      var focused = K.puzzles.hotspotsForScene(state)[state.focusIndex];
      if (focused) useHotspot(focused);
    } else if (key === "e") {
      var nearest = null;
      var best = 1e9;
      var all = K.puzzles.hotspotsForScene(state);
      for (var i = 0; i < all.length; i++) {
        var d = Math.abs(all[i].walkX - state.playerX);
        if (d < best) { best = d; nearest = all[i]; }
      }
      if (nearest) useHotspot(nearest);
    } else if (key === "escape") {
      state.selected = null;
    }
  });

  // Screenshot staging: ?shot=1..4 poses real game states for the dossier.
  // Every shot shows a painted scene, characters, labelled hotspots,
  // a dialogue line and an inventory strip with objects in it.
  function stageShot(n) {
    shotMode = n;
    state = freshState();
    state.showLabels = true;
    if (n === 1) {
      state.scene = "plaza";
      state.flags = { wrongRings: 0, metRuma: true, readBoard: true, metSinta: true, sintaMood: "kind", gotSpoon: true, gotFruit: true };
      state.inventory = ["bentSpoon", "festivalBun"];
      state.playerX = 724;
      state.facing = -1;
      state.mouse = { x: 622, y: 498 };
      state.hover = hotspotAt(622, 498);
      api.say("Sinta",
        "Here's the spoon — mind the bend, that's the clever part — and a festival bun. " +
        "Fish that clapper out of my fountain drain, Pip. I want supper in the valley.");
    } else if (n === 2) {
      state.scene = "greenhouse";
      state.flags = { wrongRings: 0, metRuma: true, readBoard: true, metSinta: true, sintaMood: "kind", metTam: true, tamPromised: true, jugTaken: true, watered: true, smokeGiven: true };
      state.inventory = ["clayJug", "smokeBundle"];
      state.playerX = 540;
      state.facing = 1;
      state.mouse = { x: 684, y: 292 };
      state.hover = hotspotAt(684, 292);
      api.say("Old Tam",
        "Seedlings standing like little soldiers. Here's the lavender smoke — wave it at the hive, " +
        "wait for the snoring, then pick Sinta's sunfruit. How will you play it?",
        [
          { label: "\"Smoke, snoring, gentle twist. Got it.\"", run: function () {} },
          { label: "\"And the honeycomb at the hive mouth?\"", run: function () {} }
        ]);
    } else if (n === 3) {
      state.scene = "harness";
      state.flags = { wrongRings: 0, metRuma: true, rumaPromised: true, readBoard: true, metSinta: true, sintaMood: "kind", gotSpoon: true, gotFruit: true, metTam: true, watered: true, smokeGiven: true, beesAsleep: true, clapperGot: true, clapperFitted: true, ropeTaken: true, oilTaken: true };
      state.inventory = ["ropeCoil", "oilCan", "festivalBun"];
      state.playerX = 500;
      state.facing = -1;
      state.mouse = { x: 430, y: 356 };
      state.hover = hotspotAt(430, 356);
      api.say("Captain Ruma",
        "Clapper's fitted — hear that voice? Now the frayed rope and the squeaking pivot. " +
        "Kite-dock rope, oil can, and Kura's song is LONG, LONG, short.");
    } else if (n === 4) {
      state.scene = "harness";
      state.flags = { wrongRings: 0, metRuma: true, rumaPromised: true, readBoard: true, sintaMood: "kind", watered: true, clapperFitted: true, ropeFitted: true, bellOiled: true, ending: true, bellRinging: true, gotHoney: true };
      state.inventory = ["festivalBun", "honeycomb"];
      state.playerX = 560;
      state.facing = 1;
      state.mouse = { x: 962, y: 330 };
      state.hover = hotspotAt(962, 330);
      api.say("Captain Ruma",
        "LONG, LONG, short — and feel that. Twelve tonnes of turtle, deciding. " +
        "Supper in the Blooming Valley, Pip. You mended a bell and moved a city.");
    }
  }

  var params = new URLSearchParams(window.location.search);
  if (params.has("shot")) {
    stageShot(Number(params.get("shot")) || 1);
  } else if (params.has("fresh")) {
    api.say("Pip",
      "Festival day, and Kura has stopped. Ruma will know why — harness deck, through the arch.");
  } else if (!loadGame()) {
    api.say("Pip",
      "Festival day, and Kura has stopped. Ruma will know why — harness deck, through the arch.");
  }
  K.audio.setMuted(state.muted);
  requestAnimationFrame(frame);
})();
