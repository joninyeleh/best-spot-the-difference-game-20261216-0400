// main.js — game flow for The Midnight Museum.
// Two panels, one truth: click a change on either picture to ring it on both.

import { LEVELS, TOTAL_DIFFS } from './scenes.js';
import { W, H, ring, circle, star } from './paint.js';
import { sound } from './audio.js';

const $ = (id) => document.getElementById(id);
const els = {
  levelName: $('level-name'), statLevel: $('stat-level'), statFound: $('stat-found'),
  statRemain: $('stat-remain'), statTime: $('stat-time'), statScore: $('stat-score'),
  statStreak: $('stat-streak'), timeFill: $('timebar-fill'), message: $('message'),
  curtain: $('curtain'), cardEyebrow: $('card-eyebrow'), cardTitle: $('card-title'),
  cardBody: $('card-body'), cardStars: $('card-stars'), cardButton: $('card-button'),
  progress: $('progress'), hint: $('btn-hint'), hintCount: $('hint-count'),
  pause: $('btn-pause'), restart: $('btn-restart'), mute: $('btn-mute'),
  panels: [$('panel-left'), $('panel-right')],
  canvases: [$('canvas-left'), $('canvas-right')],
  overlays: [$('overlay-left'), $('overlay-right')],
};

const state = {
  mode: 'title', // title | playing | paused | levelClear | gameOver | champion
  level: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsLeft: 3,
  timeLeft: 0,
  timeTotal: 1,
  levelStars: [],
  marks: [], // {x,y,r,born} ring pop animations
  crosses: [], // {x,y,panel,born} wrong-click X marks
  floats: [], // {x,y,panel,text,born,good} floating score text
  hintMark: null, // {x,y,r,until}
  confetti: [],
  cursor: { x: W / 2, y: H / 2, panel: 1, visible: false },
  lastTickSecond: -1,
};

let rafId = 0;
let lastFrame = performance.now();

/* ---------------- rendering ---------------- */

function paintPanels() {
  const level = LEVELS[state.level];
  els.canvases.forEach((canvas, i) => {
    const c = canvas.getContext('2d');
    c.clearRect(0, 0, W, H);
    level.paint(c, i === 1);
  });
}

function drawOverlay(panelIndex, now) {
  const c = els.overlays[panelIndex].getContext('2d');
  c.clearRect(0, 0, W, H);
  const level = LEVELS[state.level];

  // found rings on BOTH panels, with a satisfying pop when fresh
  for (const idx of state.found) {
    const d = level.diffs[idx];
    const mark = state.marks.find((m) => m.idx === idx);
    const age = mark ? (now - mark.born) / 1000 : 1;
    const pop = age < 0.35 ? 1 + Math.sin((age / 0.35) * Math.PI) * 0.45 : 1;
    ring(c, d.x, d.y, d.r * pop, 'rgba(20,16,8,0.55)', 7);
    ring(c, d.x, d.y, d.r * pop, '#2ec4b6', 4);
    ring(c, d.x, d.y, d.r * pop - 5, 'rgba(255,255,255,0.85)', 1.8);
    circle(c, d.x + d.r * 0.72, d.y - d.r * 0.72, 10, '#2ec4b6');
    c.strokeStyle = '#0d2b28';
    c.lineWidth = 3;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(d.x + d.r * 0.72 - 5, d.y - d.r * 0.72);
    c.lineTo(d.x + d.r * 0.72 - 1.5, d.y - d.r * 0.72 + 4);
    c.lineTo(d.x + d.r * 0.72 + 5.5, d.y - d.r * 0.72 - 4.5);
    c.stroke();
  }

  // hint pulse
  if (state.hintMark && now < state.hintMark.until) {
    const d = state.hintMark;
    const pulse = 1 + Math.sin(now / 130) * 0.22;
    ring(c, d.x, d.y, d.r * 1.25 * pulse, 'rgba(232,182,76,0.95)', 4);
    ring(c, d.x, d.y, d.r * 0.8 * pulse, 'rgba(246,212,136,0.8)', 2.5);
    star(c, d.x, d.y - d.r - 12, 9, '#f6d488', 4);
  }

  // wrong-click crosses, only on the panel that was clicked
  for (const cross of state.crosses) {
    if (cross.panel !== panelIndex) continue;
    const age = (now - cross.born) / 650;
    if (age >= 1) continue;
    c.globalAlpha = 1 - age;
    c.strokeStyle = '#e4572e';
    c.lineWidth = 5;
    c.lineCap = 'round';
    const s = 13;
    c.beginPath();
    c.moveTo(cross.x - s, cross.y - s); c.lineTo(cross.x + s, cross.y + s);
    c.moveTo(cross.x + s, cross.y - s); c.lineTo(cross.x - s, cross.y + s);
    c.stroke();
    c.globalAlpha = 1;
  }

  // floating score text
  for (const f of state.floats) {
    if (f.panel !== panelIndex) continue;
    const age = (now - f.born) / 1100;
    if (age >= 1) continue;
    c.globalAlpha = 1 - age * age;
    c.font = 'bold 21px Georgia, serif';
    c.textAlign = 'center';
    c.lineWidth = 4;
    c.strokeStyle = 'rgba(16,10,28,0.85)';
    const y = f.y - 26 - age * 34;
    c.strokeText(f.text, f.x, y);
    c.fillStyle = f.good ? '#7fe7db' : '#ffab91';
    c.fillText(f.text, f.x, y);
    c.globalAlpha = 1;
  }

  // keyboard crosshair
  if (state.cursor.visible && state.cursor.panel === panelIndex && state.mode === 'playing') {
    const { x, y } = state.cursor;
    ring(c, x, y, 17, 'rgba(246,212,136,0.95)', 3);
    c.strokeStyle = 'rgba(246,212,136,0.95)';
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(x - 26, y); c.lineTo(x - 9, y);
    c.moveTo(x + 9, y); c.lineTo(x + 26, y);
    c.moveTo(x, y - 26); c.lineTo(x, y - 9);
    c.moveTo(x, y + 9); c.lineTo(x, y + 26);
    c.stroke();
    circle(c, x, y, 2.6, '#f6d488');
  }

  // confetti on the forgery panel when a gallery is cleared
  if (panelIndex === 1) {
    for (const p of state.confetti) {
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.rot);
      c.fillStyle = p.color;
      c.fillRect(-4, -2.5, 8, 5);
      c.restore();
    }
  }
}

function fmtTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function refreshHud() {
  const level = LEVELS[state.level];
  const total = level.diffs.length;
  els.levelName.textContent = state.mode === 'title'
    ? 'Five galleries. One forger. Forty-six lies.'
    : level.name;
  els.statLevel.textContent = `${state.level + 1} / ${LEVELS.length}`;
  els.statFound.textContent = `${state.found.size} / ${total}`;
  els.statRemain.textContent = String(total - state.found.size);
  els.statTime.textContent = fmtTime(state.timeLeft);
  els.statTime.parentElement.classList.toggle('danger', state.mode === 'playing' && state.timeLeft <= 15);
  els.statScore.textContent = String(state.score);
  els.statStreak.textContent = `×${state.streak}`;
  const frac = Math.max(0, Math.min(1, state.timeLeft / state.timeTotal));
  els.timeFill.style.width = `${frac * 100}%`;
  els.timeFill.classList.toggle('low', frac < 0.22);
  els.hintCount.textContent = `(${state.hintsLeft})`;
  els.hint.disabled = state.mode !== 'playing' || state.hintsLeft <= 0;
  els.pause.disabled = state.mode !== 'playing' && state.mode !== 'paused';
  els.pause.textContent = state.mode === 'paused' ? 'Resume' : 'Pause';
  els.progress.innerHTML = LEVELS.map((_, i) => {
    const cls = state.levelStars[i] ? 'done' : i === state.level ? 'now' : '';
    const label = state.levelStars[i] ? '✓' : String(i + 1);
    return `<span class="dot ${cls}">${label}</span>`;
  }).join('');
}

function say(text, kind = '') {
  els.message.textContent = text;
  els.message.className = kind;
}

/* ---------------- flow ---------------- */

function showCard({ eyebrow, title, body, stars = '', button }) {
  els.cardEyebrow.textContent = eyebrow;
  els.cardTitle.textContent = title;
  els.cardBody.innerHTML = body;
  els.cardStars.textContent = stars;
  els.cardButton.textContent = button;
  els.curtain.classList.remove('hidden');
}

function hideCard() {
  els.curtain.classList.add('hidden');
}

function startLevel(index, keepScore = true) {
  state.level = index;
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.streak = 0;
  state.marks = [];
  state.crosses = [];
  state.floats = [];
  state.hintMark = null;
  state.confetti = [];
  state.timeTotal = LEVELS[index].seconds;
  state.timeLeft = state.timeTotal;
  state.lastTickSecond = -1;
  if (!keepScore) {
    state.score = 0;
    state.levelStars = [];
    state.bestStreak = 0;
  }
  state.mode = 'playing';
  hideCard();
  paintPanels();
  say(`${LEVELS[index].intro} Click a change on either picture.`);
  refreshHud();
}

function showTitle() {
  state.mode = 'title';
  state.level = 0;
  state.found = new Set();
  state.score = 0;
  state.levelStars = [];
  state.timeTotal = LEVELS[0].seconds;
  state.timeLeft = state.timeTotal;
  paintPanels();
  showCard({
    eyebrow: 'A spot-the-difference mystery',
    title: 'The Midnight Museum',
    body: `A forger slipped into five galleries tonight and repainted
      <b>${TOTAL_DIFFS} details</b>. Compare the original with the forgery and
      click every change — on either picture — before the guard returns.
      Wrong clicks cost <b>5 seconds</b>. Hints are precious: three per gallery.`,
    button: 'Enter the museum',
  });
  say('Find every change the forger made before the guard returns.');
  refreshHud();
}

function starsForLevel() {
  const timeFrac = state.timeLeft / state.timeTotal;
  if (state.mistakes === 0 && timeFrac > 0.35) return 3;
  if (state.mistakes <= 3 && timeFrac > 0.15) return 2;
  return 1;
}

function levelCleared() {
  const stars = starsForLevel();
  state.levelStars[state.level] = stars;
  const timeBonus = Math.round(state.timeLeft) * 5;
  state.score += timeBonus;
  const isFinal = state.level === LEVELS.length - 1;
  state.mode = isFinal ? 'champion' : 'levelClear';
  spawnConfetti();
  if (isFinal) sound.champion(); else sound.levelClear();
  const starText = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  if (isFinal) {
    const totalStars = state.levelStars.reduce((a, b) => a + (b || 0), 0);
    showCard({
      eyebrow: 'Case closed',
      title: 'Master of the Museum!',
      body: `Every forgery exposed: <b>${TOTAL_DIFFS} / ${TOTAL_DIFFS}</b> changes found,
        best streak <b>×${state.bestStreak}</b>, final score <b>${state.score}</b>
        (${totalStars} of 15 stars). The forger leaves empty-handed.`,
      stars: starText,
      button: 'Play again',
    });
    say('Champion! All five galleries restored.', 'good');
  } else {
    showCard({
      eyebrow: `${LEVELS[state.level].name} restored`,
      title: 'Gallery cleared!',
      body: `All <b>${LEVELS[state.level].diffs.length}</b> changes found with
        <b>${fmtTime(state.timeLeft)}</b> to spare — time bonus <b>+${timeBonus}</b>.
        Score so far: <b>${state.score}</b>. Next: ${LEVELS[state.level + 1].name}.`,
      stars: starText,
      button: 'Next gallery',
    });
    say('Gallery cleared — every change ringed.', 'good');
  }
  refreshHud();
}

function gameOver() {
  state.mode = 'gameOver';
  sound.gameOver();
  const left = LEVELS[state.level].diffs.length - state.found.size;
  showCard({
    eyebrow: 'The guard returns',
    title: 'Time up!',
    body: `The forger slips away with <b>${left}</b> change${left === 1 ? '' : 's'} still hidden
      in ${LEVELS[state.level].name}. Score: <b>${state.score}</b>.
      The gallery resets — your score from earlier rooms is kept.`,
    button: 'Try this gallery again',
  });
  say('Time up — the guard is back on patrol.', 'bad');
  refreshHud();
}

function spawnConfetti() {
  const colors = ['#e8b64c', '#2ec4b6', '#e4572e', '#f4a2c1', '#9b5de5', '#f6d488'];
  state.confetti = Array.from({ length: 90 }, (_, i) => ({
    x: (i * 53) % W,
    y: -20 - ((i * 37) % 160),
    vx: ((i * 29) % 40) - 20,
    vy: 55 + ((i * 43) % 70),
    rot: (i * 0.7) % Math.PI,
    vr: ((i * 31) % 40) / 10 - 2,
    color: colors[i % colors.length],
  }));
}

/* ---------------- play ---------------- */

function guess(x, y, panelIndex) {
  if (state.mode !== 'playing') return;
  sound.unlock();
  const level = LEVELS[state.level];
  let hit = -1;
  let bestDist = Infinity;
  level.diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) {
      bestDist = dist;
      hit = i;
    }
  });

  const now = performance.now();
  if (hit >= 0) {
    const d = level.diffs[hit];
    state.found.add(hit);
    state.marks.push({ idx: hit, born: now });
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = 100 + (state.streak - 1) * 25;
    state.score += points;
    state.floats.push({ x: d.x, y: d.y, panel: panelIndex, text: `+${points}`, born: now, good: true });
    if (state.hintMark && state.hintMark.idx === hit) state.hintMark = null;
    sound.found(state.streak);
    const left = level.diffs.length - state.found.size;
    say(left === 0
      ? `Found: ${d.label}. That was the last one!`
      : `Found: ${d.label}. ${left} still hidden.`, 'good');
    refreshHud();
    if (left === 0) levelCleared();
  } else {
    state.mistakes += 1;
    state.streak = 0;
    state.score = Math.max(0, state.score - 50);
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.crosses.push({ x, y, panel: panelIndex, born: now });
    state.floats.push({ x, y, panel: panelIndex, text: '−5s', born: now, good: false });
    const panel = els.panels[panelIndex];
    panel.classList.remove('shake');
    void panel.offsetWidth;
    panel.classList.add('shake');
    sound.wrong();
    say('Nothing changed there — the guard stirs. −5 seconds, −50 points.', 'bad');
    refreshHud();
    if (state.timeLeft <= 0) gameOver();
  }
}

function useHint() {
  if (state.mode !== 'playing' || state.hintsLeft <= 0) return;
  const level = LEVELS[state.level];
  const remaining = level.diffs
    .map((d, i) => ({ d, i }))
    .filter(({ i }) => !state.found.has(i));
  if (!remaining.length) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 75);
  state.hintMark = { ...pick.d, idx: pick.i, until: performance.now() + 1800 };
  sound.hint();
  say(`The curator whispers: look near the glowing ring. (${state.hintsLeft} hints left)`);
  refreshHud();
}

function togglePause() {
  if (state.mode === 'playing') {
    state.mode = 'paused';
    showCard({
      eyebrow: LEVELS[state.level].name,
      title: 'Paused',
      body: `The museum holds its breath. <b>${LEVELS[state.level].diffs.length - state.found.size}</b>
        changes still hide here, with <b>${fmtTime(state.timeLeft)}</b> on the clock.`,
      button: 'Resume',
    });
    say('Paused.');
  } else if (state.mode === 'paused') {
    state.mode = 'playing';
    hideCard();
    say('Back to the hunt.');
  }
  refreshHud();
}

/* ---------------- input ---------------- */

function panelPoint(event, panel) {
  const rect = panel.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

els.panels.forEach((panel, i) => {
  panel.addEventListener('pointerdown', (event) => {
    const p = panelPoint(event, panel);
    state.cursor.visible = false;
    guess(p.x, p.y, i);
  });
});

els.cardButton.addEventListener('click', () => {
  sound.unlock();
  if (state.mode === 'title') startLevel(0, false);
  else if (state.mode === 'levelClear') startLevel(state.level + 1);
  else if (state.mode === 'gameOver') startLevel(state.level);
  else if (state.mode === 'champion') showTitle();
  else if (state.mode === 'paused') togglePause();
});

els.hint.addEventListener('click', useHint);
els.pause.addEventListener('click', togglePause);
els.restart.addEventListener('click', () => {
  if (state.mode === 'title') return;
  startLevel(state.level);
  say('Gallery reset. Fresh eyes, same forger.');
});
els.mute.addEventListener('click', () => {
  const muted = sound.toggleMute();
  els.mute.textContent = muted ? 'Sound off' : 'Sound on';
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') { useHint(); return; }
  if (key === 'p' || key === 'escape') { togglePause(); return; }
  if (key === 'm') { els.mute.click(); return; }
  if (key === 'r' && state.mode !== 'title') { startLevel(state.level); return; }
  if (key === 'enter' && state.mode !== 'playing') { els.cardButton.click(); return; }
  if (state.mode !== 'playing') return;

  const step = event.shiftKey ? 6 : 18;
  const move = {
    arrowleft: [-step, 0], a: [-step, 0],
    arrowright: [step, 0], d: [step, 0],
    arrowup: [0, -step], w: [0, -step],
    arrowdown: [0, step], s: [0, step],
  }[key];
  if (move) {
    event.preventDefault();
    state.cursor.visible = true;
    state.cursor.x = Math.max(8, Math.min(W - 8, state.cursor.x + move[0]));
    state.cursor.y = Math.max(8, Math.min(H - 8, state.cursor.y + move[1]));
  } else if (key === 'tab') {
    event.preventDefault();
    state.cursor.visible = true;
    state.cursor.panel = 1 - state.cursor.panel;
  } else if (key === ' ' || key === 'enter') {
    event.preventDefault();
    state.cursor.visible = true;
    guess(state.cursor.x, state.cursor.y, state.cursor.panel);
  }
});

// If the tab is hidden mid-hunt, pause rather than letting the clock drain.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.mode === 'playing') togglePause();
});

/* ---------------- main loop ---------------- */

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;

  if (state.mode === 'playing') {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) sound.tick();
      refreshHud();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      refreshHud();
      gameOver();
    }
  }

  if (state.confetti.length) {
    for (const p of state.confetti) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      if (p.y > H + 16) { p.y = -16; p.x = (p.x * 1.37) % W; }
    }
    if (state.mode === 'playing') state.confetti = [];
  }

  state.crosses = state.crosses.filter((c) => now - c.born < 700);
  state.floats = state.floats.filter((f) => now - f.born < 1150);
  drawOverlay(0, now);
  drawOverlay(1, now);
  rafId = requestAnimationFrame(frame);
}

// A small handle for automated play-testing in a real browser.
window.MidnightMuseum = { state, LEVELS, TOTAL_DIFFS, startLevel, guess, useHint };

showTitle();
rafId = requestAnimationFrame(frame);
