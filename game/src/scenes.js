// scenes.js — the five galleries of the Midnight Museum.
// Each scene paints itself twice: once true, once forged. The `forged`
// flag flips exactly the planted differences listed in `diffs`, and the
// click coordinates in that list are where the paint actually changes.

import {
  W, H, rect, circle, ring, ellipse, poly, line, text, roundRect,
  star, speckle, framedPicture, plant, lamp, galleryShell,
} from './paint.js';

function banner(c, label, bg = '#3d1454', fg = '#f6d488') {
  roundRect(c, 140, 10, 200, 34, 8, bg);
  ring(c, 152, 27, 4, fg, 2);
  ring(c, 328, 27, 4, fg, 2);
  text(c, label, 240, 28, 19, fg);
}

function pedestal(c, x, y, w, color = '#57406e') {
  rect(c, x - w / 2, y, w, 12, color);
  rect(c, x - w / 2 + 6, y + 12, w - 12, 34, '#46335c');
  rect(c, x - w / 2, y + 46, w, 8, color);
}

/* ================= 1 · The Grand Hall ================= */

function paintGrandHall(c, forged) {
  galleryShell(c, '#4a2c5a', '#33204a', '#5a3a22', '#3c2614');
  speckle(c, 11, 46, 8, 8, W - 16, 220, ['rgba(255,235,190,0.20)', 'rgba(255,255,255,0.10)'], 1.4);
  banner(c, forged ? '· GRAND HALLS ·' : '· GRAND HALL ·');

  // arched doorway with the night garden beyond
  poly(c, [[196, 282], [196, 150], [240, 108], [284, 150], [284, 282]], '#1b2a52');
  poly(c, [[206, 282], [206, 156], [240, 122], [274, 156], [274, 282]], '#24386b');
  speckle(c, 21, 30, 210, 130, 60, 90, ['#dfe9ff', '#ffe9a8'], 1.5);
  if (forged) { // crescent moon flipped
    circle(c, 252, 162, 15, '#f4ead2');
    circle(c, 243, 158, 13, '#24386b');
  } else {
    circle(c, 228, 162, 15, '#f4ead2');
    circle(c, 237, 158, 13, '#24386b');
  }
  poly(c, [[206, 282], [228, 232], [252, 282]], '#16264a');
  poly(c, [[232, 282], [256, 240], [274, 282]], '#101d3c');
  line(c, 196, 282, 196, 150, '#c9962e', 5);
  line(c, 284, 282, 284, 150, '#c9962e', 5);

  // left painting: a sunrise that became a moonrise
  framedPicture(c, 36, 82, 116, 86, '#8a5a1d', (x, y, w, h) => {
    rect(c, x, y, w, h, forged ? '#22355e' : '#f2a65a');
    rect(c, x, y + h * 0.62, w, h * 0.38, forged ? '#31456e' : '#c96f3b');
    if (forged) {
      circle(c, x + 34, y + 30, 14, '#f4ead2');
      circle(c, x + 41, y + 26, 12, '#22355e');
      speckle(c, 31, 16, x + 4, y + 4, w - 8, 40, ['#ffffff'], 1.3);
    } else {
      circle(c, x + 34, y + 30, 15, '#ffe9a8');
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        line(c, x + 34 + Math.cos(a) * 19, y + 30 + Math.sin(a) * 19,
          x + 34 + Math.cos(a) * 26, y + 30 + Math.sin(a) * 26, '#ffe9a8', 3);
      }
    }
    poly(c, [[x, y + h], [x + 40, y + 48], [x + 74, y + h]], forged ? '#1a2a4a' : '#8a4b2a');
    poly(c, [[x + 52, y + h], [x + 92, y + 56], [x + w, y + h]], forged ? '#22355e' : '#a55a30');
  });

  // right painting: a sailboat that lost its flag
  framedPicture(c, 328, 82, 116, 86, '#8a5a1d', (x, y, w, h) => {
    rect(c, x, y, w, h, '#9fd4e8');
    rect(c, x, y + h * 0.66, w, h * 0.34, '#2e7fa8');
    for (let i = 0; i < 4; i++) line(c, x + 8 + i * 28, y + 62 + (i % 2) * 7, x + 26 + i * 28, y + 62 + (i % 2) * 7, '#cdeefb', 3);
    poly(c, [[x + 30, y + 58], [x + 88, y + 58], [x + 76, y + 72], [x + 42, y + 72]], '#7a4a21');
    line(c, x + 59, y + 58, x + 59, y + 14, '#5a3a22', 3);
    poly(c, [[x + 61, y + 16], [x + 61, y + 54], [x + 86, y + 54]], '#ffffff');
    poly(c, [[x + 57, y + 22], [x + 57, y + 54], [x + 38, y + 54]], '#f2d492');
    if (!forged) poly(c, [[x + 59, y + 14], [x + 59, y + 24], [x + 76, y + 19]], '#e4572e');
    circle(c, x + 100, y + 16, 8, '#ffe9a8');
    ellipse(c, x + 22, y + 18, 15, 6, '#ffffff');
    ellipse(c, x + 34, y + 14, 11, 5, '#ffffff');
  });

  // chandelier: gold crystals turned teal
  line(c, 240, 44, 240, 62, '#2c2138', 3);
  ellipse(c, 240, 78, 52, 13, 'rgba(0,0,0,0)');
  ring(c, 240, 78, 30, '#c9962e', 3);
  const gem = forged ? '#2ec4b6' : '#f6d488';
  for (let i = 0; i < 9; i++) {
    const gx = 196 + i * 11;
    const gy = 78 + Math.sin((i / 8) * Math.PI) * 14;
    line(c, gx, 66, gx, gy, '#c9962e', 1.6);
    poly(c, [[gx, gy], [gx - 4, gy + 8], [gx, gy + 15], [gx + 4, gy + 8]], gem);
  }
  circle(c, 240, 66, 7, '#ffe9a8');

  // statues on pedestals; the left one lost its hat
  for (const sx of [70, 410]) {
    pedestal(c, sx, 252, 62);
    ellipse(c, sx, 238, 17, 14, '#b8a888');
    poly(c, [[sx - 13, 240], [sx + 13, 240], [sx + 8, 202], [sx - 8, 202]], '#cbbd9c');
    circle(c, sx, 190, 12, '#d8cba8');
    line(c, sx - 8, 210, sx - 26, 228, '#cbbd9c', 7);
    line(c, sx + 8, 210, sx + 24, 196, '#cbbd9c', 7);
    circle(c, sx + 26, 194, 6, '#e8b64c');
  }
  if (!forged) {
    ellipse(c, 70, 180, 17, 5, '#7a2e4a');
    rect(c, 59, 164, 22, 17, '#93355a');
    rect(c, 59, 176, 22, 5, '#e8b64c');
  }

  plant(c, 162, 262, 0.95, '#3f9e4d', '#b5542c');
  plant(c, 318, 262, 0.95, '#3f9e4d', forged ? '#2e7fa8' : '#b5542c');

  // rug with one stripe recoloured
  ellipse(c, 240, 326, 128, 27, '#7a2e4a');
  ellipse(c, 240, 326, 104, 20, forged ? '#2e7fa8' : '#93355a');
  ellipse(c, 240, 326, 76, 14, '#7a2e4a');
  ellipse(c, 240, 326, 44, 8, '#e8b64c');
  for (const rx of [150, 190, 290, 330]) star(c, rx, 326, 6, '#f6d488', 4);
}

/* ================= 2 · The Dinosaur Wing ================= */

function paintDinosaur(c, forged) {
  galleryShell(c, '#274435', '#1c3328', '#4a3a26', '#33270f');
  speckle(c, 41, 40, 8, 8, W - 16, 200, ['rgba(220,255,220,0.14)'], 1.4);
  banner(c, forged ? '56 MILLION YEARS' : '65 MILLION YEARS', '#17352a', '#bfe8c8');
  lamp(c, 108, 46, forged ? '#e4572e' : '#c9962e');
  lamp(c, 372, 46, '#c9962e');

  // volcano painting, left
  framedPicture(c, 30, 96, 96, 76, '#5a3a22', (x, y, w, h) => {
    rect(c, x, y, w, h, '#f2c48d');
    poly(c, [[x + 14, y + h], [x + 48, y + 26], [x + 82, y + h]], '#6e4a3a');
    poly(c, [[x + 40, y + 38], [x + 48, y + 26], [x + 56, y + 38], [x + 50, y + 48], [x + 45, y + 42]], '#e4572e');
    ellipse(c, x + 48, y + 16, 13, 7, '#e8e2d4');
    ellipse(c, x + 62, y + 10, 10, 6, '#f4efe2');
    if (forged) ellipse(c, x + 34, y + 9, 9, 5, '#f4efe2');
    for (const px of [16, 78]) {
      line(c, x + px, y + h, x + px, y + h - 20, '#2f6e3e', 4);
      ellipse(c, x + px, y + h - 24, 11, 5, '#3f9e4d');
    }
  });

  // fern silhouettes painted on the right wall
  for (let i = 0; i < 5; i++) {
    const fx = 404 + i * 15;
    line(c, fx, 210, fx + (i - 2) * 7, 150 + Math.abs(i - 2) * 12, '#2f6e3e', 4);
    ellipse(c, fx + (i - 2) * 7, 146 + Math.abs(i - 2) * 12, 10, 5, '#3f9e4d', (i - 2) * 0.4);
  }

  // the great skeleton, centre stage
  const bone = '#e9dfc4';
  const boneDim = '#cfc09c';
  // tail, tapering to the left (its tip is missing in the forgery)
  const tailSegs = forged ? 5 : 7;
  for (let i = 0; i < tailSegs; i++) {
    const tx = 196 - i * 17;
    const ty = 178 - i * 4;
    ellipse(c, tx, ty, 12 - i, 9 - i * 0.8, i % 2 ? boneDim : bone, -0.25);
  }
  // spine and ribs (one rib quietly removed)
  line(c, 196, 168, 322, 140, bone, 11);
  for (let i = 0; i < 7; i++) {
    if (forged && i === 3) continue;
    const rx = 214 + i * 16;
    const ry = 162 - i * 3;
    c.strokeStyle = i % 2 ? boneDim : bone;
    c.lineWidth = 6;
    c.beginPath();
    c.arc(rx, ry + 6, 34 - Math.abs(i - 3) * 3, 0.25, Math.PI - 0.5);
    c.stroke();
  }
  // pelvis, legs, tiny arms
  ellipse(c, 206, 176, 24, 19, bone, 0.4);
  for (const [lx, bend] of [[216, 14], [188, -10]]) {
    line(c, lx, 188, lx + bend, 232, bone, 11);
    line(c, lx + bend, 232, lx + bend - 4, 274, boneDim, 9);
    for (let t = -1; t <= 1; t++) line(c, lx + bend - 4, 276, lx + bend - 4 + t * 11, 284, bone, 5);
  }
  line(c, 306, 168, 322, 190, bone, 6);
  line(c, 322, 190, 314, 204, boneDim, 5);
  // neck and skull, one tooth short
  line(c, 318, 142, 348, 118, bone, 13);
  poly(c, [[340, 96], [398, 104], [402, 122], [356, 132], [338, 118]], bone);
  poly(c, [[352, 134], [398, 128], [392, 142], [358, 146]], boneDim);
  circle(c, 358, 110, 8, '#1c3328');
  circle(c, 390, 112, 4, '#1c3328');
  const teeth = forged ? 5 : 6;
  for (let i = 0; i < teeth; i++) {
    const tx = 362 + i * 7;
    poly(c, [[tx, 128], [tx + 5, 128], [tx + 2.5, 138]], '#fff8e2');
  }
  // museum struts
  line(c, 240, 206, 240, 282, '#8a8f96', 4);
  line(c, 330, 150, 330, 282, '#8a8f96', 4);
  rect(c, 120, 282, 300, 8, '#33270f');

  // nest of eggs, front left (one egg gone)
  ellipse(c, 104, 314, 52, 16, '#6e4a26');
  ellipse(c, 104, 308, 44, 13, '#8a5f30');
  const eggs = forged ? [[86, 300], [122, 300]] : [[80, 302], [104, 296], [128, 302]];
  for (const [ex, ey] of eggs) {
    ellipse(c, ex, ey, 13, 17, '#f0e2c0');
    speckle(c, ex, 5, ex - 8, ey - 12, 16, 22, ['#c9a86a'], 1.6);
  }

  plant(c, 430, 262, 0.9, forged ? '#9b5de5' : '#3f9e4d', '#5a3a22');
  plant(c, 44, 262, 0.8, '#357f42', '#5a3a22');

  // fossil footprints crossing the floor (one print erased)
  const prints = forged ? [196, 268] : [196, 232, 268];
  for (const px of prints) {
    ellipse(c, px, 326, 13, 8, 'rgba(0,0,0,0.35)');
    for (let t = -1; t <= 1; t++) ellipse(c, px + t * 10, 315, 4.5, 6, 'rgba(0,0,0,0.35)');
  }
  text(c, 'T. REX', 240, 262, 15, '#bfe8c8');
}

/* ================= 3 · The Ocean Gallery ================= */

function fish(c, x, y, s, body, fin, flip = 1) {
  ellipse(c, x, y, 16 * s, 8 * s, body);
  poly(c, [[x - 14 * s * flip, y], [x - 24 * s * flip, y - 8 * s], [x - 24 * s * flip, y + 8 * s]], fin);
  circle(c, x + 9 * s * flip, y - 2 * s, 2.2 * s, '#10222e');
  line(c, x + 2 * s * flip, y - 6 * s, x + 2 * s * flip, y + 6 * s, fin, 2.4 * s);
}

function paintOcean(c, forged) {
  galleryShell(c, '#14425e', '#0d2f45', '#274b5e', '#17384a');
  banner(c, forged ? 'DEPTH 30 METRES' : 'DEPTH 20 METRES', '#0b2c40', '#a8e6f0');

  // the great tank window
  roundRect(c, 58, 58, 364, 224, 26, '#0a2436');
  c.save();
  c.beginPath();
  c.roundRect(66, 66, 348, 208, 20);
  c.clip();
  const water = c.createLinearGradient(0, 66, 0, 274);
  water.addColorStop(0, '#2e8fb8');
  water.addColorStop(1, '#155e86');
  c.fillStyle = water;
  c.fillRect(66, 66, 348, 208);
  for (let i = 0; i < 5; i++) {
    poly(c, [[96 + i * 72, 66], [122 + i * 72, 66], [96 + i * 72, 274], [70 + i * 72, 274]], 'rgba(255,255,255,0.07)');
  }
  speckle(c, 51, 60, 70, 70, 340, 200, ['rgba(255,255,255,0.35)'], 1.6);

  // whale shark gliding across the top (its spots lost one)
  ellipse(c, 216, 116, 96, 30, '#5b7f96');
  poly(c, [[128, 116], [92, 88], [98, 116], [92, 144]], '#4a6c82');
  poly(c, [[216, 90], [238, 66], [252, 92]], '#4a6c82');
  poly(c, [[196, 140], [178, 164], [214, 146]], '#4a6c82');
  ellipse(c, 232, 132, 74, 17, '#d9e6ec');
  circle(c, 292, 110, 4, '#10222e');
  const spots = [[168, 104], [196, 96], [224, 106], [252, 98], [182, 122], [238, 122], [268, 116]];
  spots.forEach(([sx, sy], i) => {
    if (forged && i === 3) return;
    circle(c, sx, sy, 4.5, '#eaf4f8');
  });

  // turtle paddling below (one shell plate recoloured)
  ellipse(c, 140, 206, 40, 27, '#3f7d4e');
  ellipse(c, 140, 206, 31, 20, '#57a05e');
  for (const [px, py] of [[124, 196], [140, 192], [156, 196], [128, 212], [152, 212]]) {
    poly(c, [[px, py - 8], [px + 8, py - 3], [px + 8, py + 6], [px, py + 10], [px - 8, py + 6], [px - 8, py - 3]],
      forged && px === 140 ? '#e8b64c' : '#2f613c');
  }
  circle(c, 186, 200, 11, '#57a05e');
  circle(c, 190, 197, 2.4, '#10222e');
  ellipse(c, 112, 230, 15, 7, '#3f7d4e', 0.6);
  ellipse(c, 168, 230, 15, 7, '#3f7d4e', -0.6);

  // school of fish, one of them repainted
  const school = [[306, 176], [338, 162], [366, 182], [330, 196], [372, 214], [300, 222]];
  school.forEach(([fx, fy], i) => {
    const body = forged && i === 2 ? '#9b5de5' : '#f2a65a';
    fish(c, fx, fy, 0.85, body, '#e4572e');
  });

  // jellyfish drifting right (an extra one in the forgery)
  const jellies = forged ? [[96, 150], [392, 104]] : [[96, 150]];
  for (const [jx, jy] of jellies) {
    c.fillStyle = 'rgba(244,162,193,0.85)';
    c.beginPath();
    c.arc(jx, jy, 15, Math.PI, 0);
    c.fill();
    for (let t = -2; t <= 2; t++) {
      c.strokeStyle = 'rgba(244,162,193,0.8)';
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(jx + t * 6, jy);
      c.quadraticCurveTo(jx + t * 6 + 5, jy + 16, jx + t * 6, jy + 30);
      c.stroke();
    }
    circle(c, jx - 5, jy - 6, 3, 'rgba(255,255,255,0.7)');
  }

  // coral reef along the tank floor (one branch snapped off)
  rect(c, 66, 258, 348, 16, '#c9b083');
  const coral = (x, h, col) => {
    line(c, x, 262, x, 262 - h, col, 7);
    line(c, x, 262 - h * 0.6, x - 13, 262 - h - 6, col, 5);
    line(c, x, 262 - h * 0.75, x + 13, 262 - h - 10, col, 5);
    circle(c, x - 13, 262 - h - 6, 4, col);
    circle(c, x + 13, 262 - h - 10, 4, col);
  };
  coral(96, 34, '#e4572e');
  if (!forged) coral(238, 26, '#f4a2c1');
  coral(330, 38, '#e88ca0');
  coral(398, 28, '#f2a65a');
  for (const gx of [150, 196, 282, 366]) {
    for (let i = -2; i <= 2; i++) line(c, gx, 264, gx + i * 6, 238 - Math.abs(i) * -4, '#2f9e6e', 3.4);
  }
  // starfish on the sand (gone in the forgery)
  if (!forged) star(c, 206, 262, 11, '#f28c28');
  star(c, 308, 266, 9, '#e4572e');
  // treasure chest half-buried
  roundRect(c, 118, 240, 42, 24, 4, '#7a4a21');
  rect(c, 118, 240, 42, 7, '#5a3a22');
  rect(c, 134, 240, 9, 24, '#e8b64c');
  circle(c, 138, 254, 4.5, '#f6d488');
  c.restore();
  ring(c, 240, 170, 4, '#0a2436', 1);
  roundRect(c, 58, 58, 364, 224, 26, 'rgba(0,0,0,0)');
  c.strokeStyle = '#c9962e';
  c.lineWidth = 5;
  c.beginPath();
  c.roundRect(58, 58, 364, 224, 26);
  c.stroke();
  for (const [rx, ry] of [[74, 74], [406, 74], [74, 266], [406, 266]]) circle(c, rx, ry, 5, '#e8b64c');

  // anchor leaning by the tank, chain shortened
  line(c, 36, 196, 36, 282, '#5a6570', 7);
  ring(c, 36, 188, 10, '#5a6570', 5);
  line(c, 18, 216, 54, 216, '#5a6570', 6);
  c.strokeStyle = '#5a6570';
  c.lineWidth = 7;
  c.beginPath();
  c.arc(36, 256, 24, 0.15 * Math.PI, 0.85 * Math.PI);
  c.stroke();
  const links = forged ? 3 : 5;
  for (let i = 0; i < links; i++) ring(c, 44 + i * 3, 176 - i * 13, 6, '#8a95a0', 3);

  // diver's helmet on the right pedestal, porthole darkened
  pedestal(c, 444, 272, 56, '#2c4a5e');
  circle(c, 444, 238, 27, '#c9962e');
  circle(c, 444, 238, 17, forged ? '#10222e' : '#9fd4e8');
  ring(c, 444, 238, 17, '#8a5a1d', 4);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(c, 444 + Math.cos(a) * 23, 238 + Math.sin(a) * 23, 3, '#8a5a1d');
  }
  rect(c, 420, 262, 48, 10, '#8a5a1d');

  // bubbles rising outside the glass, purely decorative
  speckle(c, 61, 22, 6, 60, 40, 200, ['rgba(168,230,240,0.5)'], 2.6);
  speckle(c, 67, 18, 434, 60, 40, 140, ['rgba(168,230,240,0.5)'], 2.6);
}

/* ================= 4 · The Space Wing ================= */

function paintSpace(c, forged) {
  galleryShell(c, '#1d2340', '#141830', '#2c2a44', '#1a1830');
  speckle(c, 71, 90, 6, 6, W - 12, 250, ['#ffffff', '#ffe9a8', '#a8c8f0'], 1.7);
  banner(c, forged ? 'APOLLO HALL 12' : 'APOLLO HALL 11', '#10142e', '#c8d8ff');

  // ringed planet through the round window, ring repainted
  circle(c, 92, 118, 58, '#0a0e24');
  ring(c, 92, 118, 58, '#c9962e', 6);
  speckle(c, 73, 26, 44, 70, 96, 96, ['#ffffff'], 1.4);
  circle(c, 92, 118, 30, '#e0a458');
  ellipse(c, 92, 108, 29, 8, '#c98a3e');
  ellipse(c, 92, 128, 27, 7, '#c98a3e');
  c.strokeStyle = forged ? '#2ec4b6' : '#f2d492';
  c.lineWidth = 7;
  c.beginPath();
  c.ellipse(92, 122, 48, 13, -0.28, 0, Math.PI * 2);
  c.stroke();
  if (!forged) circle(c, 138, 78, 8, '#c8d0dc'); // its little moon, stolen

  // comet streaking top-right, tail shortened
  const tail = forged ? 34 : 64;
  for (let i = 0; i < 4; i++) {
    line(c, 428, 74 + i * 5, 428 + tail * 0.7, 74 + i * 5 - tail * 0.55,
      `rgba(168,216,255,${0.75 - i * 0.16})`, 4 - i * 0.7);
  }
  circle(c, 428, 82, 9, '#eaf6ff');
  circle(c, 428, 82, 5, '#ffffff');

  // the rocket, centre stage
  poly(c, [[240, 52], [268, 116], [212, 116]], '#e8ecf2');
  poly(c, [[240, 52], [254, 88], [226, 88]], '#e4572e');
  rect(c, 212, 116, 56, 108, '#dfe6ee');
  rect(c, 212, 150, 56, forged ? 10 : 18, '#2e6fb8');
  text(c, 'NOVA', 240, 196, 15, '#2e3a52');
  const portholes = forged ? [128] : [128, 210];
  for (const py of portholes) {
    circle(c, 240, py, 13, '#9fd4e8');
    ring(c, 240, py, 13, '#8a95a0', 4);
    circle(c, 235, py - 4, 4, '#ffffff');
  }
  poly(c, [[212, 182], [182, 238], [212, 238]], '#e4572e');
  poly(c, [[268, 182], [298, 238], [268, 238]], '#e4572e');
  poly(c, [[226, 224], [254, 224], [246, 248], [234, 248]], '#5a6570');
  ellipse(c, 240, 262, 26, 9, 'rgba(242,166,90,0.55)');
  line(c, 196, 282, 216, 224, '#8a95a0', 5);
  line(c, 284, 282, 264, 224, '#8a95a0', 5);
  rect(c, 176, 282, 128, 8, '#1a1830');

  // astronaut waving, chest light changed
  const ax = 356;
  circle(c, ax, 176, 21, '#e8ecf2');
  circle(c, ax, 178, 14, '#22355e');
  ellipse(c, ax - 5, 172, 6, 4, 'rgba(255,255,255,0.65)', -0.5);
  roundRect(c, ax - 19, 196, 38, 46, 10, '#dfe6ee');
  rect(c, ax - 12, 204, 24, 18, '#b8c4d2');
  circle(c, ax - 6, 210, 3.6, '#e4572e');
  circle(c, ax + 3, 210, 3.6, forged ? '#f6d488' : '#2ec4b6');
  circle(c, ax - 6, 218, 3, '#2e6fb8');
  line(c, ax + 18, 204, ax + 40, 178, '#dfe6ee', 11);
  circle(c, ax + 42, 174, 8, '#e8ecf2');
  line(c, ax - 18, 206, ax - 34, 232, '#dfe6ee', 11);
  line(c, ax - 9, 242, ax - 12, 276, '#dfe6ee', 13);
  line(c, ax + 9, 242, ax + 14, 276, '#dfe6ee', 13);
  ellipse(c, ax - 13, 282, 11, 5, '#8a95a0');
  ellipse(c, ax + 15, 282, 11, 5, '#8a95a0');
  rect(c, ax - 26, 200, 8, 34, '#b8c4d2');

  // mission flag, one stripe repainted
  line(c, 428, 282, 428, 196, '#c8d0dc', 4);
  rect(c, 428, 196, 44, 10, '#e4572e');
  rect(c, 428, 206, 44, 10, '#f4ead2');
  rect(c, 428, 216, 44, 10, forged ? '#2ec4b6' : '#2e6fb8');
  star(c, 440, 211, 6, '#e8b64c');

  // control desk with blinking lights, one button swapped
  poly(c, [[36, 282], [52, 244], [140, 244], [152, 282]], '#33355c');
  rect(c, 58, 250, 76, 22, '#141830');
  const lights = ['#2ec4b6', '#f6d488', '#e4572e', '#2e6fb8', '#9b5de5', '#2ec4b6'];
  lights.forEach((col, i) => {
    const shown = forged && i === 4 ? '#f6d488' : col;
    circle(c, 68 + i * 12, 257, 3.6, shown);
    rect(c, 64 + i * 12, 265, 8, 4, '#4a4e7a');
  });
  text(c, 'FLIGHT', 96, 240, 11, '#a8c8f0');

  // constellation chart, right wall (an extra star forged in)
  framedPicture(c, 356, 66, 96, 66, '#4a4e7a', (x, y, w, h) => {
    rect(c, x, y, w, h, '#10142e');
    const pts = [[16, 48], [34, 30], [52, 40], [68, 20], [84, 34]];
    for (let i = 0; i < pts.length - 1; i++) {
      line(c, x + pts[i][0], y + pts[i][1], x + pts[i + 1][0], y + pts[i + 1][1], 'rgba(200,216,255,0.55)', 1.8);
    }
    for (const [px, py] of pts) star(c, x + px, y + py, 5, '#ffe9a8', 4);
    if (forged) star(c, x + 44, y + 14, 5, '#ffe9a8', 4);
    speckle(c, 79, 14, x + 4, y + 4, w - 8, h - 8, ['#ffffff'], 1.2);
  });

  // moon rocks in a case
  pedestal(c, 96, 300, 84, '#33355c');
  ellipse(c, 78, 296, 15, 10, '#9aa4b2');
  ellipse(c, 104, 292, 18, 12, '#7e8896');
  ellipse(c, 124, 298, 11, 8, '#aeb8c4');
  speckle(c, 83, 12, 66, 284, 66, 18, ['#5a6570'], 1.8);
  ellipse(c, 356, 322, 120, 20, 'rgba(200,210,230,0.10)');
  speckle(c, 89, 26, 250, 302, 210, 44, ['rgba(200,210,230,0.35)'], 2);
}

/* ================= 5 · The Planetarium ================= */

function paintPlanetarium(c, forged) {
  galleryShell(c, '#2c1e4a', '#1e1436', '#3a2a52', '#241838');
  speckle(c, 97, 80, 6, 6, W - 12, 240, ['#ffffff', '#ffe9a8'], 1.6);
  banner(c, forged ? 'GALLERY IV' : 'GALLERY V', '#241038', '#f6d488');

  // moon-phase frieze across the top (one phase advanced)
  for (let i = 0; i < 5; i++) {
    const mx = 56 + i * 26;
    if (i === 2 && forged) {
      circle(c, mx, 30, 10, '#f4ead2');
    } else {
      circle(c, mx, 30, 10, '#4a3875');
      c.fillStyle = '#f4ead2';
      c.beginPath();
      c.arc(mx, 30, 10, -Math.PI / 2, Math.PI / 2, i < 2);
      c.fill();
    }
    ring(c, mx, 30, 10, '#8a6fc0', 1.6);
  }
  for (let i = 0; i < 5; i++) {
    const mx = 424 - i * 26;
    circle(c, mx, 30, 10, '#4a3875');
    c.fillStyle = '#f4ead2';
    c.beginPath();
    c.arc(mx, 30, 10, -Math.PI / 2, Math.PI / 2, i < 2);
    c.fill();
    ring(c, mx, 30, 10, '#8a6fc0', 1.6);
  }

  // the great orrery: brass arms, painted planets
  const cx = 240;
  const cy = 196;
  pedestal(c, cx, 292, 110, '#4a3875');
  line(c, cx, 292, cx, cy + 26, '#c9962e', 8);
  circle(c, cx, cy, 26, '#f2a65a');
  circle(c, cx, cy, 20, '#f6c453');
  speckle(c, 101, 12, cx - 16, cy - 16, 32, 32, ['#e4572e'], 2.4);
  for (const r of [52, 82, 112]) ring(c, cx, cy, r, 'rgba(201,150,46,0.5)', 2);
  const planets = [
    { a: -2.5, r: 52, s: 9, col: '#b8a888' },
    { a: -0.7, r: 82, s: 13, col: '#2e8fb8' },
    { a: 2.8, r: 82, s: 11, col: '#e4572e' },
    { a: 0.6, r: 112, s: 16, col: '#e0a458' },
    { a: 3.6, r: 112, s: 12, col: '#9b5de5' },
  ];
  planets.forEach((p, i) => {
    const px = cx + Math.cos(p.a) * p.r;
    const py = cy + Math.sin(p.a) * p.r * 0.72;
    line(c, cx, cy, px, py, 'rgba(201,150,46,0.65)', 2.4);
    const col = forged && i === 1 ? '#3f9e4d' : p.col;
    circle(c, px, py, p.s, col);
    ellipse(c, px - p.s * 0.3, py - p.s * 0.35, p.s * 0.45, p.s * 0.28, 'rgba(255,255,255,0.45)', -0.5);
    if (i === 3) {
      c.strokeStyle = '#f2d492';
      c.lineWidth = 4;
      c.beginPath();
      c.ellipse(px, py + 2, p.s + 10, 6, -0.3, 0, Math.PI * 2);
      c.stroke();
    }
  });
  if (!forged) { // the smallest planet, pocketed by the forger
    const px = cx + Math.cos(1.9) * 52;
    const py = cy + Math.sin(1.9) * 52 * 0.72;
    line(c, cx, cy, px, py, 'rgba(201,150,46,0.65)', 2.4);
    circle(c, px, py, 7, '#f4a2c1');
  }

  // telescope on a tripod, re-aimed
  const tilt = forged ? -0.62 : -0.42;
  c.save();
  c.translate(96, 226);
  c.rotate(tilt);
  roundRect(c, -14, -13, 118, 26, 9, '#8a5a1d');
  roundRect(c, 78, -16, 30, 32, 7, '#c9962e');
  circle(c, 108, 0, 12, '#9fd4e8');
  rect(c, 8, -13, 10, 26, '#e8b64c');
  rect(c, 46, -13, 10, 26, '#e8b64c');
  c.restore();
  line(c, 96, 232, 66, 292, '#5a3a22', 7);
  line(c, 96, 232, 96, 292, '#5a3a22', 7);
  line(c, 96, 232, 128, 292, '#5a3a22', 7);
  circle(c, 96, 230, 9, '#c9962e');

  // zodiac wheel on the right wall, one sign swapped
  circle(c, 404, 122, 52, '#241038');
  ring(c, 404, 122, 52, '#c9962e', 4);
  ring(c, 404, 122, 34, '#8a6fc0', 2.4);
  const signs = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  signs.forEach((sign, i) => {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const shown = forged && i === 4 ? '♓' : sign;
    text(c, shown, 404 + Math.cos(a) * 43, 122 + Math.sin(a) * 43, 15, '#f6d488');
    line(c, 404 + Math.cos(a) * 34, 122 + Math.sin(a) * 34,
      404 + Math.cos(a) * 52, 122 + Math.sin(a) * 52, 'rgba(201,150,46,0.5)', 1.6);
  });
  star(c, 404, 122, 15, '#ffe9a8', 8);
  circle(c, 404, 122, 6, '#f2a65a');

  // gears in the clockwork corner (one tooth filed away)
  const gear = (gx, gy, r, teeth, col, skip) => {
    for (let i = 0; i < teeth; i++) {
      if (skip && i === 2) continue;
      const a = (i / teeth) * Math.PI * 2;
      rect(c, gx + Math.cos(a) * r - 4, gy + Math.sin(a) * r - 4, 8, 8, col);
    }
    circle(c, gx, gy, r, col);
    circle(c, gx, gy, r * 0.42, '#1e1436');
    ring(c, gx, gy, r * 0.42, col, 3);
  };
  gear(66, 96, 26, 10, '#c9962e', forged);
  gear(118, 76, 17, 8, '#8a6fc0', false);
  gear(52, 146, 15, 8, '#8a6fc0', false);

  // candle stand, one flame snuffed
  line(c, 404, 292, 404, 238, '#8a5a1d', 6);
  line(c, 404, 252, 374, 236, '#8a5a1d', 5);
  line(c, 404, 252, 434, 236, '#8a5a1d', 5);
  const candles = [[374, 236, true], [404, 230, !forged], [434, 236, true]];
  for (const [cax, cay, lit] of candles) {
    rect(c, cax - 6, cay - 26, 12, 26, '#f4ead2');
    rect(c, cax - 8, cay - 2, 16, 5, '#c9962e');
    if (lit) {
      ellipse(c, cax, cay - 36, 5.5, 10, '#f6c453');
      ellipse(c, cax, cay - 33, 2.8, 5.5, '#fff3c4');
      const glow = c.createRadialGradient(cax, cay - 34, 2, cax, cay - 34, 40);
      glow.addColorStop(0, 'rgba(255,210,120,0.4)');
      glow.addColorStop(1, 'rgba(255,210,120,0)');
      c.fillStyle = glow;
      c.beginPath();
      c.arc(cax, cay - 34, 40, 0, Math.PI * 2);
      c.fill();
    }
  }

  // hourglass on the orrery pedestal, sand already fallen
  const hx = 306;
  const hy = 268;
  rect(c, hx - 13, hy - 24, 26, 5, '#8a5a1d');
  rect(c, hx - 13, hy + 19, 26, 5, '#8a5a1d');
  poly(c, [[hx - 10, hy - 19], [hx + 10, hy - 19], [hx, hy]], 'rgba(200,225,255,0.35)');
  poly(c, [[hx - 10, hy + 19], [hx + 10, hy + 19], [hx, hy]], 'rgba(200,225,255,0.35)');
  if (forged) {
    poly(c, [[hx - 8, hy + 19], [hx + 8, hy + 19], [hx, hy + 6]], '#f2d492');
  } else {
    poly(c, [[hx - 8, hy - 19], [hx + 8, hy - 19], [hx, hy - 4]], '#f2d492');
    line(c, hx, hy - 2, hx, hy + 14, '#f2d492', 2);
    ellipse(c, hx, hy + 17, 6, 3, '#f2d492');
  }

  // comet chart, bottom left (tail pointing the wrong way)
  framedPicture(c, 24, 300, 92, 48, '#4a3875', (x, y, w, h) => {
    rect(c, x, y, w, h, '#14102e');
    speckle(c, 103, 18, x + 4, y + 4, w - 8, h - 8, ['#ffffff'], 1.3);
    const dir = forged ? 1 : -1;
    for (let i = 0; i < 3; i++) {
      line(c, x + 46, y + 24 + i * 4, x + 46 + dir * (34 - i * 6), y + 10 + i * 6,
        `rgba(168,216,255,${0.8 - i * 0.2})`, 3.4 - i * 0.8);
    }
    circle(c, x + 46, y + 26, 6, '#eaf6ff');
  });
  text(c, 'HALLEY', 70, 292, 11, '#c8b8e8');
}

export const LEVELS = [
  {
    name: 'Gallery I · The Grand Hall',
    intro: 'Warm up among the statues. Eight changes hide in the hall.',
    seconds: 95,
    paint: paintGrandHall,
    diffs: [
      { x: 240, y: 28, r: 30, label: 'the banner gained an S' },
      { x: 240, y: 84, r: 30, label: 'the chandelier crystals turned teal' },
      { x: 70, y: 112, r: 28, label: 'the sunrise became a moonrise' },
      { x: 387, y: 101, r: 26, label: 'the sailboat lost its flag' },
      { x: 240, y: 162, r: 26, label: 'the garden moon flipped over' },
      { x: 70, y: 174, r: 28, label: 'the statue lost its hat' },
      { x: 318, y: 270, r: 28, label: 'the plant pot changed colour' },
      { x: 240, y: 326, r: 34, label: 'the rug stripe was repainted' },
    ],
  },
  {
    name: 'Gallery II · The Dinosaur Wing',
    intro: 'The skeleton is not as it was. Nine changes among the bones.',
    seconds: 110,
    paint: paintDinosaur,
    diffs: [
      { x: 240, y: 28, r: 32, label: 'the sign lost nine million years' },
      { x: 108, y: 58, r: 28, label: 'the left lamp shade turned red' },
      { x: 64, y: 105, r: 26, label: 'the volcano grew an extra smoke puff' },
      { x: 382, y: 132, r: 28, label: 'the T. rex is a tooth short' },
      { x: 262, y: 178, r: 30, label: 'one rib was quietly removed' },
      { x: 104, y: 162, r: 28, label: 'the tail lost its tip' },
      { x: 104, y: 302, r: 30, label: 'an egg vanished from the nest' },
      { x: 430, y: 252, r: 28, label: 'the fern turned purple' },
      { x: 232, y: 320, r: 28, label: 'a fossil footprint was erased' },
    ],
  },
  {
    name: 'Gallery III · The Ocean Gallery',
    intro: 'Something swims differently in the great tank. Nine changes.',
    seconds: 115,
    paint: paintOcean,
    diffs: [
      { x: 240, y: 28, r: 32, label: 'the depth sign sank ten metres' },
      { x: 252, y: 98, r: 28, label: 'the whale shark lost a spot' },
      { x: 392, y: 104, r: 28, label: 'an extra jellyfish drifted in' },
      { x: 366, y: 182, r: 28, label: 'one fish was repainted purple' },
      { x: 140, y: 200, r: 30, label: 'a plate on the turtle shell turned gold' },
      { x: 238, y: 240, r: 28, label: 'the pink coral was snapped off' },
      { x: 206, y: 262, r: 26, label: 'the starfish is gone' },
      { x: 44, y: 152, r: 28, label: 'the anchor chain was shortened' },
      { x: 444, y: 238, r: 28, label: 'the diver helmet porthole went dark' },
    ],
  },
  {
    name: 'Gallery IV · The Space Wing',
    intro: 'Houston, we have ten problems. Mind the rocket.',
    seconds: 125,
    paint: paintSpace,
    diffs: [
      { x: 240, y: 28, r: 32, label: 'the hall number jumped to 12' },
      { x: 92, y: 122, r: 34, label: 'the planet ring turned teal' },
      { x: 138, y: 78, r: 24, label: 'the little moon was stolen' },
      { x: 442, y: 66, r: 30, label: 'the comet tail was cut short' },
      { x: 400, y: 80, r: 28, label: 'an extra star joined the constellation' },
      { x: 240, y: 158, r: 30, label: 'the rocket stripe shrank' },
      { x: 240, y: 210, r: 26, label: 'a rocket porthole vanished' },
      { x: 359, y: 210, r: 26, label: 'the astronaut chest light changed' },
      { x: 450, y: 211, r: 28, label: 'the flag stripe was repainted' },
      { x: 116, y: 257, r: 26, label: 'a control button changed colour' },
    ],
  },
  {
    name: 'Gallery V · The Planetarium',
    intro: 'The final gallery. Ten changes, and the guard is coming.',
    seconds: 140,
    paint: paintPlanetarium,
    diffs: [
      { x: 240, y: 28, r: 30, label: 'the gallery numeral went backwards' },
      { x: 108, y: 30, r: 24, label: 'a moon phase jumped ahead' },
      { x: 74, y: 118, r: 28, label: 'a gear tooth was filed away' },
      { x: 441, y: 144, r: 26, label: 'a zodiac sign was swapped' },
      { x: 303, y: 153, r: 28, label: 'the blue planet turned green' },
      { x: 222, y: 231, r: 26, label: 'the smallest planet was pocketed' },
      { x: 188, y: 172, r: 32, label: 'the telescope was re-aimed' },
      { x: 404, y: 196, r: 28, label: 'the middle candle was snuffed' },
      { x: 306, y: 268, r: 26, label: 'the hourglass sand already fell' },
      { x: 70, y: 324, r: 30, label: 'the comet tail points the wrong way' },
    ],
  },
];

export const TOTAL_DIFFS = LEVELS.reduce((sum, level) => sum + level.diffs.length, 0);
