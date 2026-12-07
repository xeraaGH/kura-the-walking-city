// audio.js — WebAudio synthesis only: bell partials, bees, splashes, chimes.
// No audio files, no network. Starts on first click, M mutes.
(function () {
  "use strict";
  var K = (window.Kura = window.Kura || {});
  var ctx = null;
  var master = null;
  var muted = false;

  function ensureAudio() {
    if (ctx) {
      if (ctx.state === "suspended") ctx.resume();
      return true;
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.5;
    master.connect(ctx.destination);
    startBreeze();
    return true;
  }

  function setMuted(value) {
    muted = value;
    if (master) master.gain.value = muted ? 0 : 0.5;
  }

  function tone(freq, start, dur, type, gain, slideTo) {
    if (!ctx) return;
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, start);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + dur);
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(gain || 0.16, start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0008, start + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  }

  function noiseBurst(start, dur, gain, filterFreq) {
    if (!ctx) return;
    var len = Math.floor(ctx.sampleRate * dur);
    var buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ctx.createBufferSource();
    src.buffer = buffer;
    var filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = filterFreq || 900;
    filter.Q.value = 0.8;
    var g = ctx.createGain();
    g.gain.value = gain || 0.12;
    src.connect(filter);
    filter.connect(g);
    g.connect(master);
    src.start(start);
  }

  function bellToll(at, strength) {
    // inharmonic partials, the way a real cast bell refuses to be a piano
    var partials = [[196, 0.5], [294, 0.34], [392, 0.3], [523, 0.18], [784, 0.1]];
    for (var i = 0; i < partials.length; i++) {
      tone(partials[i][0], at, 2.6 - i * 0.32, "sine",
        partials[i][1] * (strength || 0.5));
    }
    noiseBurst(at, 0.08, 0.05, 2400);
  }

  function startBreeze() {
    // soft filtered noise, valley wind over the shell rim
    var len = ctx.sampleRate * 3;
    var buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var white = Math.random() * 2 - 1;
      last = last * 0.96 + white * 0.04;
      data[i] = last * 2.4;
    }
    var src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    var filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    var g = ctx.createGain();
    g.gain.value = 0.05;
    var lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    var lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.025;
    lfo.connect(lfoGain);
    lfoGain.connect(g.gain);
    src.connect(filter);
    filter.connect(g);
    g.connect(master);
    src.start();
    lfo.start();
  }

  var SOUNDS = {
    pop: function (t) { tone(520, t, 0.14, "triangle", 0.18, 760); },
    chime: function (t) {
      tone(880, t, 0.5, "sine", 0.16);
      tone(1174, t + 0.09, 0.55, "sine", 0.14);
      tone(1568, t + 0.18, 0.6, "sine", 0.1);
    },
    splash: function (t) {
      noiseBurst(t, 0.4, 0.16, 700);
      tone(340, t, 0.3, "sine", 0.07, 180);
      tone(620, t + 0.12, 0.22, "sine", 0.06, 420);
    },
    clank: function (t) {
      tone(1244, t, 0.5, "square", 0.05);
      tone(1866, t, 0.34, "sine", 0.12);
      noiseBurst(t, 0.06, 0.1, 3200);
    },
    bellSoft: function (t) { bellToll(t, 0.42); },
    bellSong: function (t) {
      bellToll(t, 0.62);
      bellToll(t + 1.15, 0.62);
      bellToll(t + 2.3, 0.5);
    },
    sneeze: function (t) {
      noiseBurst(t, 0.16, 0.2, 1400);
      noiseBurst(t + 0.2, 0.34, 0.3, 900);
      tone(160, t + 0.2, 0.3, "sawtooth", 0.06, 70);
    },
    beesAngry: function (t) {
      for (var i = 0; i < 5; i++) {
        tone(190 + Math.sin(i * 2.2) * 36, t + i * 0.13, 0.16, "sawtooth", 0.045);
      }
    },
    beesSleep: function (t) {
      tone(180, t, 0.7, "sawtooth", 0.035, 96);
      tone(880, t + 0.5, 0.5, "sine", 0.08);
    },
    squeakGone: function (t) {
      tone(1400, t, 0.22, "sine", 0.07, 700);
      tone(520, t + 0.24, 0.3, "triangle", 0.12, 780);
    },
    chimes: function (t) {
      var notes = [1568, 1318, 1760, 1174, 2093];
      for (var i = 0; i < notes.length; i++) {
        tone(notes[i], t + i * 0.14, 0.8, "sine", 0.09);
      }
    },
    rumble: function (t) {
      tone(58, t, 1.4, "sine", 0.3, 46);
      tone(87, t, 1.2, "triangle", 0.14, 65);
      noiseBurst(t, 0.9, 0.05, 180);
    },
    festival: function (t) {
      var melody = [523, 659, 784, 1046, 784, 1046, 1318];
      for (var i = 0; i < melody.length; i++) {
        tone(melody[i], t + i * 0.17, 0.55, "triangle", 0.15);
      }
      bellToll(t + 1.25, 0.4);
    },
    step: function (t) { noiseBurst(t, 0.05, 0.035, 500); }
  };

  function playSound(name) {
    if (!ensureAudio()) return;
    var fn = SOUNDS[name];
    if (fn) fn(ctx.currentTime + 0.01);
  }

  K.audio = {
    playSound: playSound,
    ensureAudio: ensureAudio,
    setMuted: setMuted
  };
})();
