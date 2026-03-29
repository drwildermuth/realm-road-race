import React, { createContext, useContext, useState, useCallback } from 'react';
import { Player, PlayerClass, Gender, GamePhase } from './types';
import { STAGES, applyGold } from './events';
import { generateTitle, getRandomName, resetNamePool, generateBackgroundStory, getPortraitKey, getClassLabel } from './names';

interface GameState {
  phase: GamePhase;
  players: Player[];
  currentPlayerIndex: number;
  lastMessage: string;
  showCheckpoint: boolean;
  pendingRoles: PlayerClass[];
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
  if (count === 2) return ['Duke', 'Peasant'];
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
    pendingRoles: [],
  });

  const setPlayerCount = useCallback((count: number) => {
    const roles = getRoleDistribution(count);
    resetNamePool();
    setState(prev => ({ ...prev, phase: 'setup-players', pendingRoles: roles }));
  }, []);

  const setupPlayers = useCallback((configs: { name: string; gender: Gender }[]) => {
    setState(prev => {
      const players: Player[] = configs.map((cfg, i) => {
        const pc = prev.pendingRoles[i];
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
          backgroundStory: generateBackgroundStory(pc),
          portraitKey: getPortraitKey(pc, cfg.gender),
          decisions: {},
        };
      });
      return {
        ...prev,
        phase: 'playing' as GamePhase,
        players,
        currentPlayerIndex: 0,
        lastMessage: '',
        showCheckpoint: false,
      };
    });
  }, []);

  const currentPlayer = state.players[state.currentPlayerIndex];
  const currentStage = state.phase === 'playing' && currentPlayer
    ? STAGES[currentPlayer.position] ?? null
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

      // Interest flow: if borrowing occurred (debt increased), Duke/Duchess gets +2
      const debtIncrease = updatedPlayer.debt - player.debt;
      let interestMsg = '';
      if (debtIncrease > 0 && updatedPlayer.playerClass !== 'Duke') {
        const dukeIdx = newPlayers.findIndex(p => p.playerClass === 'Duke');
        if (dukeIdx >= 0) {
          newPlayers[dukeIdx] = applyGold({ ...newPlayers[dukeIdx], decisions: { ...newPlayers[dukeIdx].decisions } }, 2);
          const duke = newPlayers[dukeIdx];
          const dukeLabel = duke.gender === 'Woman' ? 'Lady' : duke.gender === 'Man' ? 'Lord' : '';
          const dukeDisplay = dukeLabel ? `${dukeLabel} ${duke.name}` : duke.name;
          interestMsg = ` ${dukeDisplay} gains +2 gold from this loan.`;
        }
      }

      const isCheckpoint = stage.type === 'checkpoint';
      const allDone = newPlayers.every(p => p.position >= STAGES.length);

      return {
        ...prev,
        players: newPlayers,
        lastMessage: message + interestMsg,
        showCheckpoint: isCheckpoint,
        phase: allDone ? 'finished' as GamePhase : prev.phase,
      };
    });
  }, []);

  const nextPlayer = useCallback(() => {
    setState(prev => {
      let nextIdx = (prev.currentPlayerIndex + 1) % prev.players.length;
      let attempts = 0;
      while (prev.players[nextIdx].position >= STAGES.length && attempts < prev.players.length) {
        nextIdx = (nextIdx + 1) % prev.players.length;
        attempts++;
      }
      if (attempts >= prev.players.length) {
        return { ...prev, phase: 'finished' as GamePhase };
      }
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
      pendingRoles: [],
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
