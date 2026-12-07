// dialogue.js — conversations with Sinta, Tam and Ruma.
// Each NPC reads flags the player's earlier choices set, and says so.
// Lines are drafted specific and grounded: a bun, a drain, a squeak.
(function () {
  "use strict";
  var K = (window.Kura = window.Kura || {});

  function talkRuma(state, api) {
    var f = state.flags;
    if (f.ending) {
      api.say("Captain Ruma",
        "Feel that? Twelve tonnes of turtle, deciding. The valley by supper, Pip. " +
        (f.wrongRings > 0
          ? "And only " + f.wrongRings + " wrong song" + (f.wrongRings > 1 ? "s" : "") +
            " to get here. Kura forgives faster than I do."
          : "First song, clean as a whistle. She was only ever waiting to be asked properly."));
      return;
    }
    if (!f.metRuma) {
      f.metRuma = true;
      api.journal("Ruma: Kura walks to the steering bell's song. The bell has no clapper.");
      api.say("Captain Ruma",
        "Mind the rail, Pip. Kura stopped at dawn and won't shift. " +
        "She walks to the steering bell — long, long, short — only the bell lost its clapper somewhere over the plaza.",
        [
          {
            label: "\"I'll find it. Where did it fall?\"",
            run: function () {
              f.rumaPromised = true;
              api.say("Captain Ruma",
                "That's the spirit. It rolled off the deck at first light, toward the fountain, " +
                "clanking like a dropped pot. The notice board has the whole sorry story. " +
                "And Pip — the rope's frayed and the pivot squeaks. A bell needs all three fixed, or she'll just blink at us.");
            }
          },
          {
            label: "\"Can't we just… push?\"",
            run: function () {
              f.rumaJoked = true;
              api.say("Captain Ruma",
                "Push. A walking city. You first, gardener — I'll hold your hat. " +
                "No. Find the clapper. It fell toward the fountain at dawn. " +
                "The rope's frayed too, and the pivot squeaks like a gate. All three, or she won't move.");
            }
          }
        ]);
      return;
    }
    var missing = [];
    if (!f.clapperFitted) missing.push("the clapper fitted");
    if (!f.ropeFitted) missing.push("a sound rope");
    if (!f.bellOiled) missing.push("oil on the pivot");
    if (missing.length) {
      api.say("Captain Ruma",
        (f.rumaJoked
          ? "Still no pushing, before you ask. "
          : "How's my volunteer doing? ") +
        "The bell still wants " + missing.join(", ") + ". " +
        (f.readBoard ? "You read the board, good. " : "The notice board by the fountain tells it plain. ") +
        "Kite dock keeps rope and oil, if your legs are up to the ladder.");
      return;
    }
    api.say("Captain Ruma",
      "Clapper, rope, oil — the whole bell, mended. Ring her song when you're ready: " +
      "long, long, short. Wrong notes just make her sneeze, and I'll be counting.");
  }

  function talkSinta(state, api) {
    var f = state.flags;
    if (f.gotSpoon) {
      api.say("Sinta",
        f.sintaMood === "kind"
          ? "There's my sunfruit hero. The buns came out gold, look. " +
            (f.clapperGot
              ? "And you fished the clapper out with my spoon — told you it knew the way."
              : "Now go fish that drain. The spoon knows the way, it has done it before.")
          : "Buns are selling. Spoon's yours, drain's waiting. " +
            (f.clapperGot ? "And it worked, didn't it. Hm." : "Try not to rush the drain, eh?"));
      return;
    }
    if (!f.metSinta) {
      f.metSinta = true;
      api.say("Sinta",
        "Pip! Festival day and my sunfruit crate is empty. No sunfruit, no glaze, " +
        "and half the plaza queued since sunrise. What brings you to my stall — buns or trouble?",
        [
          {
            label: "\"Your buns smell like a holiday, Sinta.\"",
            run: function () {
              f.sintaMood = "kind";
              api.journal("Sinta will lend her bent spoon for a sunfruit. Tam grows them in the greenhouse.");
              api.say("Sinta",
                "Flattery before breakfast. It works, mind. Listen — I heard about the clapper. " +
                "It's in my fountain drain, and my bent spoon can fish it out. " +
                "Bring me one sunfruit from Tam's tree for the glaze, and the spoon is yours. " +
                "I'll even throw in a bun, since you asked like a person.");
            }
          },
          {
            label: "\"No time. I need your bent spoon, quick.\"",
            run: function () {
              f.sintaMood = "rushed";
              api.journal("Sinta, rushed: no spoon until Pip makes it right. She wants a sunfruit for the glaze.");
              api.say("Sinta",
                "Quick. Right. Everyone's quick on festival day, and somehow I'm still the one up at four. " +
                "The spoon stays in my apron, Pip. Bring me a sunfruit from Tam's tree — " +
                "and maybe a better hello — and we'll talk.");
            }
          }
        ]);
      return;
    }
    if (api.has("sunfruit")) {
      if (f.sintaMood === "rushed" && !f.sintaApologised) {
        api.say("Sinta",
          "Is that a sunfruit? Warm one, too. And is there anything else you came to say, " +
          "or do I just take it and pretend this morning went differently?",
          [
            {
              label: "\"Sorry I rushed you. Festival nerves.\"",
              run: function () {
                f.sintaApologised = true;
                f.sintaMood = "kind";
                api.take("sunfruit");
                api.give("bentSpoon");
                api.give("festivalBun");
                f.gotSpoon = true;
                api.sound("chime");
                api.journal("Sinta forgave the rush. Bent spoon + festival bun in pocket.");
                api.say("Sinta",
                  "There it is. Was that so hard? Sunfruit accepted, apology accepted. " +
                  "Here's the spoon — bent it fishing my ring out of that drain in '19 — " +
                  "and a bun for the road. Go wake our turtle.");
              }
            },
            {
              label: "\"Just take the fruit, Sinta.\"",
              run: function () {
                api.take("sunfruit");
                api.give("bentSpoon");
                f.gotSpoon = true;
                api.sound("pop");
                api.journal("Sinta took the sunfruit, kept the bun. Bent spoon in pocket.");
                api.say("Sinta",
                  "Fine. Fruit for spoon, no bun, no hard feelings I can't carry. " +
                  "The drain's by the fountain. Mind you don't rush it — drains bite slower than bakers.");
              }
            }
          ]);
        return;
      }
      api.take("sunfruit");
      api.give("bentSpoon");
      api.give("festivalBun");
      f.gotSpoon = true;
      api.sound("chime");
      api.journal("Sunfruit traded: bent spoon + festival bun in pocket.");
      api.say("Sinta",
        "Warm as a held hand, perfect. Here's the spoon — mind the bend, that's the clever part — " +
        "and a festival bun, glaze still shining. Fish that clapper out, Pip. " +
        "I want to eat supper in the valley, not on a parked turtle.");
      return;
    }
    api.say("Sinta",
      f.sintaMood === "rushed"
        ? "Still no sunfruit, still no spoon. Tam's tree, up the greenhouse stairs. " +
          "And Pip — the bees. Ask Tam about the bees before you grab anything."
        : "Sunfruit, love. One is enough. Tam's tree in the greenhouse, up the stairs — " +
          "but ask him about the bees first. They guard that tree like it owes them money.");
  }

  function talkTam(state, api) {
    var f = state.flags;
    if (f.gotFruit) {
      api.say("Old Tam",
        "Tree's still humming from your visit. " +
        (f.gotHoney
          ? "Honeycomb too, I see. Corner missing. Bees send their regards."
          : "There's honeycomb at the hive mouth if you want it — bees are napping, take it gentle.") +
        (f.watered ? " Seedlings send theirs. Look at them stand up straight." : ""));
      return;
    }
    if (!f.metTam) {
      f.metTam = true;
      api.say("Old Tam",
        "Pip, up my stairs on festival day. Either the city stopped or you want something. " +
        "Both, by your face. The sunfruit, is it? Sinta's glaze?",
        [
          {
            label: "\"One sunfruit. And I'll earn it.\"",
            run: function () {
              f.tamPromised = true;
              api.journal("Tam: water the seedlings first. Jug on the bench, fountain in the plaza.");
              api.say("Old Tam",
                "Earn it, then. My seedlings are thirstier than a choir. " +
                "Jug's on the bench — fill it at the plaza fountain, water the trays, " +
                "and I'll sort the bees for you. They don't take kindly to grabby hands.");
            }
          },
          {
            label: "\"Can I just pick one? Quick in, quick out.\"",
            run: function () {
              f.tamWarned = true;
              api.journal("Tam warned Pip about the bees. Seedlings want fountain water; jug on the bench.");
              api.say("Old Tam",
                "Quick in, quick out, quick stung. The bees guard that tree, Pip. " +
                "Water my seedlings first — jug on the bench, fountain in the plaza — " +
                "and I'll give you the lavender smoke that puts them to nap. Fair trade, no swelling.");
            }
          }
        ]);
      return;
    }
    if (f.watered && !f.smokeGiven) {
      f.smokeGiven = true;
      api.give("smokeBundle");
      api.sound("chime");
      api.journal("Tam gave the lavender smoke bundle. Use it on the beehive, then pick a sunfruit.");
      api.say("Old Tam",
        (f.tamPromised
          ? "Earned, fair and square. "
          : "See? No swelling, and the seedlings are standing like little soldiers. ") +
        "Here's the lavender smoke. Wave it at the hive, wait for the snoring, " +
        "then pick your sunfruit. One, mind. Sinta's glaze, not a harvest festival of your own.");
      return;
    }
    if (f.smokeGiven && !f.beesAsleep) {
      api.say("Old Tam",
        "Smoke bundle, hive, patience. In that order. The bees nap about as long as a cat in sun — " +
        "long enough to pick, not long enough to dawdle.");
      return;
    }
    if (f.beesAsleep && !f.gotFruit) {
      api.say("Old Tam",
        "Hear that? Snoring. Pick your sunfruit now, gentle twist, and there's honeycomb " +
        "at the hive mouth if your sweet tooth is making decisions today.");
      return;
    }
    api.say("Old Tam",
      api.has("jugWater")
        ? "That's fountain water, I can smell the cold on it. Trays are right there — pour slow, Pip."
        : api.has("clayJug")
          ? "Jug's empty, seedlings are waiting, fountain's in the plaza. The maths does itself."
          : "Jug on the bench, fountain in the plaza, seedlings right here. " +
            "Water them and the sunfruit's as good as Sinta's.");
  }

  function readNoticeBoard(state, api) {
    var f = state.flags;
    if (!f.readBoard) {
      f.readBoard = true;
      api.journal("Board: bell song is LONG LONG short. Lost clapper rolled to the fountain drain.");
      api.sound("pop");
    }
    api.say("Notice board",
      "\"FESTIVAL TODAY — Kura walks to the Blooming Valley. Bell song: LONG, LONG, short.\" " +
      "Underneath, in pencil: \"lost: one brass clapper, rolled to the fountain drain at dawn. " +
      "Reward: supper in the valley, same as everyone.\"");
  }

  function endingLines(state) {
    var f = state.flags;
    var parts = ["Kura walks."];
    if (f.sintaMood === "kind") parts.push("Sinta waves a bun like a flag.");
    else parts.push("Sinta waves anyway. Mostly.");
    if (f.watered) parts.push("Tam's seedlings ride tall.");
    if (f.wrongRings > 0) parts.push("The wrong songs are already a story Ruma tells.");
    else parts.push("Ruma pretends she never doubted.");
    parts.push("Supper in the Blooming Valley.");
    return parts.join(" ");
  }

  K.dialogue = {
    talkRuma: talkRuma,
    talkSinta: talkSinta,
    talkTam: talkTam,
    readNoticeBoard: readNoticeBoard,
    endingLines: endingLines
  };
})();
