import { useState } from 'react';
import { useGame } from '@/game/GameContext';
import { Gender, PlayerClass } from '@/game/types';
import { getRandomName } from '@/game/names';
import crestDuke from '@/assets/crest-duke.png';
import crestKnight from '@/assets/crest-knight.png';
import crestPeasant from '@/assets/crest-peasant.png';

const CLASS_CREST: Record<PlayerClass, string> = {
  Duke: crestDuke,
  Knight: crestKnight,
  Peasant: crestPeasant,
};

const CLASS_COLORS: Record<PlayerClass, string> = {
  Duke: 'border-secondary',
  Knight: 'border-realm-green',
  Peasant: 'border-border',
};

function getRoleDistribution(count: number): PlayerClass[] {
  if (count === 3) return ['Duke', 'Peasant', 'Peasant'];
  if (count === 4) return ['Duke', 'Knight', 'Peasant', 'Peasant'];
  if (count === 5) return ['Duke', 'Knight', 'Peasant', 'Peasant', 'Peasant'];
  return ['Duke', 'Knight', 'Knight', 'Peasant', 'Peasant', 'Peasant'];
}

export function SetupPlayers() {
  const { setupPlayers, players } = useGame();
  // Infer count from how many players will be set up
  // We need to know the count - get it from the pending roles
  const count = players.length || 0;

  // We'll use a local state approach since we don't have count directly
  return <SetupPlayersInner />;
}

function SetupPlayersInner() {
  const { setupPlayers } = useGame();
  // We need to reconstruct count from URL or state - let's use a simpler approach
  // The GameContext should expose playerCount, but for now let's derive from phase
  
  return <SetupForm />;
}

function SetupForm() {
  const game = useGame();
  
  // We need player count - let's store it. The context moves to setup-players after setPlayerCount.
  // We'll read pendingRoles length... but it's not exposed. Let's add a workaround.
  // Actually let's just make this component receive the count from parent or detect from context.
  // Since we can't easily, let's ask the user again or store in localStorage.
  // Better approach: expose roles in context. For now, let's use a simple state.
  
  const [count] = useState(() => {
    // This is set when we enter setup-players phase
    return 4; // default, will be overridden
  });

  return null; // This needs rethinking
}

// Let me restructure this properly
export function SetupPlayersForm({ roles }: { roles: PlayerClass[] }) {
  const { setupPlayers } = useGame();
  const [configs, setConfigs] = useState<{ name: string; gender: Gender }[]>(
    roles.map(() => ({ name: '', gender: 'Man' as Gender }))
  );

  const updateConfig = (index: number, field: 'name' | 'gender', value: string) => {
    setConfigs(prev => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const handleSubmit = () => {
    // Fill in random names for empty ones
    const finalConfigs = configs.map(c => ({
      ...c,
      name: c.name.trim() || getRandomName(),
    }));
    setupPlayers(finalConfigs);
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-6 animate-fade-in">
      <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-8">
        Assemble the Council
      </h1>
      <div className="grid gap-4 w-full max-w-4xl md:grid-cols-2 lg:grid-cols-3">
        {roles.map((role, i) => (
          <div key={i} className={`bg-card border-2 ${CLASS_COLORS[role]} rounded-lg p-5 shadow-md`}>
            <div className="flex items-center gap-3 mb-4">
              <img src={CLASS_CREST[role]} alt="" className="w-12 h-12" width={48} height={48} />
              <div>
                <span className="font-heading font-bold text-lg text-primary">Player {i + 1}</span>
                <span className={`block text-sm font-semibold ${role === 'Duke' ? 'text-secondary' : role === 'Knight' ? 'text-realm-green' : 'text-muted-foreground'}`}>
                  {role}
                </span>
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
        ))}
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
