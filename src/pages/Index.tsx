import { GameProvider, useGame } from '@/game/GameContext';
import { SetupCount } from '@/components/game/SetupCount';
import { SetupPlayers } from '@/components/game/SetupPlayers';
import { GameScreen } from '@/components/game/GameScreen';
import { FinalResults } from '@/components/game/FinalResults';
import { GameRules } from '@/components/game/GameRules';

function GameRouter() {
  const { phase } = useGame();

  return (
    <>
      <GameRules />
      {phase === 'setup-count' && <SetupCount />}
      {phase === 'setup-players' && <SetupPlayers />}
      {phase === 'playing' && <GameScreen />}
      {phase === 'finished' && <FinalResults />}
    </>
  );
}

const Index = () => (
  <GameProvider>
    <GameRouter />
  </GameProvider>
);

export default Index;
