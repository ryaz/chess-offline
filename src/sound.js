/* All sounds are synthesized, so there is nothing to download. */
let actx = null, on = () => true;
export function soundInit(isOn) {
  on = isOn;
  document.addEventListener('touchstart', () => { if (actx && actx.state === 'suspended') actx.resume(); }, { passive: true });
}
function tone(f, at, len, vol, type) {
  const o = actx.createOscillator(), g = actx.createGain(), s = actx.currentTime + at;
  o.type = type || 'triangle'; o.frequency.value = f;
  g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(0.001, s + len);
  o.connect(g); g.connect(actx.destination); o.start(s); o.stop(s + len + 0.02);
}
/* short filtered noise: a wooden piece touching the board */
function knock(at, freq, vol) {
  const n = Math.floor(actx.sampleRate * 0.06), b = actx.createBuffer(1, n, actx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 6);
  const src = actx.createBufferSource(), fl = actx.createBiquadFilter(), g = actx.createGain();
  src.buffer = b; fl.type = 'bandpass'; fl.frequency.value = freq; fl.Q.value = 1.2; g.gain.value = vol;
  src.connect(fl); fl.connect(g); g.connect(actx.destination); src.start(actx.currentTime + at);
}
const FX = {
  move() { knock(0, 900, 1.6); tone(190, 0, 0.07, 0.18, 'sine'); },
  capture() { knock(0, 1500, 1.8); knock(0.05, 700, 1.8); tone(130, 0.04, 0.1, 0.25, 'sine'); },
  check() { tone(620, 0, 0.12, 0.16); tone(820, 0.1, 0.18, 0.16); },
  star() { tone(880, 0, 0.1, 0.14); tone(1320, 0.07, 0.2, 0.14); },
  good() { [523, 659, 784].forEach((f, i) => tone(f, i * 0.08, 0.22, 0.15)); },
  bad() { tone(220, 0, 0.14, 0.18); tone(165, 0.12, 0.22, 0.18); },
  fall() { [0, 0.22, 0.42].forEach((x, i) => knock(x, 500 + i * 120, 0.5 + i * 0.2)); knock(0.72, 420, 2.4); tone(95, 0.72, 0.2, 0.4, 'sine'); knock(0.86, 700, 0.9); },
  win() { [[523, 0], [523, 0.13], [523, 0.26], [784, 0.39], [659, 0.65], [784, 0.78], [1047, 0.91]].forEach(([f, x]) => { tone(f, x, 0.3, 0.13); tone(f / 2, x, 0.3, 0.08); }); [523, 659, 784, 1047].forEach((f) => tone(f, 1.04, 0.9, 0.07)); },
  lose() { [[392, 0], [349, 0.2], [330, 0.4], [392, 0.75]].forEach(([f, x]) => tone(f, x, 0.45, 0.1, 'sine')); },
};
export function play(k) {
  if (!on()) return;
  try { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); FX[k](); } catch (e) {}
}
