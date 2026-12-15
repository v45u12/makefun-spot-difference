// audio.js — every sound is synthesised with WebAudio; no audio files.
// A soft marimba-ish pluck for finds, a low buzz for misses, a chime for
// hints, a little arpeggio for clearing a level, and a tick under 10s.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, { type = 'sine', dur = 0.18, gain = 0.16, when = 0, slide = 0 } = {}) {
  const ac = ensure();
  if (!ac || muted) return;
  const t = ac.currentTime + when;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

export const sound = {
  unlock() { ensure(); },
  toggleMute() { muted = !muted; return muted; },
  get muted() { return muted; },
  find(combo = 1) {
    const base = 523 * Math.pow(2, Math.min(combo - 1, 7) / 12); // rises with combo
    tone(base, { type: 'triangle', dur: 0.22, gain: 0.2 });
    tone(base * 2, { type: 'sine', dur: 0.3, gain: 0.1, when: 0.05 });
  },
  miss() { tone(160, { type: 'sawtooth', dur: 0.22, gain: 0.07, slide: -70 }); },
  hint() { tone(880, { dur: 0.16, gain: 0.12 }); tone(1318, { dur: 0.24, gain: 0.1, when: 0.1 }); },
  tick() { tone(1046, { dur: 0.06, gain: 0.06 }); },
  win() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, { type: 'triangle', dur: 0.34, gain: 0.18, when: i * 0.11 }));
    tone(1318, { dur: 0.5, gain: 0.12, when: 0.46 });
  },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, { type: 'triangle', dur: 0.3, gain: 0.14, when: i * 0.16 })); },
  click() { tone(700, { dur: 0.07, gain: 0.08 }); },
};
