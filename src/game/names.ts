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

export function generateTitle(name: string, playerClass: 'Duke' | 'Knight' | 'Peasant', gender: 'Man' | 'Woman' | 'Neutral'): string {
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
  // Peasant
  const suffix = PEASANT_SUFFIXES[Math.floor(Math.random() * PEASANT_SUFFIXES.length)];
  return `${name} ${suffix}`;
}
