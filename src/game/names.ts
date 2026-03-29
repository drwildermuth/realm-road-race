import { PlayerClass, Gender } from './types';

const NAMES = [
  'Alar', 'Rowan', 'Sable', 'Tarin', 'Merrit', 'Cael', 'Bryn', 'Vale',
  'Riven', 'Ellis', 'Arden', 'Corin', 'Dalen', 'Varyn'
];

const REGIONS = [
  'the Vale', 'the North', 'Highgarden', 'the Riverlands', "King's Landing", 'the Reach'
];

const PEASANT_SUFFIXES = [
  'of the Fields', 'of the Village', ', Child of the North',
  'of the Mill', 'of the River', 'of the Commons'
];

let usedNames: string[] = [];
let usedRegions: string[] = [];

export function resetNamePool() {
  usedNames = [];
  usedRegions = [];
}

export function getRandomName(): string {
  const available = NAMES.filter(n => !usedNames.includes(n));
  const name = available.length > 0
    ? available[Math.floor(Math.random() * available.length)]
    : NAMES[Math.floor(Math.random() * NAMES.length)];
  usedNames.push(name);
  return name;
}

function getRandomRegion(): string {
  const available = REGIONS.filter(r => !usedRegions.includes(r));
  const region = available.length > 0
    ? available[Math.floor(Math.random() * available.length)]
    : REGIONS[Math.floor(Math.random() * REGIONS.length)];
  usedRegions.push(region);
  return region;
}

export function generateTitle(name: string, playerClass: PlayerClass, gender: Gender): string {
  if (playerClass === 'Duke') {
    const region = getRandomRegion();
    if (gender === 'Man') return `Lord ${name} of ${region}`;
    if (gender === 'Woman') return `Lady ${name} of ${region}`;
    return `${name} of ${region}`;
  }
  if (playerClass === 'Knight') {
    const region = getRandomRegion();
    if (gender === 'Man') return `Ser ${name} of ${region}`;
    if (gender === 'Woman') return `Lady ${name} of ${region}`;
    return `${name} of ${region}`;
  }
  const suffix = PEASANT_SUFFIXES[Math.floor(Math.random() * PEASANT_SUFFIXES.length)];
  return `${name} ${suffix}`;
}

const DUKE_STORIES = [
  'Born into a lineage of rulers, raised in marble halls where servants outnumber family. The weight of privilege rests easily on these shoulders.',
  'Heir to vast estates and ancient titles. Educated by the finest tutors, trained in diplomacy and the art of maintaining power.',
  'Descended from conquerors who carved their domain from wilderness. The family coffers overflow with generations of accumulated wealth.',
];

const KNIGHT_STORIES = [
  'Earned a place of modest honour through years of loyal service. Neither wealthy nor poor — a sword and a name are the greatest assets.',
  'Rose from a respectable family to serve the realm with blade and oath. Comfortable enough to plan ahead, but never truly secure.',
  'Trained in arms and granted a small holding for faithful duty. The middle path between luxury and want.',
];

const PEASANT_STORIES = [
  'Born to the land, with calloused hands and a strong back. Every coin earned is a small victory against the endlessness of need.',
  'Child of farmers and labourers, inheriting nothing but a good name and the will to survive. The realm was not built for folk like these.',
  'Raised in a village where the harvest decides who eats and who goes hungry. Dreams cost nothing, but everything else has a price.',
];

export function generateBackgroundStory(playerClass: PlayerClass): string {
  const pool = playerClass === 'Duke' ? DUKE_STORIES : playerClass === 'Knight' ? KNIGHT_STORIES : PEASANT_STORIES;
  return pool[Math.floor(Math.random() * pool.length)];
}

// Legacy helper - still used for setup preview. For actual player assignment, use assignUniquePortraits.
export function getPortraitKey(playerClass: PlayerClass, gender: Gender): string {
  if (gender === 'Neutral') return 'crest';
  return `${playerClass.toLowerCase()}-${gender.toLowerCase()}-0`;
}

export function getClassLabel(playerClass: PlayerClass, gender: Gender): string {
  if (playerClass === 'Duke') {
    if (gender === 'Woman') return 'Duchess';
    if (gender === 'Neutral') return 'Noble';
    return 'Duke';
  }
  return playerClass;
}
