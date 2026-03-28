import { Player } from '@/game/types';
import crestDuke from '@/assets/crest-duke.png';
import crestKnight from '@/assets/crest-knight.png';
import crestPeasant from '@/assets/crest-peasant.png';

const CLASS_CREST: Record<string, string> = {
  Duke: crestDuke,
  Knight: crestKnight,
  Peasant: crestPeasant,
};

interface Props {
  player: Player;
  isActive: boolean;
}

export function PlayerPanel({ player, isActive }: Props) {
  return (
    <div className={`bg-card border-2 rounded-lg p-3 transition-all ${
      isActive ? 'border-secondary shadow-lg ring-2 ring-secondary/30 scale-[1.02]' : 'border-border opacity-80'
    }`}>
      <div className="flex items-center gap-2 mb-2">
        <img src={CLASS_CREST[player.playerClass]} alt="" className="w-10 h-10" width={40} height={40} />
        <div className="min-w-0">
          <div className="font-heading font-bold text-sm text-primary truncate">{player.title}</div>
          <div className={`text-xs font-semibold ${
            player.playerClass === 'Duke' ? 'text-secondary' : player.playerClass === 'Knight' ? 'text-realm-green' : 'text-muted-foreground'
          }`}>{player.playerClass}</div>
        </div>
      </div>
      <div className="flex gap-3 text-sm font-body">
        <span className="font-semibold">
          💰 <span className="text-secondary">{player.gold}</span>
        </span>
        {player.debt > 0 && (
          <span className="font-semibold text-debt-red">
            📜 Debt: {player.debt}
          </span>
        )}
        {player.hasProtection && <span title="Protected">🛡️</span>}
        {player.hardship && <span className="text-debt-red font-bold" title="Severe Hardship">⚠️</span>}
      </div>
    </div>
  );
}
