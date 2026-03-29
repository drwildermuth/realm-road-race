import { useGame } from '@/game/GameContext';
import { getClassLabel } from '@/game/names';
import crestDuke from '@/assets/crest-duke.png';
import crestKnight from '@/assets/crest-knight.png';
import crestPeasant from '@/assets/crest-peasant.png';
import dragonImg from '@/assets/dragon-decoration.png';

const CLASS_CREST: Record<string, string> = { Duke: crestDuke, Knight: crestKnight, Peasant: crestPeasant };

export function FinalResults() {
  const { players, resetGame } = useGame();

  const ranked = [...players].sort((a, b) => {
    const wealthA = a.gold - a.debt;
    const wealthB = b.gold - b.debt;
    return wealthB - wealthA;
  });

  return (
    <div className="flex flex-col items-center min-h-screen p-6 animate-fade-in">
      <img src={dragonImg} alt="" className="w-16 h-16 mb-3 opacity-80" width={64} height={64} />
      <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-2 text-center">
        The Journey Ends
      </h1>
      <p className="font-body text-lg text-muted-foreground mb-8 text-center">
        The Council reviews each soul's fate.
      </p>
      <div className="w-full max-w-2xl space-y-4 mb-8">
        {ranked.map((p, i) => {
          const netWealth = p.gold - p.debt;
          const classLabel = getClassLabel(p.playerClass, p.gender);
          return (
            <div key={p.id} className={`bg-card border-2 rounded-lg p-5 flex items-center gap-4 shadow-md ${
              i === 0 ? 'border-secondary' : 'border-border'
            }`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-lg ${
                i === 0 ? 'bg-secondary text-secondary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {i + 1}
              </div>
              <img src={CLASS_CREST[p.playerClass]} alt="" className="w-12 h-12" width={48} height={48} />
              <div className="flex-1 min-w-0">
                <div className="font-heading font-bold text-primary truncate">{p.title}</div>
                <div className="text-xs text-muted-foreground font-semibold">{classLabel}</div>
              </div>
              <div className="text-right">
                <div className="font-heading font-bold text-xl text-secondary">{netWealth} gold</div>
                <div className="text-xs font-body text-muted-foreground">
                  {p.gold} gold {p.debt > 0 && <span className="text-debt-red">/ {p.debt} debt</span>}
                </div>
                {p.hardship && <div className="text-xs text-debt-red font-bold">⚠️ Hardship</div>}
              </div>
            </div>
          );
        })}
      </div>
      <button
        onClick={resetGame}
        className="bg-primary text-primary-foreground font-heading font-bold text-lg px-10 py-4 rounded-lg hover:opacity-90 transition-opacity shadow-lg"
      >
        Play Again
      </button>
    </div>
  );
}
