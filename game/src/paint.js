// paint.js — tiny canvas helpers every gallery scene is drawn with.
// All scenes live in a 480x360 coordinate space, whatever the screen size.

export const W = 480;
export const H = 360;

export function rect(c, x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

export function circle(c, x, y, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export function ring(c, x, y, r, stroke, width = 3) {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.stroke();
}

export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fill();
}

export function poly(c, points, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
  c.closePath();
  c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, width = 3) {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}

export function text(c, str, x, y, size, fill, align = 'center', weight = 'bold') {
  c.fillStyle = fill;
  c.font = `${weight} ${size}px Georgia, serif`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

export function roundRect(c, x, y, w, h, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

export function star(c, x, y, r, fill, points = 5) {
  c.fillStyle = fill;
  c.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
}

// Deterministic pseudo-random stream so both panels share identical
// decorative scatter (stars, speckles, bubbles) and only the planted
// differences ever diverge.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function speckle(c, seed, count, x, y, w, h, colors, rMax = 2.2) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    circle(c, x + rnd() * w, y + rnd() * h, 0.8 + rnd() * rMax, colors[i % colors.length]);
  }
}

// A framed picture on a gallery wall; `inside` paints its little scene.
export function framedPicture(c, x, y, w, h, frame, inside) {
  rect(c, x - 5, y - 5, w + 10, h + 10, frame);
  rect(c, x - 2, y - 2, w + 4, h + 4, '#e8dcc0');
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  inside(x, y, w, h);
  c.restore();
}

// A potted plant with a fan of leaves; leaf colour is a favourite forgery.
export function plant(c, x, y, scale, leaf, pot) {
  poly(c, [[x - 16 * scale, y], [x + 16 * scale, y], [x + 11 * scale, y + 26 * scale], [x - 11 * scale, y + 26 * scale]], pot);
  rect(c, x - 18 * scale, y - 6 * scale, 36 * scale, 8 * scale, pot);
  for (let i = -3; i <= 3; i++) {
    const tipX = x + i * 13 * scale;
    const tipY = y - (34 - Math.abs(i) * 5) * scale;
    line(c, x, y - 4 * scale, tipX, tipY, leaf, 4.5 * scale);
    ellipse(c, tipX, tipY, 7 * scale, 4 * scale, leaf, i * 0.5);
  }
}

// A hanging museum lamp with a warm cone of light.
export function lamp(c, x, y, shade) {
  line(c, x, 0, x, y, '#2c2138', 3);
  poly(c, [[x - 20, y + 18], [x + 20, y + 18], [x + 9, y], [x - 9, y]], shade);
  circle(c, x, y + 20, 6, '#ffe9a8');
  const glow = c.createRadialGradient(x, y + 22, 4, x, y + 22, 74);
  glow.addColorStop(0, 'rgba(255,220,140,0.30)');
  glow.addColorStop(1, 'rgba(255,220,140,0)');
  c.fillStyle = glow;
  c.beginPath();
  c.arc(x, y + 22, 74, 0, Math.PI * 2);
  c.fill();
}

// Vertical gradient wall + floor boards, the shared gallery shell.
export function galleryShell(c, wallTop, wallBottom, floor, floorLine) {
  const g = c.createLinearGradient(0, 0, 0, 282);
  g.addColorStop(0, wallTop);
  g.addColorStop(1, wallBottom);
  c.fillStyle = g;
  c.fillRect(0, 0, W, 282);
  rect(c, 0, 282, W, H - 282, floor);
  rect(c, 0, 278, W, 6, floorLine);
  for (let x = 24; x < W; x += 48) line(c, x, 286, x - 14, H, floorLine, 2);
  // wainscot rail
  rect(c, 0, 238, W, 5, floorLine);
}
