import portraitDukeMan from '@/assets/portrait-duke-man.jpg';
import portraitDukeWoman from '@/assets/portrait-duke-woman.jpg';
import portraitKnightMan from '@/assets/portrait-knight-man.jpg';
import portraitKnightWoman from '@/assets/portrait-knight-woman.jpg';
import portraitKnightMan2 from '@/assets/portrait-knight-man-2.jpg';
import portraitKnightWoman2 from '@/assets/portrait-knight-woman-2.jpg';
import portraitPeasantMan from '@/assets/portrait-peasant-man.jpg';
import portraitPeasantWoman from '@/assets/portrait-peasant-woman.jpg';
import portraitPeasantMan2 from '@/assets/portrait-peasant-man-2.jpg';
import portraitPeasantWoman2 from '@/assets/portrait-peasant-woman-2.jpg';
import portraitPeasantMan3 from '@/assets/portrait-peasant-man-3.jpg';
import portraitPeasantWoman3 from '@/assets/portrait-peasant-woman-3.jpg';
import crestDuke from '@/assets/crest-duke.png';
import crestKnight from '@/assets/crest-knight.png';
import crestPeasant from '@/assets/crest-peasant.png';
import { PlayerClass } from './types';

// Portrait pools: multiple variants per class+gender for unique assignment
const PORTRAIT_POOLS: Record<string, string[]> = {
  'duke-man': [portraitDukeMan],
  'duke-woman': [portraitDukeWoman],
  'knight-man': [portraitKnightMan, portraitKnightMan2],
  'knight-woman': [portraitKnightWoman, portraitKnightWoman2],
  'peasant-man': [portraitPeasantMan, portraitPeasantMan2, portraitPeasantMan3],
  'peasant-woman': [portraitPeasantWoman, portraitPeasantWoman2, portraitPeasantWoman3],
};

const CRESTS: Record<PlayerClass, string> = {
  Duke: crestDuke,
  Knight: crestKnight,
  Peasant: crestPeasant,
};

/**
 * Assign unique portrait keys to all players so no two share the same image.
 * Call once during setup. Returns an array of portraitKey strings (one per player).
 * For Neutral gender, returns 'crest'.
 */
export function assignUniquePortraits(
  roles: PlayerClass[],
  genders: ('Man' | 'Woman' | 'Neutral')[]
): string[] {
  // Track how many of each pool key have been used
  const usedCounts: Record<string, number> = {};

  return roles.map((role, i) => {
    const gender = genders[i];
    if (gender === 'Neutral') return 'crest';

    const poolKey = `${role.toLowerCase()}-${gender.toLowerCase()}`;
    const pool = PORTRAIT_POOLS[poolKey];
    if (!pool || pool.length === 0) return 'crest';

    const used = usedCounts[poolKey] ?? 0;
    // Pick the next variant in the pool (wraps if somehow exceeds, but shouldn't with 6 max players)
    const variantIndex = used % pool.length;
    usedCounts[poolKey] = used + 1;

    // Return a unique key like 'peasant-man-0', 'peasant-man-1', etc.
    return `${poolKey}-${variantIndex}`;
  });
}

/**
 * Get the image source for a portrait key.
 */
export function getPlayerImage(portraitKey: string, playerClass: PlayerClass): { src: string; isPortrait: boolean } {
  if (portraitKey === 'crest') {
    return { src: CRESTS[playerClass], isPortrait: false };
  }

  // Parse variant key like 'peasant-man-1'
  const lastDash = portraitKey.lastIndexOf('-');
  const poolKey = portraitKey.substring(0, lastDash);
  const variantIndex = parseInt(portraitKey.substring(lastDash + 1), 10);

  const pool = PORTRAIT_POOLS[poolKey];
  if (pool && !isNaN(variantIndex) && pool[variantIndex]) {
    return { src: pool[variantIndex], isPortrait: true };
  }

  // Fallback: try pool key directly (legacy keys like 'duke-man')
  if (PORTRAIT_POOLS[portraitKey]?.[0]) {
    return { src: PORTRAIT_POOLS[portraitKey][0], isPortrait: true };
  }

  return { src: CRESTS[playerClass], isPortrait: false };
}
