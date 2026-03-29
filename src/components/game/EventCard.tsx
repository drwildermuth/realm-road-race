import { useState } from 'react';
import { useGame } from '@/game/GameContext';
import { getClassLabel } from '@/game/names';

// Dynamic stage name/description based on player state
function getStageMeta(stage: ReturnType<typeof useGame>['currentStage'], player: ReturnType<typeof useGame>['players'][0]) {
  if (!stage || !player) return { name: '', description: '' };
  
  // Stage 13 special: conditional name/description
  if (stage.id === 13) {
    if (player.debt > 0) {
      return {
        name: "The Moneylender's Shadow",
        description: 'Debts are called in. The moneylender\'s agents arrive to collect, and the roads reveal their toll.',
      };
    }
    return {
      name: 'The Fruits of Prudence',
      description: 'Your careful management of coin bears fruit. The roads and your earlier choices shape this moment of calm.',
    };
  }

  // Stage 9 (Illness): adapt text to protection status
  if (stage.id === 9) {
    if (player.hasProtection) {
      return {
        name: 'Plague Sweeps the Land',
        description: 'A sickness spreads through the villages after a harsh winter. But the healer\'s ward protects you.',
      };
    }
    return {
      name: 'Plague Sweeps the Land',
      description: 'A sickness spreads through the villages after a harsh winter. You have no healer\'s protection — the consequences may be severe.',
    };
  }

  return { name: stage.name, description: stage.description };
}

export function EventCard() {
  const { players, currentPlayerIndex, currentStage, makeChoice, nextPlayer, lastMessage, lastEventTitle } = useGame();
  const [chosen, setChosen] = useState(false);

  const player = players[currentPlayerIndex];
  if (!player || !currentStage) return null;

  const { name: stageName, description: stageDesc } = getStageMeta(currentStage, player);
  const options = currentStage.getOptions(player);
  const isDecision = currentStage.eventType === 'decision';
  const classLabel = getClassLabel(player.playerClass, player.gender);

  const handleChoice = (index: number) => {
    if (options[index].disabled) return;
    makeChoice(index);
    setChosen(true);
  };

  const handleAcknowledge = () => {
    // For consequence events, auto-select the single option
    makeChoice(0);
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
        {!isDecision && currentStage.eventType !== 'checkpoint' && (
          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-semibold">
            Consequence
          </span>
        )}
      </div>
      <h2 className="text-2xl font-heading font-bold text-primary mb-2">
        {chosen ? lastEventTitle : stageName}
      </h2>

      {!chosen ? (
        <>
          {/* STATE 1: DECISION or PRE-CONSEQUENCE — show setup text + options */}
          <p className="text-lg font-body text-foreground mb-4">{stageDesc}</p>
          {isDecision ? (
            <>
              <div className="bg-secondary/10 border border-secondary/30 rounded-lg px-4 py-2 mb-4">
                <p className="font-heading font-bold text-secondary text-base">
                  Player Decision: {player.title}, choose your action.
                </p>
              </div>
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
            </>
          ) : (
            <>
              <div className="bg-muted/30 border border-border rounded-lg p-4 mb-4">
                <p className="font-body text-base text-foreground">
                  <span className="font-heading font-bold">{options[0]?.label}:</span>{' '}
                  {options[0]?.description}
                </p>
              </div>
              <button
                onClick={handleAcknowledge}
                className="bg-primary text-primary-foreground font-heading font-bold text-lg px-8 py-3 rounded-lg hover:opacity-90 transition-opacity shadow-md"
              >
                Acknowledge and Continue
              </button>
            </>
          )}
        </>
      ) : (
        <>
          {/* STATE 2: OUTCOME — show ONLY the result, no setup text */}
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
              Acknowledge and Continue
            </button>
          </div>
        </>
      )}
    </div>
  );
}
