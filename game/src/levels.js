// levels.js — the six Twin Town scenes. Each level lists its elements once;
// `diffs` says how the twin panel changes a few of them. Diff kinds:
//   color   {i, c, c2}   repaint element i
//   missing {i}          element i is gone in the twin
//   extra   {el}         an element that exists only in the twin
//   move    {i, dx, dy}  element i shifted
//   flip    {i}          element i mirrored
//   variant {i}          element i drawn with its other variant (hat, fruit…)
//   size    {i, k}       element i scaled by k
// Difficulty rises by scene density and diff count, and diffs get subtler:
// early levels swap whole colours, later ones flip a cat or move a lantern.

const CAT = '#f08c3c', CAT_DARK = '#c96a24';

export const LEVELS = [
  {
    name: 'Meadow Market', icon: '🌻', theme: 'meadow', time: 150, hints: 3,
    elements: [
      { type: 'sun', x: 492, y: 62, s: 46, c: '#ffd94d', c2: '#f2a93b' },
      { type: 'cloud', x: 110, y: 58, s: 52, c: '#ffffff' },
      { type: 'cloud', x: 330, y: 42, s: 40, c: '#ffffff' },
      { type: 'bird', x: 215, y: 84, s: 22, c: '#4a6b8a' },
      { type: 'bird', x: 262, y: 62, s: 17, c: '#4a6b8a', flip: true },
      { type: 'house', x: 96, y: 330, s: 118, c: '#ffe3c2', c2: '#c9553e', v: 0 },
      { type: 'house', x: 452, y: 336, s: 104, c: '#d9ecff', c2: '#4a7fb5', v: 1 },
      { type: 'tree', x: 238, y: 338, s: 104, c: '#4e9e4f', c2: '#e5484d', v: 0 },
      { type: 'tree', x: 540, y: 344, s: 78, c: '#5cab57', c2: '#e5484d', v: 1 },
      { type: 'stall', x: 338, y: 392, s: 92, c: '#e5484d', c2: '#f28c28' },
      { type: 'cat', x: 196, y: 404, s: 52, c: CAT, c2: CAT_DARK, v: 1 },
      { type: 'cat', x: 478, y: 402, s: 44, c: CAT, c2: CAT_DARK, v: 3, flip: true },
      { type: 'fence', x: 92, y: 402, s: 62, c: '#c99a68', c2: '#b5854f' },
      { type: 'sign', x: 282, y: 402, s: 54, c: '#2e8b7a', c2: '#ffd94d' },
      { type: 'balloon', x: 172, y: 238, s: 40, c: '#e56b7f', c2: '#c94f66' },
      { type: 'flower', x: 36, y: 408, s: 30, c: '#ff8fab', c2: '#ffd94d' },
      { type: 'flower', x: 262, y: 412, s: 26, c: '#b388eb', c2: '#ffd94d' },
      { type: 'flower', x: 520, y: 410, s: 30, c: '#ff8fab', c2: '#fff3b0' },
      { type: 'flower', x: 420, y: 414, s: 24, c: '#ffd166', c2: '#e8762c' },
      { type: 'mushroom', x: 36, y: 356, s: 34, c: '#e5484d' },
      { type: 'kite', x: 408, y: 108, s: 44, c: '#e5484d', c2: '#ffd94d' },
    ],
    diffs: [
      { i: 20, kind: 'color', c: '#2e8b7a', c2: '#ffd94d' },       // kite turns teal
      { i: 5, kind: 'color', c: '#ffe3c2', c2: '#2e8b7a' },       // roof turns teal
      { i: 9, kind: 'color', c: '#4a7fb5', c2: '#f28c28' },       // stall awning blue
      { i: 14, kind: 'color', c: '#4aa3c7', c2: '#2e7ba6' },      // balloon blue
      { i: 19, kind: 'missing' },                                 // mushroom gone
      { i: 3, kind: 'move', dx: 46, dy: 18 },                     // bird moved
    ],
  },
  {
    name: 'Harbor Morning', icon: '⛵', theme: 'harbor', time: 150, hints: 3,
    elements: [
      { type: 'sun', x: 74, y: 66, s: 44, c: '#ffb84d', c2: '#f28c28' },
      { type: 'cloud', x: 250, y: 52, s: 48, c: '#fff7ea' },
      { type: 'cloud', x: 452, y: 78, s: 38, c: '#fff7ea' },
      { type: 'bird', x: 352, y: 110, s: 20, c: '#5a4a3a' },
      { type: 'lighthouse', x: 500, y: 330, s: 92, c: '#ffffff', c2: '#e5484d', v: 0 },
      { type: 'boat', x: 150, y: 316, s: 92, c: '#b3541e', c2: '#2e8b7a' },
      { type: 'boat', x: 348, y: 296, s: 64, c: '#4a7fb5', c2: '#ffd94d', flip: true },
      { type: 'house', x: 66, y: 356, s: 84, c: '#ffe3c2', c2: '#c9553e', v: 1 },
      { type: 'cat', x: 238, y: 408, s: 50, c: CAT, c2: CAT_DARK, v: 1 },
      { type: 'cat', x: 428, y: 404, s: 42, c: CAT, c2: CAT_DARK, v: 3 },
      { type: 'barrel', x: 150, y: 408, s: 52, c: '#a9744f', c2: '#7a4a2b' },
      { type: 'barrel', x: 196, y: 412, s: 44, c: '#b5854f', c2: '#7a4a2b' },
      { type: 'fish', x: 96, y: 340, s: 34, c: '#f28c28', c2: '#c96a24' },
      { type: 'fish', x: 452, y: 352, s: 28, c: '#57b8c9', c2: '#2e8ba6', flip: true },
      { type: 'umbrella', x: 322, y: 410, s: 66, c: '#e5484d', c2: '#fff7ea' },
      { type: 'sign', x: 36, y: 410, s: 50, c: '#4a7fb5', c2: '#ffffff' },
      { type: 'balloon', x: 540, y: 240, s: 36, c: '#ffd94d', c2: '#e8b93b' },
    ],
    diffs: [
      { i: 4, kind: 'variant' },                                  // light beam off
      { i: 5, kind: 'color', c: '#2e8b7a', c2: '#b3541e' },       // hull/sail swap
      { i: 12, kind: 'flip' },                                    // fish turns around
      { i: 14, kind: 'color', c: '#2e8b7a', c2: '#fff7ea' },      // umbrella teal
      { i: 11, kind: 'missing' },                                 // small barrel gone
      { i: 16, kind: 'color', c: '#b388eb', c2: '#8f63d6' },      // balloon purple
      { kind: 'extra', el: { type: 'bird', x: 168, y: 128, s: 18, c: '#5a4a3a' } },
    ],
  },
  {
    name: 'Forest Camp', icon: '🏕️', theme: 'forest', time: 160, hints: 3,
    elements: [
      { type: 'sun', x: 508, y: 56, s: 40, c: '#ffd94d', c2: '#f2a93b' },
      { type: 'cloud', x: 140, y: 50, s: 46, c: '#ffffff' },
      { type: 'pine', x: 52, y: 356, s: 128, c: '#2f7a4d', c2: '#ffd94d', v: 1 },
      { type: 'pine', x: 140, y: 344, s: 100, c: '#35915c', c2: '#ffd94d', v: 0 },
      { type: 'pine', x: 468, y: 350, s: 116, c: '#2f7a4d', c2: '#e5484d', v: 0 },
      { type: 'pine', x: 538, y: 360, s: 92, c: '#3da065', c2: '#ffd94d', v: 1 },
      { type: 'tree', x: 300, y: 336, s: 96, c: '#57ab5e', c2: '#ffd94d', v: 0 },
      { type: 'tent', x: 196, y: 400, s: 104, c: '#f28c28', c2: '#e5484d' },
      { type: 'tent', x: 420, y: 404, s: 84, c: '#4a7fb5', c2: '#ffd94d' },
      { type: 'campfire', x: 316, y: 406, s: 54 },
      { type: 'cat', x: 262, y: 410, s: 46, c: CAT, c2: CAT_DARK, v: 3 },
      { type: 'cat', x: 486, y: 408, s: 40, c: CAT, c2: CAT_DARK, v: 1, flip: true },
      { type: 'mushroom', x: 84, y: 406, s: 38, c: '#e5484d' },
      { type: 'mushroom', x: 368, y: 412, s: 30, c: '#b388eb' },
      { type: 'flower', x: 150, y: 414, s: 26, c: '#ff8fab', c2: '#ffd94d' },
      { type: 'flower', x: 520, y: 414, s: 26, c: '#ffd166', c2: '#e8762c' },
      { type: 'bird', x: 356, y: 76, s: 20, c: '#2f5d3a' },
      { type: 'sign', x: 96, y: 410, s: 48, c: '#a9744f', c2: '#ffe3c2' },
      { type: 'barrel', x: 540, y: 410, s: 46, c: '#a9744f', c2: '#7a4a2b' },
    ],
    diffs: [
      { i: 2, kind: 'variant' },                                  // pine bauble gone
      { i: 7, kind: 'color', c: '#e5484d', c2: '#ffd94d' },       // tent red
      { i: 6, kind: 'color', c: '#57ab5e', c2: '#e5484d' },       // fruit turns red
      { i: 12, kind: 'size', k: 1.45 },                           // mushroom grows
      { i: 10, kind: 'flip' },                                    // cat faces other way
      { i: 16, kind: 'move', dx: -58, dy: 26 },                   // bird moved
      { kind: 'extra', el: { type: 'flower', x: 226, y: 414, s: 26, c: '#ff8fab', c2: '#ffd94d' } },
      { i: 18, kind: 'missing' },                                 // barrel gone
    ],
  },
  {
    name: 'Night Festival', icon: '🏮', theme: 'festival', time: 170, hints: 2,
    elements: [
      { type: 'moon', x: 496, y: 64, s: 52, c: '#ffeeb0', c2: '#3a3570' },
      { type: 'star', x: 90, y: 60, s: 16, c: '#ffeeb0' },
      { type: 'star', x: 210, y: 104, s: 12, c: '#ffffff' },
      { type: 'star', x: 380, y: 52, s: 14, c: '#ffeeb0' },
      { type: 'house', x: 92, y: 352, s: 104, c: '#5a4a7a', c2: '#352e59', v: 1 },
      { type: 'house', x: 470, y: 356, s: 96, c: '#6b4a6e', c2: '#352e59', v: 0 },
      { type: 'stall', x: 282, y: 398, s: 100, c: '#e5484d', c2: '#ffd94d' },
      { type: 'lantern', x: 70, y: 210, s: 52, c: '#e5484d', c2: '#ffd94d' },
      { type: 'lantern', x: 170, y: 176, s: 46, c: '#f28c28', c2: '#ffd94d' },
      { type: 'lantern', x: 282, y: 204, s: 54, c: '#ffd94d', c2: '#e5484d' },
      { type: 'lantern', x: 392, y: 172, s: 46, c: '#e56b7f', c2: '#ffd94d' },
      { type: 'lantern', x: 492, y: 212, s: 52, c: '#57b8c9', c2: '#ffd94d' },
      { type: 'cat', x: 176, y: 408, s: 50, c: CAT, c2: CAT_DARK, v: 1 },
      { type: 'cat', x: 396, y: 406, s: 44, c: CAT, c2: CAT_DARK, v: 3, flip: true },
      { type: 'gift', x: 92, y: 410, s: 48, c: '#2e8b7a', c2: '#ffd94d' },
      { type: 'gift', x: 492, y: 412, s: 42, c: '#b388eb', c2: '#ffd94d' },
      { type: 'tree', x: 540, y: 372, s: 84, c: '#3d5a4a', c2: '#ffd94d', v: 0 },
      { type: 'balloon', x: 36, y: 300, s: 38, c: '#ffd94d', c2: '#e8b93b' },
    ],
    diffs: [
      { i: 0, kind: 'move', dx: -44, dy: 26 },                    // moon drifted
      { i: 7, kind: 'color', c: '#57b8c9', c2: '#ffd94d' },       // lantern colour swap
      { i: 11, kind: 'color', c: '#e5484d', c2: '#ffd94d' },
      { i: 9, kind: 'move', dx: 0, dy: 34 },                      // middle lantern hangs lower
      { i: 14, kind: 'color', c: '#e5484d', c2: '#ffd94d' },      // gift red
      { i: 2, kind: 'missing' },                                  // star gone
      { i: 13, kind: 'variant' },                                 // cat wakes up
      { kind: 'extra', el: { type: 'star', x: 300, y: 84, s: 13, c: '#ffffff' } },
      { i: 17, kind: 'color', c: '#e56b7f', c2: '#c94f66' },      // balloon pink
    ],
  },
  {
    name: 'Snow Village', icon: '⛄', theme: 'snow', time: 180, hints: 2,
    elements: [
      { type: 'sun', x: 70, y: 60, s: 40, c: '#ffe9a3', c2: '#f2c14e' },
      { type: 'cloud', x: 300, y: 48, s: 50, c: '#ffffff' },
      { type: 'cloud', x: 486, y: 84, s: 40, c: '#ffffff' },
      { type: 'house', x: 110, y: 344, s: 110, c: '#fff1dd', c2: '#8a5a44', v: 0 },
      { type: 'house', x: 452, y: 348, s: 100, c: '#e3f0ff', c2: '#5a7a9e', v: 1 },
      { type: 'pine', x: 248, y: 356, s: 118, c: '#2f7a5d', c2: '#e5484d', v: 1 },
      { type: 'pine', x: 338, y: 348, s: 92, c: '#35916b', c2: '#ffd94d', v: 0 },
      { type: 'pine', x: 36, y: 368, s: 84, c: '#2f7a5d', c2: '#ffd94d', v: 0 },
      { type: 'snowman', x: 196, y: 408, s: 62, c: '#e5484d', c2: '#2e8b7a', v: 0 },
      { type: 'snowman', x: 392, y: 410, s: 50, c: '#4a7fb5', c2: '#ffd94d', v: 1 },
      { type: 'cat', x: 296, y: 410, s: 46, c: CAT, c2: CAT_DARK, v: 1 },
      { type: 'cat', x: 520, y: 406, s: 40, c: CAT, c2: CAT_DARK, v: 3, flip: true },
      { type: 'gift', x: 140, y: 412, s: 44, c: '#e5484d', c2: '#ffd94d' },
      { type: 'lantern', x: 248, y: 196, s: 44, c: '#ffd94d', c2: '#e5484d' },
      { type: 'fence', x: 486, y: 410, s: 56, c: '#d9c8ae', c2: '#c4ad8a' },
      { type: 'bird', x: 420, y: 120, s: 19, c: '#5a7a9e' },
      { type: 'sign', x: 64, y: 410, s: 48, c: '#8a5a44', c2: '#ffffff' },
    ],
    diffs: [
      { i: 8, kind: 'variant' },                                  // snowman loses hat
      { i: 9, kind: 'color', c: '#e5484d', c2: '#ffd94d' },       // scarf red
      { i: 5, kind: 'variant' },                                  // pine bauble gone
      { i: 3, kind: 'color', c: '#fff1dd', c2: '#c9553e' },       // roof red
      { i: 13, kind: 'color', c: '#e56b7f', c2: '#ffd94d' },      // lantern pink
      { i: 12, kind: 'missing' },                                 // gift gone
      { i: 10, kind: 'flip' },                                    // cat flips
      { i: 15, kind: 'move', dx: -52, dy: -24 },                  // bird moved
      { kind: 'extra', el: { type: 'gift', x: 344, y: 414, s: 38, c: '#2e8b7a', c2: '#ffd94d' } },
      { i: 1, kind: 'size', k: 0.72 },                            // cloud shrinks
    ],
  },
  {
    name: 'Desert Oasis', icon: '🌵', theme: 'desert', time: 190, hints: 2,
    elements: [
      { type: 'sun', x: 500, y: 62, s: 48, c: '#ffcf4d', c2: '#f28c28' },
      { type: 'cloud', x: 130, y: 54, s: 44, c: '#fff7ea' },
      { type: 'house', x: 96, y: 348, s: 102, c: '#f7e3c2', c2: '#c97b4a', v: 1 },
      { type: 'cactus', x: 232, y: 368, s: 96, c: '#3f9e63', c2: '#e56b7f', v: 0 },
      { type: 'cactus', x: 316, y: 380, s: 72, c: '#35915c', c2: '#ffd94d', v: 1 },
      { type: 'cactus', x: 536, y: 386, s: 80, c: '#3f9e63', c2: '#e56b7f', v: 0 },
      { type: 'tent', x: 168, y: 406, s: 92, c: '#e8dcc0', c2: '#c9553e' },
      { type: 'cat', x: 268, y: 410, s: 48, c: CAT, c2: CAT_DARK, v: 3 },
      { type: 'cat', x: 470, y: 404, s: 42, c: CAT, c2: CAT_DARK, v: 1 },
      { type: 'umbrella', x: 392, y: 408, s: 70, c: '#57b8c9', c2: '#fff7ea' },
      { type: 'fish', x: 404, y: 394, s: 30, c: '#f28c28', c2: '#c96a24' },
      { type: 'fish', x: 466, y: 402, s: 24, c: '#e56b7f', c2: '#c94f66', flip: true },
      { type: 'barrel', x: 64, y: 410, s: 50, c: '#a9744f', c2: '#7a4a2b' },
      { type: 'flower', x: 210, y: 414, s: 26, c: '#e56b7f', c2: '#ffd94d' },
      { type: 'flower', x: 340, y: 414, s: 24, c: '#ffd166', c2: '#e8762c' },
      { type: 'bird', x: 300, y: 92, s: 20, c: '#8a5a44' },
      { type: 'balloon', x: 420, y: 250, s: 38, c: '#e5484d', c2: '#c0392b' },
      { type: 'sign', x: 120, y: 412, s: 48, c: '#c97b4a', c2: '#fff3e0' },
    ],
    diffs: [
      { i: 3, kind: 'variant' },                                  // cactus blossom gone
      { i: 5, kind: 'variant' },
      { i: 2, kind: 'color', c: '#f7e3c2', c2: '#2e8b7a' },       // roof teal
      { i: 9, kind: 'color', c: '#e5484d', c2: '#fff7ea' },       // umbrella red
      { i: 10, kind: 'flip' },                                    // fish flips
      { i: 7, kind: 'variant' },                                  // cat wakes
      { i: 16, kind: 'move', dx: -64, dy: 30 },                   // balloon drifted
      { i: 13, kind: 'missing' },                                 // flower gone
      { kind: 'extra', el: { type: 'bird', x: 196, y: 118, s: 17, c: '#8a5a44', flip: true } },
      { i: 6, kind: 'color', c: '#e8dcc0', c2: '#2e8b7a' },       // tent flag teal
    ],
  },
];

// Build the twin panel's element list plus the list of difference spots
// (hit centre + radius in panel coordinates) for one level.
export function buildTwin(level, hitCenter, hitRadius) {
  const twin = level.elements.map((el) => ({ ...el }));
  const spots = [];
  for (const diff of level.diffs) {
    if (diff.kind === 'extra') {
      twin.push({ ...diff.el });
      spots.push({ ...hitCenter(diff.el), r: hitRadius(diff.el), found: false });
      continue;
    }
    const el = twin[diff.i];
    const before = { ...el };
    if (diff.kind === 'color') { el.c = diff.c; if (diff.c2) el.c2 = diff.c2; }
    else if (diff.kind === 'missing') twin[diff.i] = null;
    else if (diff.kind === 'move') { el.x += diff.dx; el.y += diff.dy; }
    else if (diff.kind === 'flip') el.flip = !el.flip;
    else if (diff.kind === 'variant') el.v = (el.v ?? 0) + 1;
    else if (diff.kind === 'size') el.s = Math.round(el.s * diff.k);
    const centre = hitCenter(diff.kind === 'missing' ? before : el);
    spots.push({ ...centre, r: hitRadius(before), found: false });
  }
  return { twin: twin.filter(Boolean), spots };
}
