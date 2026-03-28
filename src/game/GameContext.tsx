import React, { createContext, useContext, useState, useCallback } from 'react';
import { Player, PlayerClass, Gender, GamePhase } from './types';
import { STAGES } from './events';
import { generateTitle, getRandomName, resetNamePool } from './names';

interface GameState {
  phase: GamePhase;
  players: Player[];
  currentPlayerIndex: number;
  lastMessage: string;
  showCheckpoint: boolean;
}

interface GameContextType extends GameState {
  setPlayerCount: (count: number) => void;
  setupPlayers: (configs: { name: string; gender: Gender }[]) => void;
  makeChoice: (choiceIndex: number) => void;
  nextPlayer: () => void;
  continueFromCheckpoint: () => void;
  resetGame: () => void;
  currentStage: typeof STAGES[0] | null;
}

const GameContext = createContext<GameContextType | null>(null);

function getRoleDistribution(count: number): PlayerClass[] {
  if (count === 3) return ['Duke', 'Peasant', 'Peasant'];
  if (count === 4) return ['Duke', 'Knight', 'Peasant', 'Peasant'];
  if (count === 5) return ['Duke', 'Knight', 'Peasant', 'Peasant', 'Peasant'];
  return ['Duke', 'Knight', 'Knight', 'Peasant', 'Peasant', 'Peasant'];
}

function getStartingGold(pc: PlayerClass): number {
  if (pc === 'Duke') return 15;
  if (pc === 'Knight') return 9;
  return 7;
}

function getStartingPassive(pc: PlayerClass): number {
  if (pc === 'Duke') return 2;
  return 0;
}

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>({
    phase: 'setup-count',
    players: [],
    currentPlayerIndex: 0,
    lastMessage: '',
    showCheckpoint: false,
  });

  const [playerCount, setPlayerCountState] = useState(0);
  const [pendingRoles, setPendingRoles] = useState<PlayerClass[]>([]);

  const setPlayerCount = useCallback((count: number) => {
    const roles = getRoleDistribution(count);
    setPlayerCountState(count);
    setPendingRoles(roles);
    resetNamePool();
    setState(prev => ({ ...prev, phase: 'setup-players' }));
  }, []);

  const setupPlayers = useCallback((configs: { name: string; gender: Gender }[]) => {
    const players: Player[] = configs.map((cfg, i) => {
      const pc = pendingRoles[i];
      const name = cfg.name || getRandomName();
      const title = generateTitle(name, pc, cfg.gender);
      return {
        id: i,
        name,
        gender: cfg.gender,
        playerClass: pc,
        title,
        gold: getStartingGold(pc),
        debt: 0,
        hasProtection: false,
        passiveIncomeBonus: getStartingPassive(pc),
        hardship: false,
        position: 0,
        decisions: {},
      };
    });
    setState({
      phase: 'playing',
      players,
      currentPlayerIndex: 0,
      lastMessage: '',
      showCheckpoint: false,
    });
  }, [pendingRoles]);

  const currentStage = state.phase === 'playing' && state.players.length > 0
    ? STAGES[state.players[state.currentPlayerIndex]?.position] ?? null
    : null;

  const makeChoice = useCallback((choiceIndex: number) => {
    setState(prev => {
      const player = prev.players[prev.currentPlayerIndex];
      const stage = STAGES[player.position];
      if (!stage) return prev;
      
      const { player: updatedPlayer, message } = stage.apply(player, choiceIndex);
      updatedPlayer.position = player.position + 1;
      
      const newPlayers = [...prev.players];
      newPlayers[prev.currentPlayerIndex] = updatedPlayer;

      // Check if this was a global event - apply to others too
      // (We process one at a time per spec, so just move to next player)
      
      // Check if checkpoint
      const isCheckpoint = stage.type === 'checkpoint';
      
      // Check if game is finished
      const allDone = newPlayers.every(p => p.position >= STAGES.length);
      
      return {
        ...prev,
        players: newPlayers,
        lastMessage: message,
        showCheckpoint: isCheckpoint,
        phase: allDone ? 'finished' : 'playing',
      };
    });
  }, []);

  const nextPlayer = useCallback(() => {
    setState(prev => {
      const nextIdx = (prev.currentPlayerIndex + 1) % prev.players.length;
      return { ...prev, currentPlayerIndex: nextIdx, lastMessage: '' };
    });
  }, []);

  const continueFromCheckpoint = useCallback(() => {
    setState(prev => ({ ...prev, showCheckpoint: false }));
  }, []);

  const resetGame = useCallback(() => {
    setState({
      phase: 'setup-count',
      players: [],
      currentPlayerIndex: 0,
      lastMessage: '',
      showCheckpoint: false,
    });
  }, []);

  return (
    <GameContext.Provider value={{
      ...state,
      setPlayerCount,
      setupPlayers,
      makeChoice,
      nextPlayer,
      continueFromCheckpoint,
      resetGame,
      currentStage,
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
