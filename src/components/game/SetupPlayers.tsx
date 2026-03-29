import { useState, useMemo } from 'react';
import { useGame } from '@/game/GameContext';
import { Gender, PlayerClass } from '@/game/types';
import { getRandomName, getClassLabel } from '@/game/names';
import { getPlayerImage, assignUniquePortraits } from '@/game/portraits';

const CLASS_BORDER: Record<PlayerClass, string> = {
  Duke: 'border-secondary',
  Knight: 'border-realm-green',
  Peasant: 'border-border',
};

export function SetupPlayers() {
  const { pendingRoles, setupPlayers } = useGame();
  const [configs, setConfigs] = useState<{ name: string; gender: Gender }[]>(
    pendingRoles.map(() => ({ name: '', gender: 'Man' as Gender }))
  );

  // Compute unique portrait keys reactively based on current gender selections
  const uniqueKeys = useMemo(
    () => assignUniquePortraits(pendingRoles, configs.map(c => c.gender)),
    [pendingRoles, configs]
  );

  const updateConfig = (index: number, field: 'name' | 'gender', value: string) => {
    setConfigs(prev => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const handleSubmit = () => {
    const finalConfigs = configs.map(c => ({
      ...c,
      name: c.name.trim() || getRandomName(),
    }));
    setupPlayers(finalConfigs);
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-6 animate-fade-in">
      <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-2">
        Assemble the Council
      </h1>
      <p className="font-body text-lg text-muted-foreground mb-8">Name your players and choose their presentation.</p>
      <div className="grid gap-4 w-full max-w-4xl md:grid-cols-2 lg:grid-cols-3">
        {pendingRoles.map((role, i) => {
          const portraitKey = uniqueKeys[i];
          const { src: imageSrc, isPortrait } = getPlayerImage(portraitKey, role);
          const classLabel = getClassLabel(role, configs[i].gender);
          return (
            <div key={i} className={`bg-card border-2 ${CLASS_BORDER[role]} rounded-lg p-5 shadow-md`}>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={imageSrc}
                  alt=""
                  className={`flex-shrink-0 ${isPortrait ? 'w-14 h-14 rounded-lg object-cover shadow' : 'w-12 h-12'}`}
                  width={isPortrait ? 56 : 48}
                  height={isPortrait ? 56 : 48}
                />
                <div>
                  <span className="font-heading font-bold text-lg text-primary">Player {i + 1}</span>
                  <span className={`block text-sm font-semibold ${
                    role === 'Duke' ? 'text-secondary' : role === 'Knight' ? 'text-realm-green' : 'text-muted-foreground'
                  }`}>{classLabel} • {role === 'Duke' ? '15 gold' : role === 'Knight' ? '9 gold' : '7 gold'}</span>
                </div>
              </div>
              <input
                type="text"
                placeholder="Enter name (or leave blank)"
                value={configs[i].name}
                onChange={e => updateConfig(i, 'name', e.target.value)}
                className="w-full mb-3 px-3 py-2 rounded border border-border bg-background text-foreground font-body text-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <div className="flex gap-2">
                {(['Man', 'Woman', 'Neutral'] as Gender[]).map(g => (
                  <button
                    key={g}
                    onClick={() => updateConfig(i, 'gender', g)}
                    className={`flex-1 py-2 rounded font-body font-semibold text-sm transition-all ${
                      configs[i].gender === g
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-border'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <button
        onClick={handleSubmit}
        className="mt-8 bg-primary text-primary-foreground font-heading font-bold text-xl px-10 py-4 rounded-lg hover:opacity-90 transition-opacity shadow-lg"
      >
        Begin the Journey
      </button>
    </div>
  );
}
