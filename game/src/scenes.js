// scenes.js — every picture in Twin Town is drawn here, element by element,
// with plain canvas paths. A level is a list of elements; the twin panel is
// the same list with a few elements changed (see diffs in game.js).
// Each painter takes (ctx, el) where el = {x, y, s, c, c2, flip, v}:
// x/y is the element's ground point, s its size, c/c2 its colours,
// flip mirrors it, v is a small variant number (pattern, pose, count).

export const W = 560;
export const H = 420;

function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}
function circle(ctx, x, y, r, color) { ellipse(ctx, x, y, r, r, color); }
function rect(ctx, x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }
function tri(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath(); ctx.fill();
}
function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}
function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

// ---- sky and backdrop painters (one per theme, drawn behind elements) ----

export function paintBackdrop(ctx, theme) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  const stops = {
    meadow: ['#aee3f5', '#e8f9e3'],
    harbor: ['#ffd9a0', '#fff3d6'],
    forest: ['#b7e4c7', '#eef7dc'],
    festival: ['#2b2a5e', '#6b4a8f'],
    snow: ['#cfe8f7', '#f4fbff'],
    desert: ['#ffd9a3', '#fff0d0'],
  }[theme];
  sky.addColorStop(0, stops[0]); sky.addColorStop(1, stops[1]);
  rect(ctx, 0, 0, W, H, sky);

  if (theme === 'meadow') {
    ellipse(ctx, 90, 430, 340, 130, '#8fd07a');
    ellipse(ctx, 480, 445, 360, 140, '#74bd63');
    rect(ctx, 0, 372, W, 48, '#6db35c');
  } else if (theme === 'harbor') {
    rect(ctx, 0, 268, W, 152, '#4aa3c7');
    for (let i = 0; i < 26; i++) {
      const y = 282 + (i % 6) * 22, x = (i * 67) % W;
      line(ctx, x, y, x + 34, y, 'rgba(255,255,255,.55)', 3);
    }
    rect(ctx, 0, 356, W, 64, '#c98d5f');
    for (let x = 0; x < W; x += 46) line(ctx, x, 356, x, 420, '#b57a4e', 3);
  } else if (theme === 'forest') {
    ellipse(ctx, 60, 440, 380, 150, '#5da86b');
    ellipse(ctx, 520, 450, 380, 160, '#4c9459');
    rect(ctx, 0, 378, W, 42, '#47854f');
  } else if (theme === 'festival') {
    for (let i = 0; i < 70; i++) {
      const x = (i * 83) % W, y = (i * 47) % 210;
      circle(ctx, x, y, i % 5 === 0 ? 2.2 : 1.3, 'rgba(255,255,255,.85)');
    }
    ellipse(ctx, 280, 470, 460, 150, '#3d3566');
    rect(ctx, 0, 380, W, 40, '#352e59');
  } else if (theme === 'snow') {
    ellipse(ctx, 80, 440, 360, 130, '#ffffff');
    ellipse(ctx, 490, 450, 380, 140, '#eef6fc');
    rect(ctx, 0, 376, W, 44, '#f7fcff');
    for (let i = 0; i < 46; i++) circle(ctx, (i * 71) % W, (i * 53) % 330, 2.4, 'rgba(255,255,255,.9)');
  } else if (theme === 'desert') {
    ellipse(ctx, 60, 450, 400, 150, '#f2c078');
    ellipse(ctx, 520, 460, 420, 160, '#eab266');
    rect(ctx, 0, 382, W, 38, '#e5a856');
    ellipse(ctx, 430, 398, 120, 20, '#57b8c9');
    ellipse(ctx, 430, 396, 96, 14, '#7fd0dd');
  }
}

// ---- element painters ----

const painters = {
  sun(ctx, el) {
    const { x, y, s } = el;
    ctx.save(); ctx.translate(x, y);
    ctx.strokeStyle = el.c2; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * s * 0.72, Math.sin(a) * s * 0.72);
      ctx.lineTo(Math.cos(a) * s, Math.sin(a) * s);
      ctx.stroke();
    }
    circle(ctx, 0, 0, s * 0.62, el.c);
    circle(ctx, -s * 0.2, -s * 0.08, s * 0.07, '#8a5a1d');
    circle(ctx, s * 0.2, -s * 0.08, s * 0.07, '#8a5a1d');
    ctx.strokeStyle = '#8a5a1d'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, s * 0.08, s * 0.3, 0.25, Math.PI - 0.25); ctx.stroke();
    ctx.restore();
  },
  moon(ctx, el) {
    circle(ctx, el.x, el.y, el.s * 0.6, el.c);
    circle(ctx, el.x + el.s * 0.34, el.y - el.s * 0.18, el.s * 0.5, el.c2);
    circle(ctx, el.x - el.s * 0.28, el.y + el.s * 0.2, el.s * 0.09, 'rgba(0,0,0,.12)');
  },
  cloud(ctx, el) {
    const { x, y, s } = el;
    ellipse(ctx, x, y, s * 0.62, s * 0.34, el.c);
    ellipse(ctx, x - s * 0.4, y + s * 0.08, s * 0.42, s * 0.26, el.c);
    ellipse(ctx, x + s * 0.42, y + s * 0.08, s * 0.46, s * 0.28, el.c);
    ellipse(ctx, x + s * 0.05, y - s * 0.22, s * 0.4, s * 0.3, el.c);
  },
  bird(ctx, el) {
    const { x, y, s } = el, f = el.flip ? -1 : 1;
    ctx.strokeStyle = el.c; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x - s * 0.32 * f, y, s * 0.34, Math.PI * 1.15, Math.PI * 1.95);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + s * 0.32 * f, y, s * 0.34, Math.PI * 1.05, Math.PI * 1.85);
    ctx.stroke();
  },
  house(ctx, el) {
    const { x, y, s } = el;
    rect(ctx, x - s * 0.5, y - s * 0.72, s, s * 0.72, el.c);
    tri(ctx, x - s * 0.62, y - s * 0.7, x + s * 0.62, y - s * 0.7, x, y - s * 1.22, el.c2);
    roundRect(ctx, x - s * 0.13, y - s * 0.44, s * 0.26, s * 0.44, 4, '#7a4a2b');
    circle(ctx, x + s * 0.06, y - s * 0.22, 2.6, '#f2b33d');
    for (const dx of [-0.34, 0.34]) {
      rect(ctx, x + dx * s - s * 0.11, y - s * 0.58, s * 0.22, s * 0.22, '#fff3b0');
      line(ctx, x + dx * s, y - s * 0.58, x + dx * s, y - s * 0.36, '#7a4a2b', 2);
      line(ctx, x + dx * s - s * 0.11, y - s * 0.47, x + dx * s + s * 0.11, y - s * 0.47, '#7a4a2b', 2);
    }
    if (el.v % 2 === 0) { // chimney with a curl of smoke
      rect(ctx, x + s * 0.3, y - s * 1.18, s * 0.16, s * 0.34, '#9c6b4f');
      ellipse(ctx, x + s * 0.42, y - s * 1.34, s * 0.13, s * 0.09, 'rgba(255,255,255,.85)');
      ellipse(ctx, x + s * 0.56, y - s * 1.5, s * 0.17, s * 0.11, 'rgba(255,255,255,.7)');
    }
  },
  tree(ctx, el) {
    const { x, y, s } = el;
    rect(ctx, x - s * 0.07, y - s * 0.55, s * 0.14, s * 0.55, '#7a4a2b');
    circle(ctx, x, y - s * 0.92, s * 0.46, el.c);
    circle(ctx, x - s * 0.36, y - s * 0.68, s * 0.32, el.c);
    circle(ctx, x + s * 0.36, y - s * 0.68, s * 0.32, el.c);
    if (el.v % 2 === 0) for (let i = 0; i < 6; i++) {
      circle(ctx, x + Math.cos(i * 2.4) * s * 0.34, y - s * 0.85 + Math.sin(i * 2.4) * s * 0.3, s * 0.07, el.c2);
    }
  },
  pine(ctx, el) {
    const { x, y, s } = el;
    rect(ctx, x - s * 0.06, y - s * 0.3, s * 0.12, s * 0.3, '#6b4226');
    for (let i = 0; i < 3; i++) {
      const w = s * (0.52 - i * 0.13), top = y - s * (0.32 + i * 0.34);
      tri(ctx, x - w, top, x + w, top, x, top - s * 0.52, el.c);
    }
    if (el.v % 2 === 1) circle(ctx, x, y - s * 1.42, s * 0.07, el.c2); // star bauble
  },
  cat(ctx, el) {
    // The town's orange tabbies: sitting, tail curled, stripes on the back.
    const { x, y, s } = el, f = el.flip ? -1 : 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
    ctx.strokeStyle = el.c; ctx.lineWidth = s * 0.16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(s * 0.34, -s * 0.16, s * 0.3, Math.PI * 0.9, Math.PI * 1.9); ctx.stroke();
    ellipse(ctx, 0, -s * 0.34, s * 0.42, s * 0.4, el.c);            // body
    ellipse(ctx, 0, -s * 0.26, s * 0.26, s * 0.3, '#fff3e0');       // belly
    circle(ctx, 0, -s * 0.86, s * 0.34, el.c);                      // head
    tri(ctx, -s * 0.3, -s * 1.02, -s * 0.08, -s * 1.08, -s * 0.26, -s * 1.3, el.c); // ears
    tri(ctx, s * 0.3, -s * 1.02, s * 0.08, -s * 1.08, s * 0.26, -s * 1.3, el.c);
    tri(ctx, -s * 0.24, -s * 1.06, -s * 0.13, -s * 1.09, -s * 0.22, -s * 1.2, '#f6b8c1');
    tri(ctx, s * 0.24, -s * 1.06, s * 0.13, -s * 1.09, s * 0.22, -s * 1.2, '#f6b8c1');
    ctx.strokeStyle = el.c2; ctx.lineWidth = s * 0.07;              // tabby stripes
    for (const dy of [-1.12, -1.02]) {
      ctx.beginPath(); ctx.moveTo(-s * 0.1, s * dy); ctx.lineTo(s * 0.1, s * dy); ctx.stroke();
    }
    for (const dx of [-0.34, 0.34]) {
      ctx.beginPath(); ctx.moveTo(s * dx, -s * 0.52); ctx.lineTo(s * dx * 0.8, -s * 0.34); ctx.stroke();
    }
    if (el.v % 3 === 0) { // sleepy closed eyes
      ctx.strokeStyle = '#4a2f1d'; ctx.lineWidth = 2.4;
      for (const dx of [-0.14, 0.14]) {
        ctx.beginPath(); ctx.arc(s * dx, -s * 0.88, s * 0.07, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
      }
    } else {
      circle(ctx, -s * 0.14, -s * 0.88, s * 0.055, '#33241a');
      circle(ctx, s * 0.14, -s * 0.88, s * 0.055, '#33241a');
    }
    tri(ctx, -s * 0.05, -s * 0.76, s * 0.05, -s * 0.76, 0, -s * 0.69, '#e56b7f'); // nose
    ctx.strokeStyle = 'rgba(74,47,29,.7)'; ctx.lineWidth = 1.6;    // whiskers
    for (const side of [-1, 1]) for (const dy of [-0.74, -0.68]) {
      ctx.beginPath(); ctx.moveTo(side * s * 0.16, s * dy);
      ctx.lineTo(side * s * 0.44, s * (dy - 0.03)); ctx.stroke();
    }
    ellipse(ctx, -s * 0.2, -s * 0.03, s * 0.16, s * 0.07, el.c);   // paws
    ellipse(ctx, s * 0.2, -s * 0.03, s * 0.16, s * 0.07, el.c);
    ctx.restore();
  },
  flower(ctx, el) {
    const { x, y, s } = el;
    line(ctx, x, y, x, y - s * 0.7, '#3f8f4f', 3);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ellipse(ctx, x + Math.cos(a) * s * 0.24, y - s * 0.82 + Math.sin(a) * s * 0.24, s * 0.2, s * 0.2, el.c);
    }
    circle(ctx, x, y - s * 0.82, s * 0.16, el.c2);
  },
  mushroom(ctx, el) {
    const { x, y, s } = el;
    roundRect(ctx, x - s * 0.16, y - s * 0.5, s * 0.32, s * 0.5, 6, '#fff3e0');
    ctx.fillStyle = el.c;
    ctx.beginPath(); ctx.arc(x, y - s * 0.48, s * 0.52, Math.PI, 0); ctx.fill();
    for (const [dx, dy] of [[-0.26, -0.72], [0.05, -0.88], [0.3, -0.66]])
      circle(ctx, x + dx * s, y + dy * s, s * 0.09, '#ffffff');
  },
  fence(ctx, el) {
    const { x, y, s } = el;
    for (let i = -2; i <= 2; i++) {
      const px = x + i * s * 0.34;
      rect(ctx, px - s * 0.07, y - s * 0.62, s * 0.14, s * 0.62, el.c);
      tri(ctx, px - s * 0.07, y - s * 0.62, px + s * 0.07, y - s * 0.62, px, y - s * 0.76, el.c);
    }
    rect(ctx, x - s * 0.85, y - s * 0.48, s * 1.7, s * 0.1, el.c2);
    rect(ctx, x - s * 0.85, y - s * 0.24, s * 1.7, s * 0.1, el.c2);
  },
  sign(ctx, el) {
    const { x, y, s } = el, f = el.flip ? -1 : 1;
    rect(ctx, x - 3, y - s * 0.9, 6, s * 0.9, '#7a4a2b');
    roundRect(ctx, x - s * 0.1, y - s * 1.05, s * 0.85 * f, s * 0.34, 5, el.c);
    circle(ctx, x + s * 0.3 * f, y - s * 0.88, s * 0.1, el.c2);
  },
  balloon(ctx, el) {
    const { x, y, s } = el;
    ctx.strokeStyle = 'rgba(58,42,28,.6)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + s * 0.2, y - s * 0.6, x, y - s * 1.15); ctx.stroke();
    ellipse(ctx, x, y - s * 1.62, s * 0.44, s * 0.52, el.c);
    ellipse(ctx, x - s * 0.16, y - s * 1.82, s * 0.13, s * 0.2, 'rgba(255,255,255,.55)');
    tri(ctx, x - s * 0.09, y - s * 1.12, x + s * 0.09, y - s * 1.12, x, y - s * 0.98, el.c2);
  },
  kite(ctx, el) {
    const { x, y, s } = el;
    tri(ctx, x, y - s * 0.7, x + s * 0.45, y, x, y, el.c);
    tri(ctx, x, y - s * 0.7, x - s * 0.45, y, x, y, el.c2);
    tri(ctx, x, y, x + s * 0.45, y, x, y + s * 0.8, el.c2);
    tri(ctx, x, y, x - s * 0.45, y, x, y + s * 0.8, el.c);
    ctx.strokeStyle = 'rgba(58,42,28,.55)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(x, y + s * 0.8);
    ctx.quadraticCurveTo(x - s * 0.4, y + s * 1.4, x + s * 0.1, y + s * 1.9); ctx.stroke();
  },
  boat(ctx, el) {
    const { x, y, s } = el, f = el.flip ? -1 : 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
    ctx.fillStyle = el.c;
    ctx.beginPath();
    ctx.moveTo(-s * 0.7, -s * 0.28); ctx.lineTo(s * 0.7, -s * 0.28);
    ctx.lineTo(s * 0.48, s * 0.14); ctx.lineTo(-s * 0.48, s * 0.14);
    ctx.closePath(); ctx.fill();
    rect(ctx, -s * 0.7, -s * 0.36, s * 1.4, s * 0.1, el.c2);
    line(ctx, 0, -s * 0.3, 0, -s * 1.5, '#7a4a2b', 4);
    tri(ctx, s * 0.06, -s * 1.48, s * 0.06, -s * 0.42, s * 0.58, -s * 0.42, '#fff7ea');
    tri(ctx, -s * 0.06, -s * 1.34, -s * 0.06, -s * 0.42, -s * 0.46, -s * 0.42, el.c2);
    tri(ctx, 0, -s * 1.5, s * 0.34, -s * 1.4, 0, -s * 1.3, '#e56b7f');
    ctx.restore();
  },
  lighthouse(ctx, el) {
    const { x, y, s } = el;
    for (let i = 0; i < 4; i++) {
      const w = s * (0.34 - i * 0.035), top = y - s * (i + 1) * 0.42;
      ctx.fillStyle = i % 2 ? el.c2 : el.c;
      ctx.beginPath();
      ctx.moveTo(x - w, y - s * i * 0.42); ctx.lineTo(x + w, y - s * i * 0.42);
      ctx.lineTo(x + w * 0.9, top); ctx.lineTo(x - w * 0.9, top);
      ctx.closePath(); ctx.fill();
    }
    rect(ctx, x - s * 0.24, y - s * 1.98, s * 0.48, s * 0.3, '#fff3b0');
    tri(ctx, x - s * 0.34, y - s * 1.98, x + s * 0.34, y - s * 1.98, x, y - s * 2.34, '#c0392b');
    if (el.v % 2 === 0) {
      ctx.fillStyle = 'rgba(255,240,170,.4)';
      ctx.beginPath();
      ctx.moveTo(x + s * 0.2, y - s * 1.84); ctx.lineTo(x + s * 2.2, y - s * 2.3);
      ctx.lineTo(x + s * 2.2, y - s * 1.3); ctx.closePath(); ctx.fill();
    }
  },
  barrel(ctx, el) {
    const { x, y, s } = el;
    roundRect(ctx, x - s * 0.32, y - s * 0.78, s * 0.64, s * 0.78, 8, el.c);
    rect(ctx, x - s * 0.32, y - s * 0.62, s * 0.64, s * 0.09, el.c2);
    rect(ctx, x - s * 0.32, y - s * 0.24, s * 0.64, s * 0.09, el.c2);
    ellipse(ctx, x, y - s * 0.78, s * 0.32, s * 0.09, el.c2);
  },
  tent(ctx, el) {
    const { x, y, s } = el;
    tri(ctx, x - s * 0.85, y, x + s * 0.85, y, x, y - s * 1.05, el.c);
    tri(ctx, x - s * 0.3, y, x + s * 0.3, y, x, y - s * 0.62, '#4a3524');
    line(ctx, x, y - s * 1.05, x, y - s * 1.3, '#7a4a2b', 3);
    tri(ctx, x, y - s * 1.3, x + s * 0.34, y - s * 1.2, x, y - s * 1.1, el.c2);
  },
  campfire(ctx, el) {
    const { x, y, s } = el;
    for (const a of [-0.5, 0.5]) line(ctx, x - s * 0.4, y, x + s * 0.4 * Math.sign(a), y - s * 0.16, '#7a4a2b', 7);
    ellipse(ctx, x, y - s * 0.42, s * 0.3, s * 0.46, '#f2762e');
    ellipse(ctx, x, y - s * 0.34, s * 0.19, s * 0.32, '#f6a93b');
    ellipse(ctx, x, y - s * 0.24, s * 0.1, s * 0.18, '#ffe08a');
    for (let i = 0; i < 5; i++) circle(ctx, x + Math.cos(i * 1.7) * s * 0.42, y - s * (0.7 + (i % 3) * 0.22), 2.4, '#f6a93b');
  },
  lantern(ctx, el) {
    const { x, y, s } = el;
    line(ctx, x, y - s * 1.15, x, y - s * 0.86, 'rgba(255,255,255,.7)', 2);
    ellipse(ctx, x, y - s * 0.48, s * 0.4, s * 0.42, el.c);
    ellipse(ctx, x, y - s * 0.48, s * 0.22, s * 0.42, 'rgba(255,255,255,.28)');
    rect(ctx, x - s * 0.16, y - s * 0.94, s * 0.32, s * 0.1, '#8a5a1d');
    rect(ctx, x - s * 0.16, y - s * 0.12, s * 0.32, s * 0.1, '#8a5a1d');
    line(ctx, x, y - s * 0.02, x, y + s * 0.22, el.c2, 3);
  },
  snowman(ctx, el) {
    const { x, y, s } = el;
    circle(ctx, x, y - s * 0.34, s * 0.42, '#ffffff');
    circle(ctx, x, y - s * 0.94, s * 0.3, '#ffffff');
    circle(ctx, x - s * 0.1, y - s * 1.0, 3, '#33241a');
    circle(ctx, x + s * 0.1, y - s * 1.0, 3, '#33241a');
    tri(ctx, x, y - s * 0.94, x + s * 0.34, y - s * 0.88, x, y - s * 0.84, '#f2762e');
    rect(ctx, x - s * 0.3, y - s * 0.78, s * 0.6, s * 0.14, el.c); // scarf
    rect(ctx, x + s * 0.14, y - s * 0.78, s * 0.16, s * 0.4, el.c);
    circle(ctx, x, y - s * 0.42, 3.4, '#33241a');
    circle(ctx, x, y - s * 0.24, 3.4, '#33241a');
    line(ctx, x - s * 0.36, y - s * 0.55, x - s * 0.78, y - s * 0.92, '#7a4a2b', 4);
    line(ctx, x + s * 0.36, y - s * 0.55, x + s * 0.78, y - s * 0.92, '#7a4a2b', 4);
    if (el.v % 2 === 0) { // top hat
      rect(ctx, x - s * 0.34, y - s * 1.28, s * 0.68, s * 0.08, '#3a3a4a');
      rect(ctx, x - s * 0.22, y - s * 1.62, s * 0.44, s * 0.36, '#3a3a4a');
      rect(ctx, x - s * 0.22, y - s * 1.38, s * 0.44, s * 0.1, el.c2);
    }
  },
  cactus(ctx, el) {
    const { x, y, s } = el;
    roundRect(ctx, x - s * 0.16, y - s * 1.25, s * 0.32, s * 1.25, s * 0.16, el.c);
    roundRect(ctx, x - s * 0.52, y - s * 0.95, s * 0.24, s * 0.55, s * 0.12, el.c);
    roundRect(ctx, x - s * 0.52, y - s * 0.62, s * 0.4, s * 0.22, s * 0.11, el.c);
    roundRect(ctx, x + s * 0.3, y - s * 1.08, s * 0.24, s * 0.62, s * 0.12, el.c);
    roundRect(ctx, x + s * 0.08, y - s * 0.68, s * 0.4, s * 0.22, s * 0.11, el.c);
    if (el.v % 2 === 0) circle(ctx, x, y - s * 1.34, s * 0.13, el.c2); // blossom
  },
  umbrella(ctx, el) {
    const { x, y, s } = el;
    line(ctx, x, y, x, y - s * 1.05, '#7a4a2b', 4);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 ? el.c2 : el.c;
      ctx.beginPath();
      ctx.moveTo(x, y - s * 1.28);
      ctx.arc(x, y - s * 1.02, s * 0.78, Math.PI + (i / 4) * Math.PI, Math.PI + ((i + 1) / 4) * Math.PI);
      ctx.closePath(); ctx.fill();
    }
  },
  fish(ctx, el) {
    const { x, y, s } = el, f = el.flip ? -1 : 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
    ellipse(ctx, 0, 0, s * 0.5, s * 0.26, el.c);
    tri(ctx, -s * 0.42, 0, -s * 0.78, -s * 0.3, -s * 0.78, s * 0.3, el.c2);
    circle(ctx, s * 0.28, -s * 0.06, s * 0.06, '#33241a');
    ctx.strokeStyle = el.c2; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(s * 0.12, 0, s * 0.2, -1.1, 1.1); ctx.stroke();
    ctx.restore();
  },
  stall(ctx, el) {
    const { x, y, s } = el;
    rect(ctx, x - s * 0.62, y - s * 0.55, s * 1.24, s * 0.55, '#a9744f');
    for (let i = 0; i < 5; i++)
      rect(ctx, x - s * 0.72 + i * s * 0.29, y - s * 1.02, s * 0.29, s * 0.3, i % 2 ? '#fff7ea' : el.c);
    line(ctx, x - s * 0.6, y - s * 0.72, x - s * 0.6, y, '#7a4a2b', 5);
    line(ctx, x + s * 0.6, y - s * 0.72, x + s * 0.6, y, '#7a4a2b', 5);
    for (let i = 0; i < 4; i++) circle(ctx, x - s * 0.42 + i * s * 0.28, y - s * 0.62, s * 0.11, el.c2);
  },
  gift(ctx, el) {
    const { x, y, s } = el;
    rect(ctx, x - s * 0.36, y - s * 0.62, s * 0.72, s * 0.62, el.c);
    rect(ctx, x - s * 0.42, y - s * 0.78, s * 0.84, s * 0.18, el.c2);
    rect(ctx, x - s * 0.07, y - s * 0.78, s * 0.14, s * 0.78, el.c2);
    ellipse(ctx, x - s * 0.14, y - s * 0.92, s * 0.16, s * 0.1, el.c2);
    ellipse(ctx, x + s * 0.14, y - s * 0.92, s * 0.16, s * 0.1, el.c2);
  },
  star(ctx, el) {
    const { x, y, s } = el;
    ctx.fillStyle = el.c;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? s * 0.42 : s, a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  },
};

export function drawElement(ctx, el) {
  const painter = painters[el.type];
  if (painter) painter(ctx, el);
}

// Hit radius per element type, as a multiple of its size s.
export function hitRadius(el) {
  const big = { house: 0.58, lighthouse: 0.5, stall: 0.66, tent: 0.68, boat: 0.66, tree: 0.72, pine: 0.68 };
  return el.s * (big[el.type] ?? 0.62) + 8;
}
export function hitCenter(el) {
  const lift = { house: 0.62, tree: 0.8, pine: 0.75, cat: 0.62, lighthouse: 1.1, balloon: 1.5,
    lantern: 0.55, snowman: 0.7, cactus: 0.65, umbrella: 0.85, stall: 0.6, tent: 0.45, boat: 0.6 };
  return { x: el.x, y: el.y - el.s * (lift[el.type] ?? 0.45) };
}
