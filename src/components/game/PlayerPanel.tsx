import { useState } from 'react';
import { Player } from '@/game/types';
import { getPlayerImage } from '@/game/portraits';
import { getClassLabel } from '@/game/names';

interface Props {
  player: Player;
  isActive: boolean;
}

export function PlayerPanel({ player, isActive }: Props) {
  const [expanded, setExpanded] = useState(false);
  const { src: imageSrc, isPortrait } = getPlayerImage(player.portraitKey, player.playerClass);
  const classLabel = getClassLabel(player.playerClass, player.gender);

  return (
    <div
      className={`bg-card border-2 rounded-lg transition-all cursor-pointer ${
        isActive ? 'border-secondary shadow-lg ring-2 ring-secondary/30' : 'border-border opacity-80'
      }`}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Compact strip - always visible */}
      <div className="flex items-center gap-2 px-3 py-2">
        <img
          src={imageSrc}
          alt=""
          className={`flex-shrink-0 ${isPortrait ? 'w-8 h-8 rounded-full object-cover' : 'w-7 h-7'}`}
          width={32}
          height={32}
          onError={(e) => {
            const img = e.currentTarget;
            const fallback = getPlayerImage('crest', player.playerClass);
            if (img.src !== fallback.src) img.src = fallback.src;
          }}
        />
        <div className="flex-1 min-w-0 flex items-center gap-2">
          <span className="font-heading font-bold text-sm text-primary truncate">{player.name}</span>
          <span className={`text-xs font-semibold flex-shrink-0 ${
            player.playerClass === 'Duke' ? 'text-secondary' : player.playerClass === 'Knight' ? 'text-realm-green' : 'text-muted-foreground'
          }`}>{classLabel}</span>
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

      {/* Expanded CHARACTER CARD */}
      {expanded && (
        <div className="border-t border-border px-4 py-4 animate-fade-in">
          <div className="flex items-start gap-4">
            <img
              src={imageSrc}
              alt=""
              className={`flex-shrink-0 ${isPortrait ? 'w-20 h-20 rounded-lg object-cover shadow-md' : 'w-16 h-16'}`}
              width={isPortrait ? 80 : 64}
              height={isPortrait ? 80 : 64}
              onError={(e) => {
                const img = e.currentTarget;
                const fallback = getPlayerImage('crest', player.playerClass);
                if (img.src !== fallback.src) img.src = fallback.src;
              }}
            />
            <div className="min-w-0 flex-1">
              <div className="font-heading font-bold text-primary text-base truncate">{player.title}</div>
              <div className={`text-sm font-semibold mb-1 ${
                player.playerClass === 'Duke' ? 'text-secondary' : player.playerClass === 'Knight' ? 'text-realm-green' : 'text-muted-foreground'
              }`}>{classLabel}</div>
              <p className="text-sm font-body text-foreground/80 italic mb-3 leading-snug">
                {player.backgroundStory}
              </p>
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
