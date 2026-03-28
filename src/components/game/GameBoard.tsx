import { useGame } from '@/game/GameContext';
import { STAGES } from '@/game/events';

const STAGE_ICONS: Record<number, string> = {
  1: '🎁', 2: '🌾', 3: '🏠', 4: '🐴', 5: '🏪', 6: '👑', 7: '⚕️', 8: '⚒️',
  9: '💸', 10: '📈', 11: '📋', 12: '🤒', 13: '🏡', 14: '🛤️', 15: '💰',
  16: '🤝', 17: '📋', 18: '🎲', 19: '⚖️', 20: '🏆',
};

export function GameBoard() {
  const { players, currentPlayerIndex } = useGame();
  const currentPlayer = players[currentPlayerIndex];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-4">
      <h3 className="font-heading font-bold text-sm text-primary mb-3">The Journey</h3>
      <div className="flex flex-wrap gap-1.5">
        {STAGES.map((stage, i) => {
          const stageNum = i + 1;
          const isCurrentStage = currentPlayer?.position === i;
          const isPast = currentPlayer?.position > i;
          // Check which players are on this stage
          const playersHere = players.filter(p => p.position === i);

          return (
            <div
              key={stageNum}
              className={`relative w-10 h-10 rounded flex items-center justify-center text-xs font-bold transition-all border ${
                isCurrentStage
                  ? 'bg-secondary text-secondary-foreground border-secondary shadow-md scale-110'
                  : isPast
                  ? 'bg-primary/20 text-primary border-primary/30'
                  : 'bg-muted text-muted-foreground border-border'
              }`}
              title={stage.name}
            >
              <span>{STAGE_ICONS[stageNum] || stageNum}</span>
              {playersHere.length > 0 && !isCurrentStage && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-secondary text-secondary-foreground text-[10px] flex items-center justify-center">
                  {playersHere.length}
                </span>
              )}
            </div>
          );
        })}
        {/* Finish */}
        <div className="w-10 h-10 rounded flex items-center justify-center text-xs font-bold bg-muted text-muted-foreground border border-border" title="End">
          🏁
        </div>
      </div>
    </div>
  );
}
