// GRAFTLINE content tables. Every scale count printed on the
// sheet is the length of one of these arrays — nothing is
// claimed that is not in the data.

const GROVES = [
  'First Furrow', 'The Grafting Yard', 'Blight Hollow',
  'Sapmother Deep', 'The Withered Court', 'Mother Root Grove',
];

const MAP_WORDS = [
  'Furrow', 'Rootgate', 'Bloomfield', 'Pruning Stair',
  'Sapwell', 'Graft Arch', 'Witherbed', 'Barkwall',
  'Seedvault', 'Thornbridge', 'Heartwood', 'Mother Root',
];
const MAPS = GROVES.flatMap((grove, g) =>
  MAP_WORDS.map((word, i) => ({
    name: `${grove} ${word}`,
    grove,
    stars: 3,
    boss: i === MAP_WORDS.length - 1,
    rootTiles: 18 + ((g * 7 + i * 3) % 14),
  })));

const CLASSES = [
  'Sprout Fox', 'Badger Graftwright', 'Mole Pruner', 'Owl Flowkeeper',
  'Hare Seedrunner', 'Boar Barkbreaker', 'Thorn Fox', 'Root Badger',
  'Deep Mole', 'Sap Owl', 'Bloom Hare', 'Heart Boar',
  'Graft Fox', 'Wither Badger', 'Stone Mole', 'Backflow Owl',
  'Petal Hare', 'Old Boar', 'Blight Fox', 'Saint Badger',
];

const SKILL_HEADS = [
  'Grow', 'Prune', 'Graft', 'Backflow', 'Bloom', 'Wither',
  'Sap', 'Root', 'Bark', 'Seed', 'Thorn', 'Heart',
];
const SKILL_TAILS = [
  'the Long Root', 'the Blight Line', 'the Old Graft',
  'the Sapwell', 'the Withered Branch', 'the Bloom Node',
  'the Heartwood', 'the Mother Root', 'the First Furrow',
];
const SKILLS = SKILL_HEADS.flatMap((head) =>
  SKILL_TAILS.map((tail) => `${head} ${tail}`));

const RELIC_KINDS = ['Shears', 'Seed', 'Bark', 'Vial', 'Ring', 'Saw'];
const RELIC_OWNERS = [
  'the First Graftwright', 'Mother Root', 'the Withered Saint',
  'Old Bram', 'the Bloom Court', 'the Sap King',
  'Saint Tilly', 'the Ninth Root', 'the Pruning Judge',
];
const RELICS = RELIC_OWNERS.flatMap((owner) =>
  RELIC_KINDS.map((kind) => `${kind} of ${owner}`));

const BOSSES = [
  'Mother Root', 'the Sap King', 'Grandfather Bark', 'the Ninth Root',
  'Aunt Witherbed', 'the Blighted Saint', 'Old Man Backflow',
  'the Bloom Court Judge', 'Sister Seedvault', 'the Heartwood Maw',
  'King Thornbridge', 'the Last Graftwright', 'the Pruning Judge',
  'the Withered Court',
];

const TERRAINS = [
  'Root tile', 'Bloom node', 'Graft arch', 'Prune point',
  'Sapwell', 'Witherbed', 'Barkwall', 'Seedvault',
  'Thornbridge', 'Heartwood', 'Blight line', 'Furrow',
  'Rootgate', 'Bloomfield', 'Pruning stair', 'Old graft',
  'Burnt root', 'Young shoot', 'Moss stone', 'Ant hill',
  'Fungus ring', 'Dry branch', 'Wet loam', 'Stone root',
];

const VERBS = ['GROW', 'PRUNE', 'GRAFT', 'BACKFLOW', 'BLOOM', 'WITHER'];

const SCALE = {
  groves: GROVES.length,
  maps: MAPS.length,
  classes: CLASSES.length,
  skills: SKILLS.length,
  relics: RELICS.length,
  bosses: BOSSES.length,
  terrains: TERRAINS.length,
  stars: MAPS.reduce((sum, map) => sum + map.stars, 0),
};
