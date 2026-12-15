// game.js — Twin Town's rules and wiring: level flow, timer, score and
// combo, hints, mouse + keyboard marking, overlays, and the ?shot= poses
// the screenshots are taken from. Drawing lives in scenes.js/render.js,
// level data in levels.js, sound in audio.js.

import { W, H, hitCenter, hitRadius } from './scenes.js';
import { LEVELS, buildTwin } from './levels.js';
import {
  drawPanel, drawFoundRing, drawHintPulse, drawMiss,
  spawnBurst, drawParticles, drawKeyboardRing, drawFloatText,
} from './render.js';
import { sound } from './audio.js';

const $ = (id) => document.getElementById(id);
const canvasL = $('canvas-left'), canvasR = $('canvas-right');
const ctxL = canvasL.getContext('2d'), ctxR = canvasR.getContext('2d');

const state = {
  screen: 'menu',           // menu | playing | paused | cleared | failed
  levelIndex: 0,
  level: null, twin: [], spots: [],
  found: 0, score: 0, combo: 0, bestCombo: 0, misses: 0,
  timeLeft: 0, hintsLeft: 0, hintSpot: null, hintUntil: 0,
  particles: [], floats: [], missesFx: [],
  cursor: { x: W / 2, y: H / 2, panel: 'right', shown: false },
  stars: LEVELS.map(() => 0),
  lastTickSecond: -1,
  frozen: false,            // screenshot poses freeze the clock
};

function loadLevel(index) {
  state.levelIndex = index;
  state.level = LEVELS[index];
  const built = buildTwin(state.level, hitCenter, hitRadius);
  state.twin = built.twin;
  state.spots = built.spots;
  state.found = 0; state.combo = 0; state.bestCombo = 0; state.misses = 0;
  state.timeLeft = state.level.time;
  state.hintsLeft = state.level.hints;
  state.hintSpot = null;
  state.particles = []; state.floats = []; state.missesFx = [];
  state.lastTickSecond = -1;
  updateHud();
  setStatus(`Level ${index + 1}: ${state.level.name} — ${state.spots.length} differences hiding in the twin.`);
}

function remaining() { return state.spots.length - state.found; }

function updateHud() {
  $('level-name').textContent = state.level ? `${state.levelIndex + 1} · ${state.level.name}` : '—';
  $('found-count').textContent = `${state.found} / ${state.spots.length}`;
  $('found-pips').textContent = state.spots.map((s) => (s.found ? '●' : '○')).join(' ');
  const t = Math.max(0, Math.ceil(state.timeLeft));
  $('time-left').textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  $('time-fill').style.width = state.level ? `${(state.timeLeft / state.level.time) * 100}%` : '100%';
  $('hud-time').classList.toggle('danger', state.screen === 'playing' && state.timeLeft <= 15);
  $('score').textContent = state.score.toLocaleString('en-US');
  $('combo').textContent = state.combo >= 2 ? `🔥 combo ×${state.combo}` : '';
  $('hint-count').textContent = `(${state.hintsLeft})`;
  $('btn-hint').disabled = state.screen !== 'playing' || state.hintsLeft <= 0;
  $('stars').textContent = state.stars.map((s) => '★'.repeat(s) + '☆'.repeat(3 - s)).join('  ');
}
function setStatus(text) { $('status-text').textContent = text; }
let toastTimer = 0;
function toast(text) {
  const el = $('toast');
  el.textContent = text;
  el.classList.remove('hidden');
  el.style.opacity = '1';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.style.opacity = '0'; }, 1500);
}

// ---- marking differences ----

function markAt(x, y, panelEl) {
  if (state.screen !== 'playing') return;
  sound.unlock();
  const spot = state.spots.find(
    (s) => !s.found && Math.hypot(s.x - x, s.y - y) <= Math.max(s.r, 30),
  );
  const now = performance.now();
  if (spot) {
    spot.found = true;
    spot.foundAt = now;
    state.found++;
    state.combo++;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const gained = 100 + (state.combo - 1) * 25;
    state.score += gained;
    if (state.hintSpot === spot) state.hintSpot = null;
    spawnBurst(state.particles, spot.x, spot.y);
    state.floats.push({ x: spot.x, y: spot.y - spot.r - 8, text: `+${gained}`, c: '#2e8b7a', at: now });
    sound.find(state.combo);
    setStatus(remaining() === 0 ? 'That was the last one!' :
      `Found it! ${remaining()} difference${remaining() === 1 ? '' : 's'} still hiding.`);
    updateHud();
    if (remaining() === 0) clearLevel();
  } else {
    state.misses++;
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 3);
    state.missesFx.push({ x, y, at: now });
    state.floats.push({ x, y: y - 18, text: '−3s', c: '#c0392b', at: now });
    sound.miss();
    panelEl.classList.remove('shake');
    void panelEl.offsetWidth;
    panelEl.classList.add('shake');
    setStatus('Nothing different there — 3 seconds gone. Keep hunting!');
    updateHud();
    if (state.timeLeft <= 0) failLevel();
  }
}

function useHint() {
  if (state.screen !== 'playing' || state.hintsLeft <= 0) return;
  const open = state.spots.filter((s) => !s.found);
  if (!open.length) return;
  state.hintsLeft--;
  state.score = Math.max(0, state.score - 50);
  state.hintSpot = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = performance.now() + 2600;
  sound.hint();
  setStatus('The dashed ring is circling one difference… (−50 points)');
  updateHud();
}

function clearLevel() {
  state.screen = 'cleared';
  const timeBonus = Math.ceil(state.timeLeft) * 5;
  state.score += timeBonus;
  const accuracy = state.found / Math.max(1, state.found + state.misses);
  const stars = 1 + (state.misses <= 2 ? 1 : 0) + (state.timeLeft > state.level.time * 0.3 && accuracy > 0.7 ? 1 : 0);
  state.stars[state.levelIndex] = Math.max(state.stars[state.levelIndex], stars);
  sound.win();
  for (let i = 0; i < 3; i++)
    spawnBurst(state.particles, 120 + i * 160, 140 + (i % 2) * 60);
  showOverlay({
    title: `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}  ${state.level.name} cleared!`,
    text: `All ${state.spots.length} differences found with ${Math.ceil(state.timeLeft)}s to spare ` +
      `(time bonus +${timeBonus}). Best combo ×${Math.max(1, state.bestCombo)}, ` +
      `${state.misses} wrong click${state.misses === 1 ? '' : 's'}. Score ${state.score.toLocaleString('en-US')}.`,
    play: false, next: state.levelIndex < LEVELS.length - 1, replay: true,
  });
  updateHud();
}

function failLevel() {
  state.screen = 'failed';
  sound.lose();
  showOverlay({
    title: '⏰ Time up!',
    text: `${remaining()} difference${remaining() === 1 ? ' was' : 's were'} still hiding in ${state.level.name}. ` +
      'The rings show what you found — have another go, the twin keeps the same secrets.',
    play: false, next: false, replay: true,
  });
  updateHud();
}

// ---- overlays and level map ----

function buildLevelMap() {
  const map = $('level-map');
  map.innerHTML = '';
  LEVELS.forEach((level, i) => {
    const chip = document.createElement('button');
    chip.className = 'level-chip' + (i === state.levelIndex ? ' current' : '');
    chip.innerHTML = `<span class="chip-icon">${level.icon}</span>${i + 1}. ${level.name}` +
      `<span class="chip-stars">${'★'.repeat(state.stars[i])}</span>` +
      `<span>${level.diffs.length} diffs · ${level.time}s</span>`;
    chip.addEventListener('click', () => { sound.click(); startLevel(i); });
    map.appendChild(chip);
  });
}

function showOverlay({ title, text, play, next, replay }) {
  $('overlay-title').textContent = title;
  $('overlay-text').textContent = text;
  $('btn-play').classList.toggle('hidden', !play);
  $('btn-next').classList.toggle('hidden', !next);
  $('btn-replay').classList.toggle('hidden', !replay);
  buildLevelMap();
  $('overlay').classList.remove('hidden');
}
function hideOverlay() { $('overlay').classList.add('hidden'); }

function startLevel(index) {
  loadLevel(index);
  state.screen = 'playing';
  hideOverlay();
  sound.unlock();
  updateHud();
}

function showMenu() {
  state.screen = 'menu';
  loadLevel(state.levelIndex);
  showOverlay({
    title: '🐱 Twin Town',
    text: 'Every picture in town has a twin — and the twins are never quite identical. ' +
      'Spot every difference before the clock runs out, across six scenes from Meadow Market to the Desert Oasis.',
    play: true, next: false, replay: false,
  });
}

// ---- input ----

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}
for (const [canvas, panel] of [[canvasL, $('panel-left')], [canvasR, $('panel-right')]]) {
  canvas.addEventListener('pointerdown', (event) => {
    const p = panelPoint(canvas, event);
    state.cursor = { ...p, panel: canvas === canvasL ? 'left' : 'right', shown: false };
    markAt(p.x, p.y, panel);
  });
  // A soft magnifier ring follows the mouse so hunting feels precise;
  // it mirrors onto the other panel, which is how players compare twins.
  canvas.addEventListener('pointermove', (event) => {
    const p = panelPoint(canvas, event);
    state.hover = { ...p, panel: canvas === canvasL ? 'left' : 'right' };
  });
  canvas.addEventListener('pointerleave', () => { state.hover = null; });
}

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
  if (key === 'h') useHint();
  else if (key === 'm') toggleSound();
  else if (key === 'r' && state.screen !== 'menu') startLevel(state.levelIndex);
  else if (key === 'p' || key === 'escape') togglePause();
  else if (key >= '1' && key <= String(LEVELS.length)) startLevel(Number(key) - 1);
  else if (key.startsWith('arrow')) {
    const step = event.shiftKey ? 42 : 16;
    if (key === 'arrowleft') state.cursor.x -= step;
    if (key === 'arrowright') state.cursor.x += step;
    if (key === 'arrowup') state.cursor.y -= step;
    if (key === 'arrowdown') state.cursor.y += step;
    state.cursor.x = Math.max(10, Math.min(W - 10, state.cursor.x));
    state.cursor.y = Math.max(10, Math.min(H - 10, state.cursor.y));
    state.cursor.shown = true;
  } else if (key === 'enter' || key === ' ') {
    if (state.screen === 'playing' && state.cursor.shown)
      markAt(state.cursor.x, state.cursor.y, state.cursor.panel === 'left' ? $('panel-left') : $('panel-right'));
    else if (state.screen === 'menu') startLevel(state.levelIndex);
  }
});

function togglePause() {
  if (state.screen === 'playing') {
    state.screen = 'paused';
    showOverlay({
      title: '⏸ Paused', text: 'The twins wait patiently. Press P or Play to keep hunting.',
      play: true, next: false, replay: true,
    });
    $('btn-play').textContent = '▶ Resume';
  } else if (state.screen === 'paused') {
    state.screen = 'playing';
    $('btn-play').textContent = '▶ Play';
    hideOverlay();
  }
  updateHud();
}
function toggleSound() {
  $('btn-sound').textContent = sound.toggleMute() ? '🔇' : '🔊';
}

$('btn-play').addEventListener('click', () => {
  if (state.screen === 'paused') togglePause();
  else startLevel(state.levelIndex);
});
$('btn-next').addEventListener('click', () => startLevel(state.levelIndex + 1));
$('btn-replay').addEventListener('click', () => startLevel(state.levelIndex));
$('btn-hint').addEventListener('click', useHint);
$('btn-pause').addEventListener('click', togglePause);
$('btn-sound').addEventListener('click', toggleSound);
$('btn-restart').addEventListener('click', () => { if (state.screen !== 'menu') startLevel(state.levelIndex); });

// ---- main loop ----

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.screen === 'playing' && !state.frozen) {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec !== state.lastTickSecond) {
      state.lastTickSecond = sec;
      if (sec <= 10 && sec > 0) sound.tick();
      updateHud();
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; updateHud(); failLevel(); }
  }
  drawPanel(ctxL, state.level.theme, state.level.elements);
  drawPanel(ctxR, state.level.theme, state.twin);
  for (const ctx of [ctxL, ctxR]) {
    for (const spot of state.spots) if (spot.found) drawFoundRing(ctx, spot, now);
    if (state.hintSpot && now < state.hintUntil) drawHintPulse(ctx, state.hintSpot, now, state.hintUntil - 2600);
    for (const miss of state.missesFx) drawMiss(ctx, miss, now);
    if (state.cursor.shown && state.screen === 'playing' &&
        ((ctx === ctxL) === (state.cursor.panel === 'left'))) drawKeyboardRing(ctx, state.cursor, now);
    if (state.hover && state.screen === 'playing') {
      ctx.save();
      ctx.strokeStyle = (ctx === ctxL) === (state.hover.panel === 'left')
        ? 'rgba(58,42,28,.75)' : 'rgba(58,42,28,.35)';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(state.hover.x, state.hover.y, 30, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  }
  state.particles = drawParticles(ctxR, state.particles, now);
  drawParticles(ctxL, state.particles, now);
  state.floats = drawFloatText(ctxR, state.floats, now);
  drawFloatText(ctxL, state.floats, now);
  state.missesFx = state.missesFx.filter((m) => now - m.at <= 650);
  requestAnimationFrame(frame);
}

// ---- screenshot poses (?shot=cover|play|hint|win) ----
// Deterministic mid-game states so the entry's screenshots show the real
// game: markers on found differences, several still unfound, counter live.

function pose(name) {
  state.frozen = true;
  const findFirst = (n) => {
    state.spots.slice(0, n).forEach((spot, i) => {
      spot.found = true;
      spot.foundAt = performance.now() - 2000 - i * 400;
    });
    state.found = n;
  };
  if (name === 'cover') {
    loadLevel(0); findFirst(3);
    state.score = 375; state.combo = 3; state.timeLeft = 96;
    state.screen = 'playing'; hideOverlay();
    setStatus('Found it! 3 differences still hiding.');
  } else if (name === 'play') {
    loadLevel(3); findFirst(4);
    state.score = 1180; state.combo = 2; state.timeLeft = 74; state.hintsLeft = 1;
    state.screen = 'playing'; hideOverlay();
    setStatus('Found it! 5 differences still hiding.');
  } else if (name === 'hint') {
    loadLevel(1); findFirst(3);
    state.score = 640; state.timeLeft = 58; state.hintsLeft = 2;
    state.screen = 'playing'; hideOverlay();
    state.hintSpot = state.spots[3];
    state.hintUntil = performance.now() + 60000;
    setStatus('The dashed ring is circling one difference… (−50 points)');
  } else if (name === 'win') {
    loadLevel(4); findFirst(state.spots.length);
    state.score = 2140; state.timeLeft = 63;
    state.stars = [3, 3, 2, 2, 3, 0];
    state.screen = 'cleared';
    showOverlay({
      title: '★★★  Snow Village cleared!',
      text: 'All 10 differences found with 63s to spare (time bonus +315). Best combo ×6, 1 wrong click. Score 2,140.',
      play: false, next: true, replay: true,
    });
  }
  updateHud();
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) pose(shot); else showMenu();
requestAnimationFrame(frame);
