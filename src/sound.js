// Small interface sounds made with the Web Audio API. Muted when localStorage mjv:muted is 1.
let ctx = null;
const off = () => { try { return localStorage.getItem('mjv:muted') === '1'; } catch (e) { return false; } };
const AC = () => { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} } return ctx; };
const tone = (f, d, type, vol, delay) => { if (off()) return; const c = AC(); if (!c) return; try { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + (delay || 0); o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.min(0.4, (vol || 0.06) * 4), t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + 0.02); } catch (e) {} };
export const sfx = {
  tap: () => tone(620, 0.06, 'triangle'),
  pick: () => { tone(660, 0.07, 'triangle'); tone(880, 0.05, 'triangle', 0.04, 0.06); },
  send: () => { tone(523, 0.1); tone(659, 0.1, 'sine', 0.06, 0.1); tone(784, 0.16, 'sine', 0.06, 0.2); },
  win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.14, 'sine', 0.06, i * 0.09)); },
  lose: () => { tone(330, 0.15, 'sawtooth', 0.035); tone(247, 0.22, 'sawtooth', 0.035, 0.13); }
};
