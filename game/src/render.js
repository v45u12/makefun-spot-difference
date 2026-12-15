// render.js — draws one panel (backdrop + elements) and the play layer on
// top of it: found rings, hint pulse, miss crosses, particles, keyboard ring.

import { W, H, paintBackdrop, drawElement } from './scenes.js';

export function drawPanel(ctx, theme, elements) {
  ctx.clearRect(0, 0, W, H);
  paintBackdrop(ctx, theme);
  // Paint back-to-front: sky things first (small y), ground things last.
  const sorted = [...elements].sort((a, b) => a.y - b.y);
  for (const el of sorted) drawElement(ctx, el);
}

export function drawFoundRing(ctx, spot, now) {
  const pop = Math.min(1, (now - spot.foundAt) / 260);
  const r = spot.r * (0.6 + 0.4 * pop) + Math.sin(pop * Math.PI) * 6;
  ctx.save();
  ctx.strokeStyle = '#2e8b7a';
  ctx.lineWidth = 4.5;
  ctx.shadowColor = 'rgba(255,255,255,.9)';
  ctx.shadowBlur = 6;
  ctx.beginPath(); ctx.arc(spot.x, spot.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(spot.x, spot.y, r + 3.4, 0, Math.PI * 2); ctx.stroke();
  // a small check badge at the ring's top-right
  const bx = spot.x + r * 0.72, by = spot.y - r * 0.72;
  ctx.fillStyle = '#2e8b7a';
  ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 4.6, by + 0.4); ctx.lineTo(bx - 1.2, by + 3.8); ctx.lineTo(bx + 4.8, by - 3.6);
  ctx.stroke();
  ctx.restore();
}

export function drawHintPulse(ctx, spot, now, startedAt) {
  const t = ((now - startedAt) % 900) / 900;
  ctx.save();
  ctx.strokeStyle = `rgba(242,179,61,${0.95 - t * 0.7})`;
  ctx.lineWidth = 5;
  ctx.setLineDash([10, 8]);
  ctx.lineDashOffset = -now / 28;
  ctx.beginPath(); ctx.arc(spot.x, spot.y, spot.r + 10 + t * 16, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

export function drawMiss(ctx, miss, now) {
  const age = now - miss.at;
  if (age > 650) return;
  const a = 1 - age / 650;
  ctx.save();
  ctx.strokeStyle = `rgba(192,57,43,${a})`;
  ctx.lineWidth = 5; ctx.lineCap = 'round';
  const r = 13;
  ctx.beginPath();
  ctx.moveTo(miss.x - r, miss.y - r); ctx.lineTo(miss.x + r, miss.y + r);
  ctx.moveTo(miss.x + r, miss.y - r); ctx.lineTo(miss.x - r, miss.y + r);
  ctx.stroke();
  ctx.restore();
}

export function spawnBurst(particles, x, y) {
  const colours = ['#f2b33d', '#e8762c', '#2e8b7a', '#e56b7f', '#ffd94d'];
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 2.6;
    particles.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.4,
      life: 620 + Math.random() * 380, born: performance.now(),
      r: 2.4 + Math.random() * 3.4, c: colours[i % colours.length],
    });
  }
}

export function drawParticles(ctx, particles, now) {
  for (const p of particles) {
    const age = now - p.born;
    if (age > p.life) continue;
    const t = age / 16.7;
    ctx.globalAlpha = 1 - age / p.life;
    ctx.fillStyle = p.c;
    ctx.beginPath();
    ctx.arc(p.x + p.vx * t, p.y + p.vy * t + 0.045 * t * t, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return particles.filter((p) => now - p.born <= p.life);
}

export function drawKeyboardRing(ctx, cursor, now) {
  ctx.save();
  ctx.strokeStyle = '#3a2a1c';
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 6]);
  ctx.lineDashOffset = -now / 40;
  ctx.beginPath(); ctx.arc(cursor.x, cursor.y, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath(); ctx.arc(cursor.x, cursor.y, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawFloatText(ctx, floats, now) {
  ctx.save();
  ctx.font = 'bold 21px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  for (const f of floats) {
    const age = now - f.at;
    if (age > 1100) continue;
    ctx.globalAlpha = 1 - age / 1100;
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,250,240,.95)';
    const y = f.y - age * 0.045;
    ctx.strokeText(f.text, f.x, y);
    ctx.fillStyle = f.c;
    ctx.fillText(f.text, f.x, y);
  }
  ctx.restore();
  return floats.filter((f) => now - f.at <= 1100);
}
