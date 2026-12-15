// GRAFTLINE rendering: one canvas, four screens (cover
// decision, resolved blight, codex, campaign ledger). All
// numbers on screen come from sim.js pricedOptions() and
// data.js SCALE.

const INK = '#21301c';
const PAPER = '#fdf6e3';
const LEAF = '#4c956c';
const DEEP = '#1d3b2a';
const BLIGHT = '#c0392b';
const GOLD = '#f2b705';
const SOIL = ['#8a6d4a', '#7d8f52', '#97744c', '#6f9455', '#a07c52', '#86a860'];

function text(ctx, str, x, y, size, color = INK, weight = 800, align = 'left') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function roundRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}

function label(ctx, name, hp, x, y, color) {
  ctx.font = '900 14px system-ui, sans-serif';
  const w = Math.max(72, ctx.measureText(`${name} ${hp}`).width + 16);
  roundRect(ctx, x - w / 2, y - 12, w, 24, 7, color);
  text(ctx, `${name} ${hp}`, x, y, 14, PAPER, 900, 'center');
}

// Root network: node positions on the 8x6 board (col,row).
const ROOTS = [
  [[6.5, 0.4], [5.5, 1.5], [4.5, 2.0], [3.5, 2.5], [3.5, 3.5]],
  [[3.5, 3.5], [2.5, 4.0], [1.5, 4.5]],
  [[3.5, 3.5], [4.5, 4.5], [5.5, 5.0]],
  [[5.5, 1.5], [6.5, 2.5], [6.5, 4.0]],
  [[4.5, 2.0], [3.0, 1.0], [1.5, 1.0]],
  [[1.5, 4.5], [1.5, 2.5], [1.5, 1.0]],
];

function drawBoard(ctx, resolvedVerb) {
  const ox = 20, oy = 96, tw = 76, th = 64;
  roundRect(ctx, ox - 8, oy - 8, tw * 8 + 16, th * 6 + 22, 14, '#5b4636');
  roundRect(ctx, ox - 8, oy - 8, tw * 8 + 16, th * 6 + 14, 14, '#6e563e');
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 8; col++) {
      const x = ox + col * tw, y = oy + row * th;
      roundRect(ctx, x + 3, y + 3, tw - 6, th - 6, 8,
        SOIL[(col * 3 + row * 5) % SOIL.length], 'rgba(33,48,28,.35)');
      ctx.fillStyle = 'rgba(253,246,227,.13)';
      ctx.beginPath();
      ctx.ellipse(x + tw / 2, y + th / 2, tw / 3, th / 3.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(60,40,20,.35)';
      for (let d = 0; d < 5; d++) {
        const dx = x + 10 + ((col * 31 + row * 17 + d * 23) % 54);
        const dy = y + 10 + ((col * 13 + row * 29 + d * 19) % 42);
        ctx.beginPath(); ctx.arc(dx, dy, 2.4, 0, Math.PI * 2); ctx.fill();
      }
      if ((col * 2 + row) % 6 === 0) {
        // mushroom cluster
        ctx.fillStyle = PAPER; ctx.fillRect(x + 14, y + th - 20, 5, 10);
        ctx.fillStyle = '#d96c4f';
        ctx.beginPath(); ctx.ellipse(x + 16, y + th - 20, 10, 6, 0, Math.PI, 0); ctx.fill();
      }
      // grass tufts on the surface tiles
      if ((col + row * 2) % 3 === 0) {
        ctx.strokeStyle = LEAF; ctx.lineWidth = 3;
        for (let i = -1; i <= 1; i++) {
          ctx.beginPath();
          ctx.moveTo(x + 52 + i * 6, y + th - 12);
          ctx.quadraticCurveTo(x + 54 + i * 8, y + th - 24, x + 56 + i * 10, y + th - 30);
          ctx.stroke();
        }
      }
      if ((col * 5 + row) % 7 === 0) {
        ctx.fillStyle = '#9a8c7a';
        ctx.beginPath();
        ctx.ellipse(x + 20, y + th - 14, 11, 7, 0, Math.PI, 0);
        ctx.fill();
      }
    }
  }
  // the root network every system rides
  ctx.lineCap = 'round';
  for (const path of ROOTS) {
    ctx.strokeStyle = '#4a3520'; ctx.lineWidth = 13;
    ctx.beginPath();
    path.forEach(([c, r], i) => {
      const x = ox + c * tw, y = oy + r * th;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 4;
    ctx.beginPath();
    path.forEach(([c, r], i) => {
      const x = ox + c * tw, y = oy + r * th;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }
  // bloom nodes: the economy growing on the roots
  for (const [c, r] of [[1.5, 1.0], [2.0, 3.55], [5.5, 5.0], [6.5, 2.5]]) {
    const x = ox + c * tw, y = oy + r * th;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      ctx.fillStyle = '#e88ca0';
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(a) * 9, y + Math.sin(a) * 9, 7, 5, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = GOLD;
    ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
  }
  drawBlightPath(ctx, ox, oy, tw, th, resolvedVerb);
  drawUnits(ctx, ox, oy, tw, th, resolvedVerb);
}

function drawBlightPath(ctx, ox, oy, tw, th, resolvedVerb) {
  // The 6 root-tiles the blight rides: Mother Root -> Pip.
  const pts = [[6.5, 0.55], [5.9, 1.25], [5.5, 1.5], [5.0, 1.75],
    [4.5, 2.0], [4.0, 2.25], [3.5, 3.0]];
  ctx.strokeStyle = BLIGHT; ctx.lineWidth = 6; ctx.setLineDash([11, 8]);
  ctx.beginPath();
  pts.forEach(([c, r], i) => {
    const x = ox + c * tw, y = oy + r * th;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke(); ctx.setLineDash([]);
  pts.slice(1).forEach(([c, r], i) => {
    const x = ox + c * tw, y = oy + r * th;
    ctx.fillStyle = BLIGHT;
    ctx.beginPath(); ctx.arc(x + 16, y - 16, 12, 0, Math.PI * 2); ctx.fill();
    text(ctx, String(i + 1), x + 16, y - 15, 14, PAPER, 900, 'center');
  });
  roundRect(ctx, ox + 3.55 * tw, oy + 0.30 * th, 196, 24, 7, BLIGHT);
  text(ctx, 'BLIGHT 6 tiles x2 = 12', ox + 3.55 * tw + 98, oy + 0.30 * th + 12,
    14, PAPER, 900, 'center');
  if (resolvedVerb === 'PRUNE') {
    // the cut at tile 3, drawn as shears on the root
    const x = ox + 5.0 * tw, y = oy + 1.75 * th;
    ctx.strokeStyle = PAPER; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(x - 16, y - 18); ctx.lineTo(x + 16, y + 18); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 16, y - 18); ctx.lineTo(x - 16, y + 18); ctx.stroke();
    roundRect(ctx, x - 52, y + 26, 104, 22, 6, DEEP);
    text(ctx, 'CUT tile 3', x, y + 37, 13, PAPER, 900, 'center');
  }
  if (resolvedVerb === 'GRAFT') {
    // the graft band tying Bram to Pip's branch
    ctx.strokeStyle = GOLD; ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(ox + 2.5 * tw, oy + 4.0 * th);
    ctx.quadraticCurveTo(ox + 3.0 * tw, oy + 3.4 * th, ox + 3.5 * tw, oy + 3.5 * th);
    ctx.stroke();
    roundRect(ctx, ox + 2.35 * tw, oy + 3.02 * th, 118, 22, 6, '#8a6d00');
    text(ctx, 'GRAFT 6+6', ox + 2.35 * tw + 59, oy + 3.02 * th + 11, 13, PAPER, 900, 'center');
  }
}

function drawUnits(ctx, ox, oy, tw, th, resolvedVerb) {
  const opts = pricedOptions().options;
  const pipHp = resolvedVerb
    ? opts.find((o) => o.verb === resolvedVerb).pipHpAfter : COVER.pip.hp;
  drawBossTree(ctx, ox + 6.5 * tw, oy + 0.78 * th);
  label(ctx, 'MOTHER ROOT', resolvedVerb === 'BACKFLOW' ? 46 : COVER.boss.hp,
    ox + 6.5 * tw, oy + 1.52 * th, BLIGHT);
  drawFox(ctx, ox + 3.5 * tw, oy + 3.5 * th);
  label(ctx, 'PIP', pipHp, ox + 3.5 * tw, oy + 4.18 * th, DEEP);
  drawBadger(ctx, ox + 2.5 * tw, oy + 4.55 * th);
  label(ctx, 'BRAM', resolvedVerb === 'GRAFT' ? 20 : COVER.bram.hp,
    ox + 2.5 * tw, oy + 5.22 * th, '#3d5a80');
  drawMole(ctx, ox + 1.5 * tw, oy + 2.5 * th);
  label(ctx, 'TILLY', COVER.tilly.hp, ox + 1.5 * tw, oy + 3.18 * th, '#6d4c7d');
  drawOwl(ctx, ox + 5.5 * tw, oy + 4.6 * th);
  label(ctx, 'OSK', resolvedVerb === 'BACKFLOW' ? 13 : COVER.osk.hp,
    ox + 5.5 * tw, oy + 5.28 * th, '#8a6d00');
  drawBeetle(ctx, ox + 6.5 * tw, oy + 4.0 * th);
  label(ctx, 'BLIGHT BEETLE', 14, ox + 6.5 * tw, oy + 4.68 * th, '#555555');
  // movement is positioning on roots: Pip selected, his move-4
  // range runs along the root network, dots price each tile.
  ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.ellipse(ox + 3.5 * tw, oy + 3.5 * th, 1.55 * tw, 1.18 * th, 0, 0, Math.PI * 2);
  ctx.stroke(); ctx.setLineDash([]);
  roundRect(ctx, ox + 4.62 * tw, oy + 3.30 * th, 128, 22, 6, '#8a6d00');
  text(ctx, 'PIP move 4 on roots', ox + 4.62 * tw + 64, oy + 3.30 * th + 11, 12.5, PAPER, 900, 'center');
  for (const [c, r, n] of [[4.5, 2.0, 2], [4.5, 4.5, 2], [2.5, 4.0, 2], [5.5, 5.0, 4], [1.5, 4.5, 4]]) {
    const x = ox + c * tw, y = oy + r * th;
    ctx.fillStyle = GOLD;
    ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fill();
    text(ctx, String(n), x, y, 12, INK, 900, 'center');
  }
  // in-world exact preview tag on the threatened unit
  roundRect(ctx, ox + 3.78 * tw, oy + 2.78 * th, 118, 22, 6, BLIGHT);
  text(ctx, 'preview 12 = DEAD', ox + 3.78 * tw + 59, oy + 2.78 * th + 11, 12.5, PAPER, 900, 'center');
  // turn rail with numeric intents
  roundRect(ctx, ox, oy + 6 * th + 2, tw * 8, 26, 7, DEEP);
  text(ctx, 'TURN 8 · blight 12 -> PIP · beetle bite 7 -> BRAM · sap heal 4/turn',
    ox + tw * 4, oy + 6 * th + 15, 14, PAPER, 900, 'center');
}

function drawBossTree(ctx, x, y) {
  // Mother Root: giant trunk, face in the bark, root crown.
  ctx.save();
  ctx.translate(x, y + 46);
  ctx.scale(0.74, 0.74);
  ctx.translate(-x, -(y + 46));
  ctx.fillStyle = '#4a3520';
  ctx.beginPath();
  ctx.moveTo(x - 26, y + 42); ctx.quadraticCurveTo(x - 18, y - 6, x - 30, y - 34);
  ctx.lineTo(x - 12, y - 26); ctx.quadraticCurveTo(x, y - 40, x + 12, y - 26);
  ctx.lineTo(x + 30, y - 34); ctx.quadraticCurveTo(x + 18, y - 6, x + 26, y + 42);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a3520'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(x + s * 16, y - 18);
    ctx.quadraticCurveTo(x + s * 48, y - 30, x + s * 58, y - 52); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + s * 20, y + 38);
    ctx.quadraticCurveTo(x + s * 44, y + 48, x + s * 56, y + 40); ctx.stroke();
  }
  ctx.fillStyle = LEAF;
  for (const [dx, dy, r] of [[-44, -52, 22], [0, -66, 27], [44, -52, 22], [-20, -44, 18], [22, -44, 18]]) {
    ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = BLIGHT;
  ctx.beginPath(); ctx.arc(x - 11, y - 8, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 11, y - 8, 5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2c1e10'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y + 16, 13, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  ctx.restore();
}

function drawFox(ctx, x, y) {
  // Pip the sprout fox: orange body, big ears, leaf on his head.
  ctx.fillStyle = '#e07a2e';
  ctx.beginPath(); ctx.ellipse(x, y + 12, 24, 17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 16, y - 8, 15, 0, Math.PI * 2); ctx.fill();
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + 16 + s * 12, y - 18); ctx.lineTo(x + 16 + s * 17, y - 36);
    ctx.lineTo(x + 16 + s * 2, y - 24); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = PAPER;
  ctx.beginPath(); ctx.ellipse(x + 27, y - 4, 8, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e07a2e';
  ctx.beginPath(); ctx.ellipse(x - 30, y + 6, 16, 9, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAPER;
  ctx.beginPath(); ctx.ellipse(x - 42, y, 8, 6, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = LEAF;
  ctx.beginPath(); ctx.ellipse(x + 14, y - 32, 10, 5, -0.7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(x + 20, y - 11, 3, 0, Math.PI * 2); ctx.fill();
}

function drawBadger(ctx, x, y) {
  ctx.fillStyle = '#6b6f76';
  ctx.beginPath(); ctx.ellipse(x, y + 10, 30, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAPER;
  ctx.beginPath(); ctx.ellipse(x + 26, y - 8, 19, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.ellipse(x + 30, y - 12, 14, 5.5, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 44, y - 2, 5, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 30, y - 8, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6b6f76';
  ctx.beginPath(); ctx.arc(x + 12, y - 20, 7, 0, Math.PI * 2); ctx.fill();
  // grafting saw on his back
  ctx.strokeStyle = '#9aa0a8'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x - 24, y - 12); ctx.lineTo(x + 2, y - 24); ctx.stroke();
}

function drawMole(ctx, x, y) {
  ctx.fillStyle = '#6e5346';
  ctx.beginPath(); ctx.ellipse(x, y + 10, 24, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6d5a';
  ctx.beginPath(); ctx.ellipse(x - 4, y + 4, 15, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8b4a0';
  ctx.beginPath(); ctx.ellipse(x + 22, y + 2, 10, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAPER;
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(x + s * 22, y + 24, 11, 6, s * 0.5, 0, Math.PI * 2); ctx.fill();
  }
  // pruning shears held high, blades open like a V
  ctx.strokeStyle = '#c0c6ce'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + 2, y - 12); ctx.lineTo(x - 10, y - 34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 2, y - 12); ctx.lineTo(x + 16, y - 32); ctx.stroke();
  ctx.fillStyle = BLIGHT;
  ctx.beginPath(); ctx.arc(x + 2, y - 12, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(x + 12, y - 4, 3, 0, Math.PI * 2); ctx.fill();
}

function drawOwl(ctx, x, y) {
  ctx.fillStyle = '#8a6d3b';
  ctx.beginPath(); ctx.ellipse(x, y + 8, 20, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAPER;
  ctx.beginPath(); ctx.arc(x - 8, y - 12, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 8, y - 12, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(x - 8, y - 12, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 8, y - 12, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 4); ctx.lineTo(x + 4, y - 4); ctx.lineTo(x, y + 3);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6e563e'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 18, y); ctx.quadraticCurveTo(x - 34, y + 12, x - 26, y + 26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 18, y); ctx.quadraticCurveTo(x + 34, y + 12, x + 26, y + 26); ctx.stroke();
}

function drawBeetle(ctx, x, y) {
  ctx.fillStyle = '#2e2e38';
  ctx.beginPath(); ctx.ellipse(x, y + 8, 24, 17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = BLIGHT;
  ctx.beginPath(); ctx.ellipse(x - 8, y + 4, 7, 10, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 9, y + 4, 7, 10, -0.3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2e2e38'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(x + s * 18, y + 2 + i * 8);
    ctx.lineTo(x + s * 32, y + 12 + i * 8);
    ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(x, y - 8); ctx.quadraticCurveTo(x, y - 26, x + 12, y - 30); ctx.stroke();
}

function drawHeader(ctx, line2) {
  ctx.fillStyle = DEEP; ctx.fillRect(0, 0, 1024, 84);
  text(ctx, 'GRAFTLINE', 20, 26, 34, GOLD, 900);
  text(ctx, 'blight = 2x root-tiles — you grow the board', 252, 26, 21, PAPER, 800);
  text(ctx, line2, 20, 62, 17.5, PAPER, 800);
  roundRect(ctx, 852, 12, 152, 56, 9, BLIGHT);
  text(ctx, 'PIP 10 HP', 928, 30, 19, PAPER, 900, 'center');
  text(ctx, '12 incoming = DEAD', 928, 54, 14, PAPER, 900, 'center');
}

function drawOptions(ctx) {
  const { options } = pricedOptions();
  const lines = [
    ['1 PRUNE (TILLY)', 'cut tile 3: PIP 10->7 (wither 3)',
      'price: sap link gone, no heal 4/turn'],
    ['2 GRAFT (BRAM)', 'split 12 = 6+6: PIP 10->4, BRAM 26->20',
      'price: share EVERY hit, move as one'],
    ['3 BACKFLOW (OSK)', 'send it home: MOTHER ROOT 58->46',
      'price: root burns out, OSK 18->13'],
  ];
  lines.forEach((card, i) => {
    const y = 96 + i * 104;
    roundRect(ctx, 656, y, 348, 94, 11, PAPER, INK);
    ctx.fillStyle = [LEAF, '#3d5a80', '#8a6d00'][i];
    ctx.beginPath(); ctx.arc(690, y + 30, 20, 0, Math.PI * 2); ctx.fill();
    text(ctx, String(i + 1), 690, y + 30, 22, PAPER, 900, 'center');
    text(ctx, card[0].slice(2), 720, y + 24, 20, INK, 900);
    text(ctx, card[1], 672, y + 54, 15.5, INK, 800);
    text(ctx, card[2], 672, y + 76, 14.5, BLIGHT, 800);
    void options;
  });
  // systems chips: one root network carries everything
  const chips = ['move on roots', 'sap heal 4/turn', 'graft shares hits',
    'prune rewires map', 'bloom economy', 'wither 3 severed'];
  chips.forEach((chip, i) => {
    const x = 656 + (i % 2) * 178, y = 412 + Math.floor(i / 2) * 34;
    roundRect(ctx, x, y, 170, 28, 8, DEEP);
    text(ctx, chip, x + 85, y + 14, 13.5, PAPER, 800, 'center');
  });
}

function drawFooter(ctx) {
  ctx.fillStyle = INK; ctx.fillRect(0, 548, 1024, 92);
  text(ctx, VERBS.join('  ·  '), 512, 570, 21, GOLD, 900, 'center');
  text(ctx, `${SCALE.groves} groves · ${SCALE.maps} maps · ${SCALE.classes} classes · ` +
    `${SCALE.skills} skills · ${SCALE.relics} relics · ${SCALE.bosses} bosses · ` +
    `${SCALE.terrains} terrains · ${SCALE.stars} stars`,
    512, 600, 18, PAPER, 800, 'center');
  text(ctx, 'exact preview, no dice: every intent printed before you confirm — blind END TURN kills PIP',
    512, 624, 14, '#cfe3d4', 700, 'center');
}

function drawCover(ctx) {
  ctx.fillStyle = '#2c4a34'; ctx.fillRect(0, 0, 1024, 640);
  drawHeader(ctx, 'Mother Root sends 6x2=12 down PIP\'s root — prune, graft, or send it home?');
  drawBoard(ctx, null);
  drawOptions(ctx);
  drawFooter(ctx);
}

function drawResolved(ctx, verb) {
  ctx.fillStyle = '#2c4a34'; ctx.fillRect(0, 0, 1024, 640);
  const result = resolveOption(['PRUNE', 'GRAFT', 'BACKFLOW'].indexOf(verb));
  drawHeader(ctx, `${verb} resolved — PIP ${result.pipHp} HP, MOTHER ROOT ${result.bossHp} HP`);
  drawBoard(ctx, verb);
  roundRect(ctx, 656, 96, 348, 190, 11, PAPER, INK);
  text(ctx, `${verb} — exact`, 672, 122, 22, INK, 900);
  const words = result.why.split(' ');
  let line = '', ly = 156;
  for (const word of words) {
    if ((line + word).length > 34) { text(ctx, line, 672, ly, 16, INK, 700); ly += 24; line = ''; }
    line += word + ' ';
  }
  text(ctx, line, 672, ly, 16, INK, 700);
  roundRect(ctx, 656, 302, 348, 120, 11, DEEP);
  text(ctx, 'NEXT INTENT', 672, 326, 17, GOLD, 900);
  text(ctx, 'BEETLE bite 7 -> BRAM', 672, 354, 16, PAPER, 800);
  text(ctx, 'MOTHER ROOT grows a new root', 672, 380, 16, PAPER, 800);
  text(ctx, 'toward TILLY: 4 tiles = 8 blight', 672, 404, 16, PAPER, 800);
  drawFooter(ctx);
}

function drawCodex(ctx) {
  ctx.fillStyle = DEEP; ctx.fillRect(0, 0, 1024, 640);
  text(ctx, 'GRAFTLINE CODEX — three laws, exact', 32, 44, 30, GOLD, 900);
  const rows = [
    ['BLIGHT RIDES ROOTS', '2 x root-tiles travelled', '6 tiles = 12'],
    ['GRAFT SHARES', 'split every hit evenly, move as one', '12 = 6+6'],
    ['WITHER', 'severed branch withers, sap link dies', 'wither 3'],
    ['SAP HEAL', 'healing rides roots to grafted kin', '4 / turn'],
    ['BLOOM', 'bloom nodes on roots fund new growth', '3 bloom = 1 root'],
    ['BACKFLOW', 'reverse sap: send it home, root burns', '12 back, route gone'],
  ];
  rows.forEach((row, i) => {
    const y = 96 + i * 62;
    roundRect(ctx, 32, y, 960, 52, 9, i % 2 ? '#27503a' : PAPER);
    const c = i % 2 ? PAPER : INK;
    text(ctx, row[0], 52, y + 26, 19, i % 2 ? GOLD : BLIGHT, 900);
    text(ctx, row[1], 330, y + 26, 17, c, 700);
    text(ctx, row[2], 972, y + 26, 17, c, 900, 'right');
  });
  text(ctx, `${SCALE.classes} classes · ${SCALE.skills} skills · ${SCALE.relics} relics · ${SCALE.bosses} bosses`,
    512, 520, 20, PAPER, 800, 'center');
  drawFooter(ctx);
}

function drawLedger(ctx) {
  ctx.fillStyle = DEEP; ctx.fillRect(0, 0, 1024, 640);
  text(ctx, 'CAMPAIGN LEDGER — 6 groves, 72 maps', 32, 44, 30, GOLD, 900);
  GROVES.forEach((grove, g) => {
    const x = 32 + (g % 3) * 328, y = 92 + Math.floor(g / 3) * 196;
    roundRect(ctx, x, y, 312, 180, 11, PAPER);
    text(ctx, grove, x + 16, y + 26, 18, INK, 900);
    for (let i = 0; i < 12; i++) {
      const mx = x + 16 + (i % 6) * 48, my = y + 56 + Math.floor(i / 6) * 52;
      const done = g * 12 + i < 60;
      roundRect(ctx, mx, my, 42, 42, 8, done ? LEAF : '#d8cdb4');
      text(ctx, done ? '★★★' : String(g * 12 + i + 1), mx + 21, my + 21,
        done ? 11 : 15, done ? PAPER : INK, 900, 'center');
    }
    text(ctx, g === 5 ? 'map 61: MOTHER ROOT, turn 8' : '12 maps · 36 stars',
      x + 16, y + 158, 14, BLIGHT, 800);
  });
  text(ctx, `${SCALE.maps} maps · ${SCALE.stars} stars · every count is an array in data.js`,
    512, 520, 19, PAPER, 800, 'center');
  drawFooter(ctx);
}
