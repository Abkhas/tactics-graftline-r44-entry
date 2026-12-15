// GRAFTLINE simulation: you do not only move units, you grow
// the root network they stand on. Three laws, all exact, no
// dice, no hit percent anywhere:
//
//   BLIGHT RIDES ROOTS = 2 x root-tiles travelled. Anything sent
//     down a root — blight, sap, healing — arrives priced by
//     the length of root it rode.
//   GRAFT SHARES       = grafted units split every hit evenly
//     between them, and move as one body while grafted.
//   WITHER             = a severed branch withers for 3 and
//     loses its sap link: no more root-heal, no shared hits.
//
// Movement, healing, damage and the bloom economy all ride the
// same roots, so one prune rewires the whole battle. Every
// number printed on the cover comes from pricedOptions().

const BLIGHT_PER_TILE = 2;
const WITHER_DAMAGE = 3;
const SAP_HEAL_PER_TURN = 4;

function blightDamage(rootTiles) {
  return rootTiles * BLIGHT_PER_TILE;
}

function graftSplit(damage, bodies) {
  // Even split; any remainder lands on the first body.
  const each = Math.floor(damage / bodies);
  return { each, first: damage - each * (bodies - 1) };
}

// The cover position: map 61 of 72, Mother Root Grove, turn 8.
// Mother Root, the giant tree whose roots hold the grove, sends
// blight down Pip's own root: 6 root-tiles to Pip the sprout
// fox, who stands on that root with 10 HP and a bloom node.
const COVER = {
  map: 61,
  turn: 8,
  rootTiles: 6,
  pip: { name: 'PIP', hp: 10, bloom: 3 },
  bram: { name: 'BRAM', hp: 26 },
  tilly: { name: 'TILLY', hp: 16 },
  osk: { name: 'OSK', hp: 18, backpressure: 5 },
  boss: { name: 'MOTHER ROOT', hp: 58 },
};

function blindEndTurn() {
  const damage = blightDamage(COVER.rootTiles);
  return {
    rootTiles: COVER.rootTiles,
    damage,
    pipHpAfter: COVER.pip.hp - damage,
    pipDies: damage >= COVER.pip.hp,
    nextVictim: 'BRAM',
  };
}

function pricedOptions() {
  const blind = blindEndTurn();

  // 1 PRUNE: Tilly the mole cuts Pip's root at tile 3. The
  // blight has nowhere to ride and dies in the cut. Pip takes
  // only wither: the severed branch shrinks him for 3, and his
  // sap link is gone — no root-heal, no shared hits, and the
  // bloom node on his branch withers with it.
  const prunePipHp = COVER.pip.hp - WITHER_DAMAGE;

  // 2 GRAFT: Bram the badger grafts himself onto Pip's branch
  // before the blight lands. The 12 splits evenly, 6 and 6.
  // Price: while grafted the pair share EVERY hit and move as
  // one body — Bram gives up his own move and his bark shield
  // now covers two bodies at half strength.
  const split = graftSplit(blind.damage, 2);
  const graftPipHp = COVER.pip.hp - split.first;
  const graftBramHp = COVER.bram.hp - split.each;

  // 3 BACKFLOW: Osk the owl reverses the sap in Pip's root.
  // The blight rides the same 6 tiles back into Mother Root:
  // she takes the full 12, Pip takes nothing. Price: the root
  // burns out carrying it — that route is closed for the rest
  // of the map — and the backpressure hits Osk for 5.
  const backflowBossDamage = blightDamage(COVER.rootTiles);
  const backflowBossHp = COVER.boss.hp - backflowBossDamage;
  const backflowOskHp = COVER.osk.hp - COVER.osk.backpressure;

  return {
    blind,
    options: [
      {
        key: '1',
        verb: 'PRUNE',
        actor: 'TILLY',
        cutTile: 3,
        pipDamage: WITHER_DAMAGE,
        pipHpAfter: prunePipHp,
        price: `sap link cut: no root-heal ${SAP_HEAL_PER_TURN}/turn, bloom node withers`,
        priceShort: 'next hit on PIP is unshared',
      },
      {
        key: '2',
        verb: 'GRAFT',
        actor: 'BRAM',
        splitEach: split.each,
        pipDamage: split.first,
        pipHpAfter: graftPipHp,
        bramHpAfter: graftBramHp,
        price: 'pair shares EVERY hit, moves as one body',
        priceShort: 'BRAM loses his own move',
      },
      {
        key: '3',
        verb: 'BACKFLOW',
        actor: 'OSK',
        pipDamage: 0,
        pipHpAfter: COVER.pip.hp,
        bossDamage: backflowBossDamage,
        bossHpAfter: backflowBossHp,
        oskHpAfter: backflowOskHp,
        price: `root burns out, route closed; OSK backpressure -${COVER.osk.backpressure}`,
        priceShort: 'east root route gone all map',
      },
    ],
  };
}

// A tiny deterministic campaign step used by the playable
// board: apply one priced option, then the blight resolves.
function resolveOption(index) {
  const { options } = pricedOptions();
  const option = options[index];
  return {
    verb: option.verb,
    pipHp: option.pipHpAfter,
    bossHp: option.bossHpAfter ?? COVER.boss.hp,
    why: option.verb === 'GRAFT'
      ? 'WHY PIP LIVED: graft split the blight 12 = 6+6, ' +
        'PIP 10-6=4, BRAM 26-6=20. Ungrafted, 6 tiles x2 = 12 ' +
        'and 10 HP dies.'
      : option.verb === 'PRUNE'
        ? 'WHY PIP LIVED: the cut at tile 3 left the blight ' +
          'nowhere to ride. PIP paid only wither 3, 10-3=7, ' +
          'and lost his sap link.'
        : 'WHY THE BOSS TOOK IT: reversed sap rode the same ' +
          '6 root-tiles home, 6x2=12, MOTHER ROOT 58-12=46. ' +
          'The root burned out carrying it.',
  };
}
