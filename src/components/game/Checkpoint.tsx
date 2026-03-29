import { useGame } from '@/game/GameContext';
import { getClassLabel } from '@/game/names';

export function Checkpoint() {
  const { players, continueFromCheckpoint } = useGame();

  return (
    <div className="bg-card border-2 border-secondary rounded-lg p-6 shadow-lg animate-fade-in">
      <h2 className="text-2xl font-heading font-bold text-primary mb-4">📋 Status Checkpoint</h2>
      <p className="font-body text-lg text-foreground mb-6">The realm pauses to take stock of each soul's standing.</p>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 mb-6">
        {players.map(p => {
          const classLabel = getClassLabel(p.playerClass, p.gender);
          return (
            <div key={p.id} className="bg-background border border-border rounded-lg p-4">
              <div className="font-heading font-bold text-primary text-sm">{p.title}</div>
              <div className="text-xs text-muted-foreground font-semibold mb-2">{classLabel}</div>
              <div className="space-y-1 text-sm font-body">
                <div>💰 Gold: <span className="font-bold text-secondary">{p.gold}</span></div>
                <div>📜 Debt: <span className={`font-bold ${p.debt > 0 ? 'text-debt-red' : 'text-success-green'}`}>{p.debt}</span></div>
                <div>🛡️ Protection: <span className="font-bold">{p.hasProtection ? 'Yes' : 'No'}</span></div>
                {p.hardship && <div className="text-debt-red font-bold">⚠️ Severe Hardship</div>}
              </div>
            </div>
          );
        })}
      </div>
      <button
        onClick={continueFromCheckpoint}
        className="bg-primary text-primary-foreground font-heading font-bold text-lg px-8 py-3 rounded-lg hover:opacity-90 transition-opacity shadow-md"
      >
        Continue the Journey →
      </button>
    </div>
  );
}
