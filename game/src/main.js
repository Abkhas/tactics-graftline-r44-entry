// GRAFTLINE entry point: canvas, keyboard, mouse, screen state.
// Keys 1/2/3 decide the priced options, E ends the turn blind,
// C opens the codex, L the campaign ledger, R resets to the cover.

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
let screen = params.get('screen') || 'cover';
let resolvedVerb = params.get('verb') || 'GRAFT';
let lastResult = null;

function draw() {
  if (screen === 'resolved') drawResolved(ctx, resolvedVerb);
  else if (screen === 'codex') drawCodex(ctx);
  else if (screen === 'ledger') drawLedger(ctx);
  else drawCover(ctx);
  if (lastResult) {
    ctx.fillStyle = 'rgba(29,59,42,.94)';
    ctx.fillRect(150, 250, 724, 92);
    ctx.fillStyle = '#fdf6e3';
    ctx.font = '800 21px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(lastResult, 512, 286);
    ctx.font = '700 16px system-ui, sans-serif';
    ctx.fillText('press R to decide again, C codex, L ledger', 512, 318);
  }
}

function decide(index) {
  const result = resolveOption(index);
  resolvedVerb = result.verb;
  screen = 'resolved';
  lastResult = `${result.verb}: Pip ${result.pipHp} HP, Mother Root ${result.bossHp} HP`;
  draw();
}

addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === '1' || key === '2' || key === '3') decide(Number(key) - 1);
  else if (key === 'e') {
    const blind = blindEndTurn();
    screen = 'resolved';
    resolvedVerb = 'GRAFT';
    lastResult = `BLIND END TURN: Pip takes ${blind.damage} and dies. Negative-EV.`;
    draw();
  } else if (key === 'c') { screen = 'codex'; lastResult = null; draw(); }
  else if (key === 'l') { screen = 'ledger'; lastResult = null; draw(); }
  else if (key === 'r') { screen = 'cover'; lastResult = null; draw(); }
});

canvas.addEventListener('click', (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (1024 / rect.width);
  const y = (event.clientY - rect.top) * (640 / rect.height);
  if (screen === 'cover' && x > 648) {
    for (let i = 0; i < 3; i++) {
      if (y > 96 + i * 104 && y < 190 + i * 104) decide(i);
    }
  }
});

draw();
