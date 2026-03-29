import { useGame } from '@/game/GameContext';
import { PlayerPanel } from './PlayerPanel';
import { GameBoard } from './GameBoard';
import { EventCard } from './EventCard';
import { Checkpoint } from './Checkpoint';
import { getPlayerImage } from '@/game/portraits';
import { getClassLabel } from '@/game/names';
import dragonImg from '@/assets/dragon-decoration.png';

export function GameScreen() {
  const { players, currentPlayerIndex, showCheckpoint, currentStage } = useGame();
  const currentPlayer = players[currentPlayerIndex];
  const allDone = currentPlayer && currentPlayer.position >= 15;

  const playerImage = currentPlayer ? getPlayerImage(currentPlayer.portraitKey, currentPlayer.playerClass) : null;
  const classLabel = currentPlayer ? getClassLabel(currentPlayer.playerClass, currentPlayer.gender) : '';

  return (
    <div className="min-h-screen p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <img src={dragonImg} alt="" className="w-8 h-8 opacity-70" width={32} height={32} />
        <h1 className="text-xl md:text-2xl font-heading font-bold text-primary">The Unequal Kingdom</h1>
      </div>

      {/* Current Player Banner */}
      <div className="bg-primary text-primary-foreground rounded-lg px-4 py-3 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {playerImage && (
            <img
              src={playerImage.src}
              alt=""
              className={`flex-shrink-0 ${playerImage.isPortrait ? 'w-8 h-8 rounded-full object-cover border border-primary-foreground/30' : 'w-7 h-7'}`}
              width={32}
              height={32}
            />
          )}
          <span className="font-heading font-bold text-lg">
            Current Player: {currentPlayer?.title}
          </span>
        </div>
        <span className="text-sm font-body opacity-80">
          {classLabel} • Stage {(currentPlayer?.position ?? 0) + 1}/15
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        {/* Sidebar: Player Panels */}
        <div className="space-y-2">
          <h3 className="font-heading font-bold text-sm text-muted-foreground mb-1">Players</h3>
          {players.map((p, i) => (
            <PlayerPanel key={p.id} player={p} isActive={i === currentPlayerIndex} />
          ))}
        </div>

        {/* Main Area */}
        <div>
          <GameBoard />
          {showCheckpoint ? (
            <Checkpoint />
          ) : currentStage ? (
            <EventCard />
          ) : allDone ? (
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <p className="font-body text-lg">This player has completed all stages. Advancing to next player...</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
