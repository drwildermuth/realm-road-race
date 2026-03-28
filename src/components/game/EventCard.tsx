import { useState } from 'react';
import { useGame } from '@/game/GameContext';

export function EventCard() {
  const { players, currentPlayerIndex, currentStage, makeChoice, nextPlayer, lastMessage } = useGame();
  const [chosen, setChosen] = useState(false);

  const player = players[currentPlayerIndex];
  if (!player || !currentStage) return null;

  const options = currentStage.getOptions(player);

  const handleChoice = (index: number) => {
    if (options[index].disabled) return;
    makeChoice(index);
    setChosen(true);
  };

  const handleNext = () => {
    setChosen(false);
    nextPlayer();
  };

  return (
    <div className="bg-card border-2 border-border rounded-lg p-6 shadow-lg animate-fade-in">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-heading font-semibold text-muted-foreground">
          Stage {player.position + 1} of 15
        </span>
        {currentStage.type === 'global' && (
          <span className="text-xs bg-secondary/20 text-secondary px-2 py-0.5 rounded font-semibold">
            All Players
          </span>
        )}
      </div>
      <h2 className="text-2xl font-heading font-bold text-primary mb-2">{currentStage.name}</h2>
      <p className="text-lg font-body text-foreground mb-4">{currentStage.description}</p>

      {/* Player Decision prompt */}
      {!chosen && (
        <div className="bg-secondary/10 border border-secondary/30 rounded-lg px-4 py-2 mb-4">
          <p className="font-heading font-bold text-secondary text-base">
            Player Decision: {player.title}, choose your action.
          </p>
        </div>
      )}

      {!chosen ? (
        <div className="space-y-3">
          {options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleChoice(i)}
              disabled={opt.disabled}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                opt.disabled
                  ? 'bg-muted/50 border-border text-muted-foreground cursor-not-allowed'
                  : 'bg-background border-border hover:border-secondary hover:shadow-md cursor-pointer'
              }`}
            >
              <span className="font-heading font-bold text-base">{opt.label}</span>
              <span className="block text-sm font-body text-muted-foreground mt-1">{opt.description}</span>
              {opt.disabled && opt.disabledReason && (
                <span className="block text-sm font-body text-debt-red mt-1 italic">{opt.disabledReason}</span>
              )}
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <p className="text-lg font-body font-semibold text-primary">{lastMessage}</p>
          </div>
          {player.hardship && (
            <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3">
              <p className="text-sm font-body font-bold text-debt-red">⚠️ You are in severe financial hardship.</p>
            </div>
          )}
          <button
            onClick={handleNext}
            className="bg-primary text-primary-foreground font-heading font-bold text-lg px-8 py-3 rounded-lg hover:opacity-90 transition-opacity shadow-md"
          >
            Next Player →
          </button>
        </div>
      )}
    </div>
  );
}
