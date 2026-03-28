import { useGame } from '@/game/GameContext';
import dragonImg from '@/assets/dragon-decoration.png';

export function SetupCount() {
  const { setPlayerCount } = useGame();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 animate-fade-in">
      <img src={dragonImg} alt="" className="w-24 h-24 mb-4 opacity-80" width={96} height={96} />
      <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2 text-center">
        The Unequal Kingdom
      </h1>
      <p className="text-xl md:text-2xl font-heading text-secondary mb-10 text-center">
        Council of the Realm
      </p>
      <div className="bg-card border-2 border-border rounded-lg p-8 max-w-md w-full shadow-lg">
        <h2 className="text-2xl font-heading font-semibold text-primary mb-6 text-center">
          How many players are in this game?
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {[2, 3, 4, 5, 6].map(n => (
            <button
              key={n}
              onClick={() => setPlayerCount(n)}
              className={`bg-primary text-primary-foreground font-heading font-bold text-2xl py-4 rounded-lg hover:opacity-90 transition-opacity shadow-md ${
                n === 2 ? 'col-span-2' : ''
              }`}
            >
              {n} Players
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
