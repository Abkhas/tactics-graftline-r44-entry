# GRAFTLINE: blight=2x root-tiles — Mother Root sends 6x2=12 down Pip's root, 10 HP dies unless Tilly prunes (wither 3), Bram grafts (split 6+6) or Osk backflows it to the boss (58->46); 6 groves/72 maps/20 classes/108 skills/54 relics/14 bosses/216 stars

[![make.fun bounty](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-graftline-r44-entry/rank.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-graftline-r44-entry/reward.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)

You do not only move units — **you grow the root network they
stand on**. Movement, healing, damage and the bloom economy all
ride the same roots, and three exact laws interlock:
**blight = 2 x root-tiles travelled**, a **graft splits every
hit evenly** between the grafted pair, and a **severed branch
withers for 3** and loses its sap link. Six verbs work the same
roots: GROW, PRUNE, GRAFT, BACKFLOW, BLOOM, WITHER. No dice, no
hit%: every intent is printed exact before you confirm.

The cover decision (map 61 of 72, turn 8): Mother Root, the
giant tree whose roots hold the grove, sends blight down Pip
the sprout fox's own root. Six root-tiles at 2 each is 12, and
Pip has 10 HP.

- **Blind END TURN** — Pip is **DEAD** and the blight rides on
  toward Bram. Blind pressing is negative-EV.
- **1 PRUNE** — Tilly the mole cuts the root at tile 3; the
  blight has nowhere to ride. Pip pays only wither, 10->7.
  Price: his sap link is cut — no root-heal 4/turn, his bloom
  node withers, the next hit on him is unshared.
- **2 GRAFT** — Bram the badger grafts onto Pip's branch and
  the 12 splits 6+6: Pip 10->4, Bram 26->20. Price: the pair
  now shares EVERY hit and moves as one body; Bram loses his
  own move.
- **3 BACKFLOW** — Osk the owl reverses the sap and the blight
  rides the same 6 tiles home: Mother Root 58->46, Pip safe.
  Price: the root burns out carrying it, that route is closed
  all map, and the backpressure hits Osk 18->13.

6 groves, 72 maps, 20 classes, 108 skills, 54 relics, 14
bosses, 24 terrains, 216 stars — every count is an array in
`game/src/data.js`, every number on the sheet comes from
`game/src/sim.js` (`pricedOptions()`), node-verified.

## Play

Open `game/index.html` in desktop Chrome (static, offline, no
network). **1/2/3** decide the priced options, **E** ends the
turn blind, **C** codex, **L** campaign ledger, **R** reset.
Mouse clicks the option cards.

MIT licensed. Built for the make.fun turn-based tactics bounty above.
