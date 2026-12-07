// puzzles.js — hotspots, the twelve-step chain, objectives and hints.
// Every step is clued by a person or a sign before it is needed:
// Ruma names the three bell faults, the board names the drain and the song,
// Sinta names the spoon, Tam names the bees. No combine-everything guessing.
(function () {
  "use strict";
  var K = (window.Kura = window.Kura || {});

  function bellReady(f) {
    return f.clapperFitted && f.ropeFitted && f.bellOiled;
  }

  function currentObjective(state) {
    var f = state.flags;
    if (f.ending) return "Kura walks to the Blooming Valley — festival saved!";
    if (!f.metRuma) return "Find Captain Ruma on the harness deck (arch, plaza centre)";
    if (!f.readBoard) return "Read the notice board by the fountain";
    if (!f.metSinta && !f.gotSpoon) return "Ask Sinta the baker about her bent spoon";
    if (!f.gotSpoon && !apiHas(state, "sunfruit") && !f.metTam)
      return "Sunfruit for Sinta: see Old Tam in the greenhouse (stairs, plaza right)";
    if (!f.gotSpoon && !apiHas(state, "sunfruit") && !f.watered && !apiHas(state, "jugWater"))
      return apiHas(state, "clayJug")
        ? "Fill Tam's jug at the plaza fountain"
        : "Take the clay jug from Tam's bench";
    if (!f.gotSpoon && !apiHas(state, "sunfruit") && !f.watered)
      return "Water Tam's seedling trays in the greenhouse";
    if (!f.gotSpoon && !apiHas(state, "sunfruit") && !f.smokeGiven)
      return "Tell Tam the seedlings are watered";
    if (!f.gotSpoon && !apiHas(state, "sunfruit") && !f.beesAsleep)
      return "Wave the lavender smoke at the beehive";
    if (!f.gotSpoon && !apiHas(state, "sunfruit"))
      return "Pick a sunfruit from Tam's tree (honeycomb too, if you like)";
    if (!f.gotSpoon) return "Take the sunfruit to Sinta in the plaza";
    if (!f.clapperGot) return "Fish the fountain drain with the bent spoon";
    var faults = [];
    if (!f.clapperFitted) faults.push("fit the clapper");
    if (!f.ropeFitted) faults.push(apiHas(state, "ropeCoil") ? "fit the new rope" : "fetch rope from the kite dock");
    if (!f.bellOiled) faults.push(apiHas(state, "oilCan") ? "oil the pivot" : "fetch oil from the kite dock");
    if (faults.length) return "Mend the steering bell: " + faults.join(" · ");
    return "Ring Kura's song on the steering bell: LONG, LONG, short";
  }

  function apiHas(state, id) {
    return state.inventory.indexOf(id) >= 0;
  }

  function currentHint(state) {
    var f = state.flags;
    if (f.ending) return "Walk the deck, talk to everyone. You earned the view.";
    if (!f.metRuma) return "Through the painted arch in the plaza, up to the harness deck. Ruma points at valleys; hard to miss.";
    if (!f.readBoard) return "The board stands left of the fountain. Someone pencilled the important part.";
    if (!f.gotSpoon && !apiHas(state, "sunfruit")) {
      if (!f.metTam) return "Greenhouse stairs are at the plaza's right edge. Tam first, tree second, bees never.";
      if (!f.watered) return "Jug on Tam's bench, water in the plaza fountain, seedlings back in the greenhouse.";
      if (!f.smokeGiven) return "Talk to Tam. Gardeners notice watered seedlings the way bakers notice empty crates.";
      if (!f.beesAsleep) return "Select the smoke bundle in your pocket, then click the beehive.";
      return "Bees are napping. Click the sunfruit tree. The honeycomb at the hive mouth is optional and excellent.";
    }
    if (!f.gotSpoon) return "Sinta's stall, plaza right. Sunfruit first; manners help.";
    if (!f.clapperGot) return "Select the bent spoon, click the fountain drain. It glints. It knows the way.";
    if (!bellReady(f)) return "Rope and oil wait in crates at the kite dock, down the plaza ladder. Fit each part on the bell itself.";
    return "Click the bell and choose the song from the board: LONG, LONG, short.";
  }

  function ringBellChoice(state, api) {
    var f = state.flags;
    if (!bellReady(f)) {
      var missing = [];
      if (!f.clapperFitted) missing.push("no clapper, so it would only thud");
      if (!f.ropeFitted) missing.push("the rope is a frayed stub");
      if (!f.bellOiled) missing.push("the dry pivot would squeak her awake cross");
      api.say("Steering bell",
        "Not yet. The bell still has " + missing.join(", and ") +
        ". Ruma named all three faults; mend them all, then sing.");
      return;
    }
    api.say("Steering bell",
      "Clapper fitted, rope sound, pivot oiled. Kura's great eye is open a slit. " +
      "The board said LONG, LONG, short. Ring it?",
      [
        {
          label: "Ring: LONG … LONG … short",
          run: function () { api.winGame(); }
        },
        {
          label: "Ring: short, short, LONG",
          run: function () { wrongSong(state, api, "short-short-long is the dinner bell. Kura sneezes a gust that bends every kite on the dock."); }
        },
        {
          label: "Ring: LONG, short, LONG",
          run: function () { wrongSong(state, api, "Long-short-long means 'turn around'. Kura blinks, deeply unimpressed, and stays parked."); }
        },
        {
          label: "Not yet — check the journal first (J)",
          run: function () {
            api.say("Pip", "Right. Board said LONG, LONG, short. It's in the journal. Deep breath.");
          }
        }
      ]);
  }

  function wrongSong(state, api, line) {
    state.flags.wrongRings = (state.flags.wrongRings || 0) + 1;
    api.sound("sneeze");
    api.journal("Wrong song (" + state.flags.wrongRings + "). The board's song: LONG, LONG, short.");
    api.say("Captain Ruma",
      line + " That's " + state.flags.wrongRings + " wrong song" +
      (state.flags.wrongRings > 1 ? "s" : "") +
      ", and yes, I am counting. LONG, LONG, short, Pip. Like the board says.");
  }

  function fitOnBell(state, api, itemId) {
    var f = state.flags;
    if (itemId === "brassClapper" && !f.clapperFitted) {
      f.clapperFitted = true;
      api.take("brassClapper");
      api.sound("bellSoft");
      api.journal("Clapper fitted. The bell has a voice again.");
      api.say("Pip",
        "The clapper clicks into its cradle like it never left. " +
        (bellReady(f) ? "That's the last fault mended. Time to sing." :
          "One fault down. Ruma's list is getting shorter."));
      return true;
    }
    if (itemId === "ropeCoil" && !f.ropeFitted) {
      f.ropeFitted = true;
      api.take("ropeCoil");
      api.sound("pop");
      api.journal("New bell rope fitted, waxed and sound.");
      api.say("Pip",
        "Old stub off, kite-dock rope on, knot like Tam taught me. " +
        (bellReady(f) ? "Last fault mended. Time to sing." : "It hangs straight and strong."));
      return true;
    }
    if (itemId === "oilCan" && !f.bellOiled) {
      f.bellOiled = true;
      api.sound("squeakGone");
      api.journal("Bell pivot oiled. No more squeak.");
      api.say("Pip",
        "Two squeezes on the pivot. The squeak dies mid-complaint. " +
        (bellReady(f) ? "Last fault mended. Time to sing." :
          "Keep the can; herons and oil cans both look pleased with themselves."));
      return true;
    }
    return false;
  }

  var HOTSPOTS = [
    // ---- Plaza ----
    {
      id: "board", scene: "plaza", x: 174, y: 338, r: 74,
      verb: "Read", label: "notice board", walkX: 210,
      action: function (state, api) { K.dialogue.readNoticeBoard(state, api); }
    },
    {
      id: "fountain", scene: "plaza", x: 622, y: 498, r: 92,
      verb: "Use", label: "turtle fountain + drain", walkX: 520,
      action: function (state, api, itemId) {
        var f = state.flags;
        if (itemId === "clayJug") {
          api.take("clayJug");
          api.give("jugWater");
          api.sound("splash");
          api.journal("Jug filled at the fountain. Tam's seedlings next.");
          api.say("Pip", "Jug full, sleeves wet, dignity mostly intact. Back up the greenhouse stairs.");
          return;
        }
        if (itemId === "bentSpoon") {
          if (f.clapperGot) {
            api.say("Pip", "Drain's empty now. Just water and one very relieved spoon.");
            return;
          }
          f.clapperGot = true;
          api.give("brassClapper");
          api.sound("clank");
          api.journal("Fished the brass clapper out of the fountain drain with Sinta's spoon.");
          api.say("Pip",
            "Hook, wiggle, lift — and there it is. Brass clapper, wave engraved round its belly, " +
            "smelling faintly of fountain. Sinta's spoon knew the way, exactly like she said.");
          return;
        }
        if (itemId) { api.refuse(itemId, "the fountain"); return; }
        api.sound("splash");
        api.say("Pip",
          f.clapperGot
            ? "The little stone turtle spouts on, unbothered. Kura's smallest relative, probably."
            : "Something brass glints in the drain grate. Too deep for fingers, too round for dignity. " +
              "A bent spoon would do it. Sinta bends spoons the way other people bend rules.");
      }
    },
    {
      id: "sinta", scene: "plaza", x: 884, y: 428, r: 84,
      verb: "Talk to", label: "Sinta the baker", walkX: 838, labelY: 268,
      action: function (state, api, itemId) {
        if (itemId === "sunfruit") { K.dialogue.talkSinta(state, api); return; }
        if (itemId === "festivalBun") {
          api.say("Sinta", "Eating my own bun in front of me? Save it for the valley, love.");
          return;
        }
        if (itemId) { api.refuse(itemId, "Sinta"); return; }
        K.dialogue.talkSinta(state, api);
      }
    },
    {
      id: "fruitStall", scene: "plaza", x: 319, y: 452, r: 76,
      verb: "Look at", label: "valley fruit stall", walkX: 330,
      action: function (state, api) {
        api.say("Pip",
          "Plums, pears, one suspicious melon. No sunfruit — Tam grows those, and the bees collect the rent.");
      }
    },
    {
      id: "arch", scene: "plaza", x: 514, y: 386, r: 70,
      verb: "Go to", label: "harness deck arch", walkX: 514,
      action: function (state, api) { api.gotoScene("harness", 240); }
    },
    {
      id: "stairsUp", scene: "plaza", x: 1212, y: 408, r: 76,
      verb: "Climb to", label: "greenhouse stairs", walkX: 1150,
      action: function (state, api) { api.gotoScene("greenhouse", 190); }
    },
    {
      id: "ladderDown", scene: "plaza", x: 142, y: 596, r: 64,
      verb: "Climb down to", label: "kite dock ladder", walkX: 190,
      action: function (state, api) { api.gotoScene("rim", 240); }
    },
    // ---- Greenhouse ----
    {
      id: "tam", scene: "greenhouse", x: 648, y: 452, r: 82,
      verb: "Talk to", label: "Old Tam, gardener", walkX: 586, labelY: 272,
      action: function (state, api, itemId) {
        if (itemId) { api.refuse(itemId, "Tam"); return; }
        K.dialogue.talkTam(state, api);
      }
    },
    {
      id: "seedlings", scene: "greenhouse", x: 335, y: 448, r: 92,
      verb: "Use", label: "seedling trays", walkX: 360,
      action: function (state, api, itemId) {
        var f = state.flags;
        if (itemId === "jugWater") {
          f.watered = true;
          api.take("jugWater");
          api.give("clayJug");
          api.sound("splash");
          api.journal("Seedlings watered. Tell Tam; lavender smoke next.");
          api.say("Pip",
            "Slow pour, tray by tray. They perk up like they've heard good gossip. " +
            "Tam will want to see this — and I want that smoke bundle.");
          return;
        }
        if (itemId === "clayJug") {
          api.say("Pip", "Empty jug, thirsty seedlings. The fountain's in the plaza, down the stairs.");
          return;
        }
        if (itemId) { api.refuse(itemId, "the seedlings"); return; }
        api.say("Pip",
          f.watered
            ? "Standing straight, every one. Tam's going to pretend he isn't proud."
            : "Four trays of seedlings, drooping like they've given up on weather. " +
              "Fountain water would fix them. Jug's on the bench end.");
      }
    },
    {
      id: "jug", scene: "greenhouse", x: 586, y: 444, r: 52,
      verb: "Take", label: "clay jug", walkX: 540,
      visible: function (state) { return !state.flags.jugTaken; },
      action: function (state, api) {
        state.flags.jugTaken = true;
        api.give("clayJug");
        api.sound("pop");
        api.say("Pip", "Tam's clay jug. Fountain in the plaza, seedlings back here. Simple legs work.");
      }
    },
    {
      id: "hive", scene: "greenhouse", x: 684, y: 292, r: 68,
      verb: "Use", label: "beehive", walkX: 660,
      action: function (state, api, itemId) {
        var f = state.flags;
        if (itemId === "smokeBundle") {
          if (f.beesAsleep) {
            api.say("Pip", "Already snoring. More smoke and they'll dream in lavender for a week.");
            return;
          }
          f.beesAsleep = true;
          api.take("smokeBundle");
          api.sound("beesSleep");
          api.journal("Bees asleep under lavender smoke. Pick a sunfruit; honeycomb at the hive mouth.");
          api.say("Pip",
            "Slow wave of lavender smoke. The buzzing thins… thins… and turns into tiny snores. " +
            "Tam knows his bees. Sunfruit time — and there's honeycomb at the hive mouth.");
          return;
        }
        if (itemId) { api.refuse(itemId, "the beehive"); return; }
        if (f.beesAsleep && !f.gotHoney) {
          f.gotHoney = true;
          api.give("honeycomb");
          api.sound("pop");
          api.say("Pip",
            "Honeycomb chunk, still soft. One corner may not survive the walk. " +
            "The bees are asleep; they'll never know. Probably.");
          return;
        }
        api.say("Pip",
          f.beesAsleep
            ? "Snoring, all of them. The hive hums like a kettle dreaming."
            : "A busy hive, and every bee has opinions about grabby hands. " +
              "Tam's lavender smoke would settle them — once the seedlings are watered.");
      }
    },
    {
      id: "tree", scene: "greenhouse", x: 880, y: 300, r: 110,
      verb: "Pick from", label: "sunfruit tree", walkX: 830,
      action: function (state, api, itemId) {
        var f = state.flags;
        if (itemId) { api.refuse(itemId, "the sunfruit tree"); return; }
        if (f.gotFruit) {
          api.say("Pip", "One was the deal. The rest are Sinta's future glazes and Tam's pride.");
          return;
        }
        if (!f.beesAsleep) {
          api.sound("beesAngry");
          api.say("Pip",
            "Nope. The bees just filed a formal complaint, in formation. " +
            "Smoke first — Tam's bundle, after the seedlings drink.");
          return;
        }
        f.gotFruit = true;
        api.give("sunfruit");
        api.sound("chime");
        api.journal("Picked a sunfruit. Sinta's stall, plaza right.");
        api.say("Pip",
          "Gentle twist, and it comes away warm as a held hand. " +
          "Sinta's glaze, Sinta's spoon, Kura's clapper. The chain holds.");
      }
    },
    {
      id: "shelves", scene: "greenhouse", x: 296, y: 356, r: 84,
      verb: "Look at", label: "herb shelves", walkX: 320,
      action: function (state, api) {
        api.say("Pip",
          "Basil, mint, something Tam labels only with a skull and a smile. " +
          "The tomatoes on the trellis are showing off again.");
      }
    },
    {
      id: "stairsDown", scene: "greenhouse", x: 72, y: 462, r: 66,
      verb: "Climb down to", label: "plaza stairs", walkX: 150,
      action: function (state, api) { api.gotoScene("plaza", 1120); }
    },
    // ---- Harness deck ----
    {
      id: "bell", scene: "harness", x: 430, y: 356, r: 108,
      verb: "Ring", label: "steering bell", walkX: 430,
      action: function (state, api, itemId) {
        if (itemId) {
          if (fitOnBell(state, api, itemId)) return;
          api.refuse(itemId, "the steering bell");
          return;
        }
        if (state.flags.ending) {
          api.sound("bellSoft");
          api.say("Pip", "One soft toll, just because. Kura's stride doesn't even wobble. She's showing off now.");
          return;
        }
        ringBellChoice(state, api);
      }
    },
    {
      id: "ropeSpot", scene: "harness", x: 602, y: 420, r: 58,
      verb: "Use", label: "bell rope", walkX: 560,
      action: function (state, api, itemId) {
        if (itemId === "ropeCoil") { fitOnBell(state, api, itemId); return; }
        if (itemId) { api.refuse(itemId, "the bell rope"); return; }
        api.say("Pip",
          state.flags.ropeFitted
            ? "New rope, waxed and sound. It hangs like it means it."
            : "A frayed stub, held together by habit. Kite-dock rope would replace it — " +
              "down the plaza ladder, crates by the kites.");
      }
    },
    {
      id: "ruma", scene: "harness", x: 852, y: 452, r: 84,
      verb: "Talk to", label: "Captain Ruma", walkX: 780, labelY: 282,
      action: function (state, api, itemId) {
        if (itemId === "festivalBun") {
          api.say("Captain Ruma",
            state.flags.ending
              ? "A festival bun, on a walking city, over a river of flowers. Fine. I'll allow the day to be perfect."
              : "Save it for the valley, gardener. Buns taste better at walking pace.");
          return;
        }
        if (itemId) { api.refuse(itemId, "Ruma"); return; }
        K.dialogue.talkRuma(state, api);
      }
    },
    {
      id: "chart", scene: "harness", x: 723, y: 448, r: 62,
      verb: "Read", label: "valley chart", walkX: 700,
      action: function (state, api) {
        api.say("Pip",
          "Ruma's chart: river bend, flower flats, and a red cross labelled SUPPER. " +
          "The Blooming Valley is one good bell song away.");
      }
    },
    {
      id: "kuraHead", scene: "harness", x: 962, y: 330, r: 104,
      verb: "Talk to", label: "Kura herself", walkX: 880, labelY: 192,
      action: function (state, api, itemId) {
        if (itemId === "honeycomb") {
          api.say("Pip",
            "Offer honeycomb to a walking city? She'd need a bigger piece. And a smaller Pip. Keeping it.");
          return;
        }
        if (itemId) { api.refuse(itemId, "Kura"); return; }
        api.sound("rumble");
        api.say("Kura",
          state.flags.ending
            ? "…(a rumble like distant thunder, pleased with itself). She is walking, and the whole city sways in time."
            : "…(one slow blink, a breath like a bellows). She is listening for a bell that cannot speak yet.");
      }
    },
    {
      id: "plazaSign", scene: "harness", x: 93, y: 566, r: 62,
      verb: "Go to", label: "back to plaza", walkX: 150,
      action: function (state, api) { api.gotoScene("plaza", 500); }
    },
    // ---- Kite dock ----
    {
      id: "ropeCrate", scene: "rim", x: 518, y: 498, r: 70,
      verb: "Take", label: "rope coil crate", walkX: 500,
      action: function (state, api, itemId) {
        if (itemId) { api.refuse(itemId, "the crate"); return; }
        if (state.flags.ropeTaken) {
          api.say("Pip", "Empty crate, good echo. The rope is already doing bell duty in my pocket.");
          return;
        }
        state.flags.ropeTaken = true;
        api.give("ropeCoil");
        api.sound("pop");
        api.journal("Took the waxed bell rope from the kite-dock crate.");
        api.say("Pip", "Waxed kite-dock rope, coiled neat. The bell's frayed stub has met its replacement.");
      }
    },
    {
      id: "oilCrate", scene: "rim", x: 622, y: 498, r: 66,
      verb: "Take", label: "oil can crate", walkX: 610,
      action: function (state, api, itemId) {
        if (itemId) { api.refuse(itemId, "the crate"); return; }
        if (state.flags.oilTaken) {
          api.say("Pip", "Just crate straw now. The oil can is in my pocket, looking like a heron.");
          return;
        }
        state.flags.oilTaken = true;
        api.give("oilCan");
        api.sound("pop");
        api.journal("Took the oil can. The bell pivot's squeak is numbered.");
        api.say("Pip", "Oil can, half full, spout like a heron's beak. One squeeze ends a squeak.");
      }
    },
    {
      id: "kites", scene: "rim", x: 360, y: 230, r: 96,
      verb: "Look at", label: "festival kites", walkX: 360,
      action: function (state, api) {
        api.say("Pip",
          "Three festival kites riding the valley breeze. When Kura walks, " +
          "they'll stream behind the city like bunting with ambitions.");
      }
    },
    {
      id: "chimes", scene: "rim", x: 812, y: 478, r: 66,
      verb: "Listen to", label: "wind chimes", walkX: 790,
      action: function (state, api) {
        api.sound("chimes");
        api.say("Pip",
          "The chimes play whatever the breeze suggests. Today it suggests: hurry up, gardener, " +
          "the valley won't bloom twice.");
      }
    },
    {
      id: "kiteRack", scene: "rim", x: 198, y: 500, r: 74,
      verb: "Look at", label: "kite rack", walkX: 260,
      action: function (state, api) {
        api.say("Pip",
          "Spare kites, folded sails, string spools. The dock crew trusts the wind " +
          "the way Sinta trusts an oven: completely, and with checks.");
      }
    },
    {
      id: "ladderUp", scene: "rim", x: 111, y: 598, r: 64,
      verb: "Climb up to", label: "plaza ladder", walkX: 190,
      action: function (state, api) { api.gotoScene("plaza", 220); }
    }
  ];

  function hotspotsForScene(state) {
    return HOTSPOTS.filter(function (h) {
      return h.scene === state.scene && (!h.visible || h.visible(state));
    });
  }

  K.puzzles = {
    HOTSPOTS: HOTSPOTS,
    hotspotsForScene: hotspotsForScene,
    currentObjective: currentObjective,
    currentHint: currentHint,
    bellReady: bellReady
  };
})();
