import { useState } from 'react';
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
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`bg-card border-2 rounded-lg transition-all cursor-pointer ${
        isActive ? 'border-secondary shadow-lg ring-2 ring-secondary/30' : 'border-border opacity-80'
      }`}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Compact strip - always visible */}
      <div className="flex items-center gap-2 px-3 py-2">
        <img src={CLASS_CREST[player.playerClass]} alt="" className="w-7 h-7 flex-shrink-0" width={28} height={28} />
        <div className="flex-1 min-w-0 flex items-center gap-2">
          <span className="font-heading font-bold text-sm text-primary truncate">{player.name}</span>
          <span className={`text-xs font-semibold flex-shrink-0 ${
            player.playerClass === 'Duke' ? 'text-secondary' : player.playerClass === 'Knight' ? 'text-realm-green' : 'text-muted-foreground'
          }`}>{player.playerClass}</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-body flex-shrink-0">
          <span className="font-semibold text-secondary">💰{player.gold}</span>
          {player.debt > 0 && <span className="font-semibold text-debt-red">📜{player.debt}</span>}
          {player.hasProtection && <span title="Protected">🛡️</span>}
          {player.hardship && <span className="text-debt-red" title="Hardship">⚠️</span>}
        </div>
        <span className="text-xs font-heading text-muted-foreground flex-shrink-0 w-6 text-center">
          {player.position + 1 > 15 ? '✓' : player.position + 1}
        </span>
        <span className="text-xs text-muted-foreground">{expanded ? '▲' : '▼'}</span>
      </div>

      {/* Expanded card */}
      {expanded && (
        <div className="border-t border-border px-3 py-3 animate-fade-in">
          <div className="flex items-start gap-3">
            <img src={CLASS_CREST[player.playerClass]} alt="" className="w-14 h-14 flex-shrink-0" width={56} height={56} />
            <div className="min-w-0 flex-1">
              <div className="font-heading font-bold text-primary text-base truncate">{player.title}</div>
              <div className={`text-sm font-semibold mb-2 ${
                player.playerClass === 'Duke' ? 'text-secondary' : player.playerClass === 'Knight' ? 'text-realm-green' : 'text-muted-foreground'
              }`}>{player.playerClass}</div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm font-body">
                <div>💰 Gold: <span className="font-bold text-secondary">{player.gold}</span></div>
                <div>📜 Debt: <span className={`font-bold ${player.debt > 0 ? 'text-debt-red' : 'text-muted-foreground'}`}>{player.debt}</span></div>
                <div>🛡️ Protection: <span className="font-bold">{player.hasProtection ? 'Yes' : 'No'}</span></div>
                <div>📍 Stage: <span className="font-bold">{player.position + 1 > 15 ? 'Done' : `${player.position + 1}/15`}</span></div>
              </div>
              {player.hardship && (
                <div className="mt-2 text-sm text-debt-red font-bold">⚠️ Severe Financial Hardship</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
