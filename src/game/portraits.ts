import portraitDukeMan from '@/assets/portrait-duke-man.jpg';
import portraitDukeWoman from '@/assets/portrait-duke-woman.jpg';
import portraitKnightMan from '@/assets/portrait-knight-man.jpg';
import portraitKnightWoman from '@/assets/portrait-knight-woman.jpg';
import portraitPeasantMan from '@/assets/portrait-peasant-man.jpg';
import portraitPeasantWoman from '@/assets/portrait-peasant-woman.jpg';
import crestDuke from '@/assets/crest-duke.png';
import crestKnight from '@/assets/crest-knight.png';
import crestPeasant from '@/assets/crest-peasant.png';
import { PlayerClass } from './types';

const PORTRAITS: Record<string, string> = {
  'duke-man': portraitDukeMan,
  'duke-woman': portraitDukeWoman,
  'knight-man': portraitKnightMan,
  'knight-woman': portraitKnightWoman,
  'peasant-man': portraitPeasantMan,
  'peasant-woman': portraitPeasantWoman,
};

const CRESTS: Record<PlayerClass, string> = {
  Duke: crestDuke,
  Knight: crestKnight,
  Peasant: crestPeasant,
};

export function getPlayerImage(portraitKey: string, playerClass: PlayerClass): { src: string; isPortrait: boolean } {
  if (portraitKey !== 'crest' && PORTRAITS[portraitKey]) {
    return { src: PORTRAITS[portraitKey], isPortrait: true };
  }
  return { src: CRESTS[playerClass], isPortrait: false };
}
