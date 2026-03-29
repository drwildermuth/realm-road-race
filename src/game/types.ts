export type PlayerClass = 'Duke' | 'Knight' | 'Peasant';
export type Gender = 'Man' | 'Woman' | 'Neutral';

export interface Player {
  id: number;
  name: string;
  gender: Gender;
  playerClass: PlayerClass;
  title: string;
  gold: number;
  debt: number;
  hasProtection: boolean;
  passiveIncomeBonus: number;
  hardship: boolean;
  position: number;
  backgroundStory: string;
  portraitKey: string; // e.g. 'duke-man', 'knight-woman', or 'crest' for neutral
  decisions: {
    housing?: 'build' | 'rent' | 'stay';
    transport?: 'horse' | 'rent' | 'walk';
    community?: 'pay' | 'skip';
  };
}

export interface EventOption {
  label: string;
  description: string;
  disabled?: boolean;
  disabledReason?: string;
}

export interface StageEvent {
  id: number;
  name: string;
  description: string;
  type: 'individual' | 'global' | 'checkpoint';
  eventType: 'decision' | 'consequence' | 'checkpoint';
  getOptions: (player: Player) => EventOption[];
  apply: (player: Player, choiceIndex: number) => { player: Player; message: string };
}

export type GamePhase = 'setup-count' | 'setup-players' | 'playing' | 'finished';
