import { Player, StageEvent, EventOption } from './types';

function clonePlayer(p: Player): Player {
  return { ...p, decisions: { ...p.decisions } };
}

function applyGold(p: Player, amount: number): Player {
  const np = clonePlayer(p);
  if (amount > 0) {
    // Gain: pay off debt first
    if (np.debt > 0) {
      const debtPay = Math.min(amount, np.debt);
      np.debt -= debtPay;
      np.gold += (amount - debtPay);
    } else {
      np.gold += amount;
    }
  } else {
    // Loss
    np.gold += amount;
    if (np.gold < 0) {
      np.debt += Math.abs(np.gold);
      np.gold = 0;
    }
  }
  // Check hardship
  if (np.debt >= 8) np.hardship = true;
  if (np.debt === 0 && np.gold >= 2) np.hardship = false;
  return np;
}

function borrow(p: Player, needed: number): Player {
  const np = clonePlayer(p);
  if (np.debt >= 10) {
    // Can't borrow, penalty
    np.gold = Math.max(0, np.gold - 2);
    return np;
  }
  const borrowAmount = needed;
  np.debt += borrowAmount + 2; // flat interest
  if (np.debt >= 8) np.hardship = true;
  return np;
}

function getIncome(p: Player): number {
  let base = p.playerClass === 'Duke' ? 3 : p.playerClass === 'Knight' ? 2 : 1;
  base += p.passiveIncomeBonus;
  if (p.hardship) base = Math.max(0, base - 1);
  return base;
}

function getIncomeLabel(p: Player): string {
  const base = p.playerClass === 'Duke' ? 3 : p.playerClass === 'Knight' ? 2 : 1;
  let label = `Base: ${base}`;
  if (p.passiveIncomeBonus > 0) label += `, Passive: +${p.passiveIncomeBonus}`;
  if (p.hardship) label += `, Hardship: -1`;
  return label;
}

export const STAGES: StageEvent[] = [
  // Stage 1: Small Gift
  {
    id: 1, name: 'A Gift from the Realm', type: 'individual',
    description: 'A small gift arrives from a distant relative. Every soul in the realm receives a modest blessing.',
    getOptions: () => [{ label: 'Accept Gift', description: 'Gain 2 gold' }],
    apply: (p) => ({ player: applyGold(p, 2), message: 'You received 2 gold.' }),
  },
  // Stage 2: Income
  {
    id: 2, name: 'First Harvest', type: 'individual',
    description: 'The first season of work brings income to each household according to their station.',
    getOptions: (p) => [{ label: 'Collect Income', description: `Gain ${getIncome(p)} gold (${getIncomeLabel(p)})` }],
    apply: (p) => {
      const income = getIncome(p);
      let extra = '';
      if (p.playerClass === 'Duke') extra = ' Your lands yield generously.';
      return { player: applyGold(p, income), message: `You earned ${income} gold.${extra}` };
    },
  },
  // Stage 3: Housing Decision
  {
    id: 3, name: 'Housing Decision', type: 'individual',
    description: 'Every person needs shelter. How will you house yourself?',
    getOptions: (p) => {
      const canBuild = p.gold >= 6 && p.debt === 0;
      return [
        { label: 'Build a Home', description: 'Pay 6 gold. Gain future passive income.', disabled: !canBuild, disabledReason: canBuild ? undefined : 'This option is unavailable due to your financial condition.' },
        { label: 'Rent Quarters', description: 'Pay 2 gold.' },
        { label: 'Stay with Family', description: 'Free, but next income reduced by 1.' },
      ];
    },
    apply: (p, choice) => {
      const np = clonePlayer(p);
      if (choice === 0) {
        np.decisions.housing = 'build';
        np.gold -= 6;
        np.passiveIncomeBonus = Math.min(np.passiveIncomeBonus + 1, np.playerClass === 'Duke' ? 3 : 1);
        return { player: np, message: 'You built a home! Future income increased.' };
      } else if (choice === 1) {
        np.decisions.housing = 'rent';
        return { player: applyGold(np, -2), message: 'You rented quarters for 2 gold.' };
      } else {
        np.decisions.housing = 'stay';
        return { player: np, message: 'You stayed with family. Your next income will be reduced.' };
      }
    },
  },
  // Stage 4: Transport Decision
  {
    id: 4, name: 'Transport Decision', type: 'individual',
    description: 'Travel is essential in the realm. How will you move?',
    getOptions: (p) => {
      const canBuyHorse = p.gold >= 4 && p.debt === 0;
      return [
        { label: 'Buy a Horse', description: 'Pay 4 gold. Next income +1.', disabled: !canBuyHorse, disabledReason: canBuyHorse ? undefined : 'This option is unavailable due to your financial condition.' },
        { label: 'Rent Transport', description: 'Pay 2 gold.' },
        { label: 'Walk', description: 'Free, but next income -1.' },
      ];
    },
    apply: (p, choice) => {
      const np = clonePlayer(p);
      if (choice === 0) {
        np.decisions.transport = 'horse';
        np.gold -= 4;
        return { player: np, message: 'You bought a fine horse!' };
      } else if (choice === 1) {
        np.decisions.transport = 'rent';
        return { player: applyGold(np, -2), message: 'You rented transport for 2 gold.' };
      } else {
        np.decisions.transport = 'walk';
        return { player: np, message: 'You walk the roads. Your next income will suffer.' };
      }
    },
  },
  // Stage 5: Market Day
  {
    id: 5, name: 'Market Day', type: 'individual',
    description: 'A bustling market brings opportunity to all.',
    getOptions: () => [{ label: 'Visit Market', description: 'Gain 2 gold' }],
    apply: (p) => ({ player: applyGold(p, 2), message: 'The market was kind. You gained 2 gold.' }),
  },
  // Stage 6: Taxes
  {
    id: 6, name: 'Royal Taxes', type: 'global',
    description: 'The Crown demands its due. All subjects must pay taxes.',
    getOptions: (p) => {
      if (p.gold >= 2) return [{ label: 'Pay Taxes', description: 'Lose 2 gold' }];
      return [{ label: 'Pay Taxes', description: 'You cannot afford this. You will borrow.' }];
    },
    apply: (p) => {
      if (p.gold >= 2) {
        return { player: applyGold(p, -2), message: 'You paid 2 gold in taxes.' };
      }
      const needed = 2 - p.gold;
      let np = applyGold(clonePlayer(p), -2);
      if (np.gold < 0) {
        np = borrow(np, Math.abs(np.gold));
        np.gold = 0;
      }
      return { player: np, message: 'You could not afford taxes and had to borrow.' };
    },
  },
  // Stage 7: Healer Protection
  {
    id: 7, name: 'The Healer\'s Offer', type: 'individual',
    description: 'A traveling healer offers protection against future illness. Will you pay?',
    getOptions: (p) => {
      const canPay = p.gold >= 3;
      return [
        { label: 'Pay for Protection', description: 'Pay 3 gold. Protected against illness.', disabled: !canPay, disabledReason: canPay ? undefined : 'This option is unavailable due to your financial condition.' },
        { label: 'Decline', description: 'Save your gold. Risk illness later.' },
      ];
    },
    apply: (p, choice) => {
      const np = clonePlayer(p);
      if (choice === 0) {
        np.hasProtection = true;
        np.gold -= 3;
        return { player: np, message: 'You are now protected by the healer\'s ward.' };
      }
      return { player: np, message: 'You declined the healer. May fortune favor you.' };
    },
  },
  // Stage 8: Work Income (modified by earlier decisions)
  {
    id: 8, name: 'Season of Work', type: 'individual',
    description: 'Another season of labor. Your earnings depend on your station and past choices.',
    getOptions: (p) => {
      let income = getIncome(p);
      let mods: string[] = [];
      if (p.decisions.housing === 'stay') { income -= 1; mods.push('Stayed with family: -1'); }
      if (p.decisions.transport === 'horse') { income += 1; mods.push('Horse: +1'); }
      if (p.decisions.transport === 'walk') { income -= 1; mods.push('Walking: -1'); }
      income = Math.max(0, income);
      const desc = `Gain ${income} gold` + (mods.length ? ` (${mods.join(', ')})` : '');
      return [{ label: 'Work', description: desc }];
    },
    apply: (p) => {
      let income = getIncome(p);
      let affected = false;
      if (p.decisions.housing === 'stay') { income -= 1; affected = true; }
      if (p.decisions.transport === 'horse') { income += 1; affected = true; }
      if (p.decisions.transport === 'walk') { income -= 1; affected = true; }
      income = Math.max(0, income);
      const msg = `You earned ${income} gold.` + (affected ? ' This outcome is affected by your earlier decisions.' : '');
      return { player: applyGold(p, income), message: msg };
    },
  },
  // Stage 9: Minor Expense
  {
    id: 9, name: 'Unexpected Expense', type: 'individual',
    description: 'A sudden cost arises — repairs, fees, or obligations.',
    getOptions: () => [{ label: 'Pay Expense', description: 'Lose 2 gold' }],
    apply: (p) => {
      if (p.gold >= 2) {
        return { player: applyGold(p, -2), message: 'You paid 2 gold for unexpected expenses.' };
      }
      const needed = 2 - p.gold;
      let np = applyGold(clonePlayer(p), -p.gold);
      np = borrow(np, needed);
      return { player: np, message: 'You could not afford the expense and had to borrow.' };
    },
  },
  // Stage 10: Investment Opportunity
  {
    id: 10, name: 'Investment Opportunity', type: 'individual',
    description: 'A merchant offers a lucrative venture. Risk and reward await.',
    getOptions: (p) => {
      const canInvest = p.debt === 0 && p.gold >= 3;
      return [
        { label: 'Invest 3 Gold', description: 'Win: +6 / Lose: -4', disabled: !canInvest, disabledReason: canInvest ? undefined : 'This option is unavailable due to your financial condition.' },
        { label: 'Decline', description: 'Play it safe.' },
      ];
    },
    apply: (p, choice) => {
      if (choice === 0) {
        const win = Math.random() > 0.5;
        const np = applyGold(clonePlayer(p), -3);
        if (win) {
          return { player: applyGold(np, 6), message: 'Your investment paid off! You gained 6 gold.' };
        }
        return { player: applyGold(np, -4), message: 'Your investment failed. You lost an additional 4 gold.' };
      }
      return { player: clonePlayer(p), message: 'You declined the investment.' };
    },
  },
  // Stage 11: Checkpoint (handled specially in UI)
  {
    id: 11, name: 'Mid-Journey Checkpoint', type: 'checkpoint',
    description: 'The realm pauses to take stock. Review where each soul stands.',
    getOptions: () => [{ label: 'Continue', description: 'Review status and move on' }],
    apply: (p) => ({ player: clonePlayer(p), message: '' }),
  },
  // Stage 12: Illness
  {
    id: 12, name: 'Plague Sweeps the Land', type: 'individual',
    description: 'A terrible illness spreads through the realm. Those without protection suffer greatly.',
    getOptions: (p) => {
      if (p.hasProtection) return [{ label: 'You are Protected', description: 'The healer\'s ward shields you.' }];
      return [{ label: 'Suffer Illness', description: 'Lose 5 gold or borrow' }];
    },
    apply: (p) => {
      if (p.hasProtection) {
        return { player: clonePlayer(p), message: 'The healer\'s protection saved you! This outcome is affected by your earlier decision.' };
      }
      if (p.gold >= 5) {
        return { player: applyGold(p, -5), message: 'Illness struck hard. You lost 5 gold. This outcome is affected by your earlier decision.' };
      }
      const needed = 5 - p.gold;
      let np = applyGold(clonePlayer(p), -p.gold);
      np.gold = 0;
      np = borrow(np, needed);
      return { player: np, message: 'Illness devastated you. You had to borrow to survive. This outcome is affected by your earlier decision.' };
    },
  },
  // Stage 13: Housing Consequence
  {
    id: 13, name: 'Shelter\'s Reward', type: 'individual',
    description: 'Your housing choice bears fruit — or withers.',
    getOptions: (p) => {
      if (p.decisions.housing === 'build') return [{ label: 'Home Pays Off', description: 'Gain 2 gold' }];
      if (p.decisions.housing === 'stay') return [{ label: 'Cramped Living', description: 'Lose 1 gold' }];
      return [{ label: 'Renting Along', description: 'No change' }];
    },
    apply: (p) => {
      if (p.decisions.housing === 'build') {
        return { player: applyGold(p, 2), message: 'Your home investment paid off! +2 gold. This outcome is affected by your earlier decision.' };
      }
      if (p.decisions.housing === 'stay') {
        return { player: applyGold(p, -1), message: 'Cramped living costs you. -1 gold. This outcome is affected by your earlier decision.' };
      }
      return { player: clonePlayer(p), message: 'Renting keeps you steady. No change. This outcome is affected by your earlier decision.' };
    },
  },
  // Stage 14: Transport Consequence
  {
    id: 14, name: 'Roads Traveled', type: 'individual',
    description: 'Your choice of travel now shows its impact.',
    getOptions: (p) => {
      if (p.decisions.transport === 'horse') return [{ label: 'Swift Journey', description: 'Gain 1 gold' }];
      if (p.decisions.transport === 'walk') return [{ label: 'Weary Roads', description: 'Lose 1 gold' }];
      return [{ label: 'Steady Travel', description: 'No change' }];
    },
    apply: (p) => {
      if (p.decisions.transport === 'horse') {
        return { player: applyGold(p, 1), message: 'Your horse brought advantage! +1 gold. This outcome is affected by your earlier decision.' };
      }
      if (p.decisions.transport === 'walk') {
        return { player: applyGold(p, -1), message: 'Walking cost you time and energy. -1 gold. This outcome is affected by your earlier decision.' };
      }
      return { player: clonePlayer(p), message: 'Rented transport served you adequately. This outcome is affected by your earlier decision.' };
    },
  },
  // Stage 15: Debt Pressure
  {
    id: 15, name: 'The Moneylender Calls', type: 'individual',
    description: 'Those who owe debts feel the weight of their burden.',
    getOptions: (p) => {
      if (p.debt > 0) return [{ label: 'Debt Pressure', description: 'Lose 2 gold' }];
      return [{ label: 'No Debts', description: 'You owe nothing. Continue freely.' }];
    },
    apply: (p) => {
      if (p.debt > 0) {
        return { player: applyGold(p, -2), message: 'Your debts weigh heavily. You lost 2 additional gold.' };
      }
      return { player: clonePlayer(p), message: 'You owe nothing. You continue unencumbered.' };
    },
  },
  // Stage 16: Community Decision
  {
    id: 16, name: 'Community Gathering', type: 'individual',
    description: 'The village calls for contributions to a shared endeavor.',
    getOptions: (p) => {
      const canPay = p.gold >= 2;
      return [
        { label: 'Contribute 2 Gold', description: 'Pay now to gain 3 later.', disabled: !canPay, disabledReason: canPay ? undefined : 'This option is unavailable due to your financial condition.' },
        { label: 'Decline', description: 'Keep your gold. No future benefit.' },
      ];
    },
    apply: (p, choice) => {
      const np = clonePlayer(p);
      if (choice === 0) {
        np.decisions.community = 'pay';
        np.gold -= 2;
        return { player: np, message: 'You contributed to the community. A reward will come later.' };
      }
      np.decisions.community = 'skip';
      return { player: np, message: 'You kept your gold and declined to contribute.' };
    },
  },
  // Stage 17: Second checkpoint (handled in UI)
  {
    id: 17, name: 'Second Checkpoint', type: 'checkpoint',
    description: 'The realm pauses again. Review each player\'s standing.',
    getOptions: () => [{ label: 'Continue', description: 'Review status and move on' }],
    apply: (p) => ({ player: clonePlayer(p), message: '' }),
  },
  // Stage 18: Lottery
  {
    id: 18, name: 'The Grand Lottery', type: 'individual',
    description: 'A rare chance at fortune! But only if you can afford the entry.',
    getOptions: (p) => {
      const canPlay = p.gold >= 3;
      return [
        { label: 'Enter Lottery (1 Gold)', description: 'Win: +6 / Lose: nothing extra', disabled: !canPlay, disabledReason: canPlay ? undefined : 'This option is unavailable due to your financial condition.' },
        { label: 'Skip', description: 'Not worth the risk.' },
      ];
    },
    apply: (p, choice) => {
      if (choice === 0) {
        const np = applyGold(clonePlayer(p), -1);
        const win = Math.random() > 0.6;
        if (win) {
          return { player: applyGold(np, 6), message: 'Fortune smiles! You won the lottery! +6 gold!' };
        }
        return { player: np, message: 'The lottery was not kind. You lost your entry fee.' };
      }
      return { player: clonePlayer(p), message: 'You skipped the lottery.' };
    },
  },
  // Stage 19: Major Expense + Community Payoff + Income
  {
    id: 19, name: 'The Great Reckoning', type: 'individual',
    description: 'A major expense demands payment. Community contributors receive their reward. Final work income arrives.',
    getOptions: (p) => {
      const communityGain = p.decisions.community === 'pay' ? 3 : 0;
      let income = p.playerClass === 'Duke' ? 4 : p.playerClass === 'Knight' ? 2 : 1;
      income += p.passiveIncomeBonus;
      if (p.hardship) income = Math.max(0, income - 1);
      const net = -4 + communityGain + income;
      return [{ label: 'Face the Reckoning', description: `Major expense: -4. Community: +${communityGain}. Income: +${income}. Net: ${net >= 0 ? '+' : ''}${net}` }];
    },
    apply: (p) => {
      let np = applyGold(clonePlayer(p), -4);
      const communityGain = p.decisions.community === 'pay' ? 3 : 0;
      if (communityGain > 0) {
        np = applyGold(np, communityGain);
      }
      let income = p.playerClass === 'Duke' ? 4 : p.playerClass === 'Knight' ? 2 : 1;
      income += p.passiveIncomeBonus;
      if (p.hardship) income = Math.max(0, income - 1);
      np = applyGold(np, income);
      let msg = `Major expense: -4 gold.`;
      if (communityGain > 0) msg += ` Community reward: +${communityGain}. This outcome is affected by your earlier decision.`;
      msg += ` Work income: +${income}.`;
      return { player: np, message: msg };
    },
  },
  // Stage 20: Final Investment
  {
    id: 20, name: 'Final Gambit', type: 'individual',
    description: 'One last chance to invest. The stakes are highest now.',
    getOptions: (p) => {
      const canInvest = p.debt === 0 && p.gold >= 4;
      return [
        { label: 'Invest 4 Gold', description: 'Win: +8 / Lose: -4', disabled: !canInvest, disabledReason: canInvest ? undefined : 'This option is unavailable due to your financial condition.' },
        { label: 'Hold Steady', description: 'Keep what you have.' },
      ];
    },
    apply: (p, choice) => {
      if (choice === 0) {
        const np = applyGold(clonePlayer(p), -4);
        const win = Math.random() > 0.5;
        if (win) {
          return { player: applyGold(np, 8), message: 'Your final investment paid off brilliantly! +8 gold!' };
        }
        return { player: applyGold(np, -4), message: 'Your final investment failed. -4 additional gold.' };
      }
      return { player: clonePlayer(p), message: 'You held steady. No risks taken.' };
    },
  },
];
