import { Player, StageEvent } from './types';

function clonePlayer(p: Player): Player {
  return { ...p, decisions: { ...p.decisions } };
}

export function applyGold(p: Player, amount: number): Player {
  const np = clonePlayer(p);
  if (amount > 0) {
    if (np.debt > 0) {
      const debtPay = Math.min(amount, np.debt);
      np.debt -= debtPay;
      np.gold += (amount - debtPay);
    } else {
      np.gold += amount;
    }
  } else {
    np.gold += amount;
    if (np.gold < 0) {
      np.debt += Math.abs(np.gold);
      np.gold = 0;
    }
  }
  if (np.debt >= 8) np.hardship = true;
  if (np.debt === 0 && np.gold >= 2) np.hardship = false;
  return np;
}

export function borrowForPlayer(p: Player, needed: number): { player: Player; borrowed: boolean; borrowAmount: number; message: string } {
  const np = clonePlayer(p);
  if (np.debt >= 10) {
    np.gold = Math.max(0, np.gold - 2);
    return { player: np, borrowed: false, borrowAmount: 0, message: 'Your debt is too high to borrow. A penalty of 2 gold was applied instead.' };
  }
  const total = needed + 2;
  np.debt += total;
  if (np.debt >= 8) np.hardship = true;
  return {
    player: np,
    borrowed: true,
    borrowAmount: needed,
    message: `You borrowed ${needed} gold with +2 interest (total debt increase: ${total}).`,
  };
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

function classGift(p: Player): number {
  return p.playerClass === 'Duke' ? 3 : p.playerClass === 'Knight' ? 2 : 1;
}

function handlePayOrBorrow(p: Player, cost: number): { player: Player; message: string; didBorrow: boolean } {
  if (p.gold >= cost) {
    return { player: applyGold(p, -cost), message: `You paid ${cost} gold.`, didBorrow: false };
  }
  const missing = cost - p.gold;
  let np = clonePlayer(p);
  np.gold = 0;
  const result = borrowForPlayer(np, missing);
  return { player: result.player, message: result.message, didBorrow: result.borrowed };
}

export const STAGES: StageEvent[] = [
  // Stage 1: Small Gift (class-based) — consequence (auto)
  {
    id: 1, name: 'A Gift from the Realm', type: 'individual', eventType: 'consequence',
    description: 'A small gift arrives from a distant relative. The generosity of one\'s kin reflects their station.',
    getOptions: (p) => {
      const amount = classGift(p);
      return [{ label: 'Accept Gift', description: `Gain ${amount} gold` }];
    },
    apply: (p) => {
      const amount = classGift(p);
      return { player: applyGold(p, amount), message: `You received ${amount} gold. The realm favours those of higher station.` };
    },
  },
  // Stage 2: Income — consequence (auto)
  {
    id: 2, name: 'First Harvest', type: 'individual', eventType: 'consequence',
    description: 'The first season of work brings income to each household. Your earnings reflect your place in the realm.',
    getOptions: (p) => [{ label: 'Collect Income', description: `Gain ${getIncome(p)} gold (${getIncomeLabel(p)})` }],
    apply: (p) => {
      const income = getIncome(p);
      return { player: applyGold(p, income), message: `You earned ${income} gold from the season's labour.` };
    },
  },
  // Stage 3: Housing Decision — decision (player chooses)
  {
    id: 3, name: 'Housing Decision', type: 'individual', eventType: 'decision',
    description: 'Every soul needs shelter. The roof over your head will shape your future.',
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
        return { player: np, message: 'You built a sturdy home. Your future income will benefit from this investment.' };
      } else if (choice === 1) {
        np.decisions.housing = 'rent';
        return { player: applyGold(np, -2), message: 'You rented modest quarters for 2 gold.' };
      } else {
        np.decisions.housing = 'stay';
        return { player: np, message: 'You stayed with family. Cramped quarters will reduce your next income.' };
      }
    },
  },
  // Stage 4: Transport Decision — decision
  {
    id: 4, name: 'Transport Decision', type: 'individual', eventType: 'decision',
    description: 'Travel across the realm is essential for trade and opportunity. How will you journey?',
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
        return { player: np, message: 'You purchased a strong horse. It will serve you well on the roads ahead.' };
      } else if (choice === 1) {
        np.decisions.transport = 'rent';
        return { player: applyGold(np, -2), message: 'You rented a cart for the journey. A sensible, if unremarkable, choice.' };
      } else {
        np.decisions.transport = 'walk';
        return { player: np, message: 'You walk the dusty roads. Your feet will bear the cost of this thrift.' };
      }
    },
  },
  // Stage 5: Healer Protection — decision
  {
    id: 5, name: 'The Healer\'s Offer', type: 'individual', eventType: 'decision',
    description: 'A wandering healer offers protection against future sickness. Prevention is costly, but illness can be ruinous.',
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
        return { player: np, message: 'The healer anoints you with protective herbs. You are shielded against future plague.' };
      }
      return { player: np, message: 'You declined the healer\'s offer. May fortune spare you from sickness.' };
    },
  },
  // Stage 6: Taxes (global) — consequence (auto, no choice)
  {
    id: 6, name: 'Royal Taxes', type: 'global', eventType: 'consequence',
    description: 'The Crown demands its due. All subjects must render taxes — none are exempt.',
    getOptions: (p) => {
      if (p.gold >= 2) return [{ label: 'Pay Taxes', description: 'Lose 2 gold' }];
      return [{ label: 'Pay Taxes', description: 'You cannot afford this. You will need to borrow.' }];
    },
    apply: (p) => {
      const result = handlePayOrBorrow(p, 2);
      if (result.didBorrow) {
        return { player: result.player, message: `The Crown's tax collectors showed no mercy. ${result.message}` };
      }
      return { player: result.player, message: 'You paid 2 gold in taxes to the Crown.' };
    },
  },
  // Stage 7: Work Income — consequence (auto)
  {
    id: 7, name: 'Season of Work', type: 'individual', eventType: 'consequence',
    description: 'Another season of labour. Your earnings reflect your station and the choices you\'ve made.',
    getOptions: (p) => {
      let income = getIncome(p);
      const mods: string[] = [];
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
      const msg = `You earned ${income} gold from the season's work.` + (affected ? ' This outcome is affected by your earlier decisions.' : '');
      return { player: applyGold(p, income), message: msg };
    },
  },
  // Stage 8: Checkpoint 1
  {
    id: 8, name: 'Mid-Journey Checkpoint', type: 'checkpoint', eventType: 'checkpoint',
    description: 'The realm pauses to take stock. The council reviews where each soul stands.',
    getOptions: () => [{ label: 'Continue', description: 'Review status and move on' }],
    apply: (p) => ({ player: clonePlayer(p), message: '' }),
  },
  // Stage 9: Illness — consequence (determined by earlier choice)
  {
    id: 9, name: 'Plague Sweeps the Land', type: 'individual', eventType: 'consequence',
    description: 'A sickness spreads through the villages after a harsh winter. Those without protection suffer greatly.',
    getOptions: (p) => {
      if (p.hasProtection) return [{ label: 'You are Protected', description: 'The healer\'s ward shields you from harm.' }];
      return [{ label: 'Suffer Illness', description: 'You fall gravely ill. Lose 5 gold or borrow.' }];
    },
    apply: (p) => {
      if (p.hasProtection) {
        return { player: clonePlayer(p), message: 'The healer\'s protection saved you from the plague. This outcome is affected by your earlier decision.' };
      }
      const result = handlePayOrBorrow(p, 5);
      return { player: result.player, message: `You fell gravely ill and must pay for treatment. ${result.message} This outcome is affected by your earlier decision.` };
    },
  },
  // Stage 10: Housing Consequence — consequence (auto)
  {
    id: 10, name: 'Shelter\'s Reward', type: 'individual', eventType: 'consequence',
    description: 'The seasons have passed and your housing choice now bears fruit — or withers.',
    getOptions: (p) => {
      if (p.decisions.housing === 'build') return [{ label: 'Home Pays Off', description: 'Your home investment returns 2 gold.' }];
      if (p.decisions.housing === 'stay') return [{ label: 'Cramped Living', description: 'Living in cramped quarters costs you 1 gold.' }];
      return [{ label: 'Renting Along', description: 'Renting keeps you stable. No change.' }];
    },
    apply: (p) => {
      if (p.decisions.housing === 'build') {
        return { player: applyGold(p, 2), message: 'Your home proved a wise investment. +2 gold. This outcome is affected by your earlier decision.' };
      }
      if (p.decisions.housing === 'stay') {
        return { player: applyGold(p, -1), message: 'Cramped family quarters took their toll. -1 gold. This outcome is affected by your earlier decision.' };
      }
      return { player: clonePlayer(p), message: 'Your rented quarters served you adequately. This outcome is affected by your earlier decision.' };
    },
  },
  // Stage 11: Community Decision — decision
  {
    id: 11, name: 'Community Gathering', type: 'individual', eventType: 'decision',
    description: 'The village calls for contributions to rebuild the common well. Those who give now may benefit later.',
    getOptions: (p) => {
      const canPay = p.gold >= 2;
      return [
        { label: 'Contribute 2 Gold', description: 'Pay now. Gain 3 gold later.', disabled: !canPay, disabledReason: canPay ? undefined : 'This option is unavailable due to your financial condition.' },
        { label: 'Decline', description: 'Keep your gold. No future benefit.' },
      ];
    },
    apply: (p, choice) => {
      const np = clonePlayer(p);
      if (choice === 0) {
        np.decisions.community = 'pay';
        np.gold -= 2;
        return { player: np, message: 'You contributed to the village well. The community will remember your generosity.' };
      }
      np.decisions.community = 'skip';
      return { player: np, message: 'You kept your gold. The village remembers those who did not contribute.' };
    },
  },
  // Stage 12: Checkpoint 2
  {
    id: 12, name: 'Second Checkpoint', type: 'checkpoint', eventType: 'checkpoint',
    description: 'The realm pauses once more. The council reviews each player\'s standing before the final stretch.',
    getOptions: () => [{ label: 'Continue', description: 'Review status and move on' }],
    apply: (p) => ({ player: clonePlayer(p), message: '' }),
  },
  // Stage 13: Conditional — consequence (auto, determined by debt state)
  {
    id: 13, type: 'individual', eventType: 'consequence',
    get name() { return ''; }, // overridden by getOptions/apply
    get description() { return ''; },
    getOptions: (p) => {
      if (p.debt > 0) {
        // Debt path
        const parts = ['Debt penalty: -2 gold'];
        if (p.decisions.transport === 'horse') parts.push('Horse advantage: +1 gold');
        if (p.decisions.transport === 'walk') parts.push('Walking penalty: -1 gold');
        return [{ label: 'Face the Moneylender', description: parts.join('. ') + '.' }];
      }
      // No-debt path: transport + stability
      const parts: string[] = [];
      if (p.decisions.transport === 'horse') parts.push('Horse advantage: +1 gold');
      else if (p.decisions.transport === 'walk') parts.push('Walking penalty: -1 gold');
      if (p.decisions.housing === 'build') parts.push('Stability bonus: +1 gold');
      if (parts.length === 0) parts.push('Your steady path brings modest comfort: +1 gold');
      return [{ label: 'Reap the Rewards', description: parts.join('. ') + '.' }];
    },
    apply: (p) => {
      let np = clonePlayer(p);
      let msg = '';

      if (p.debt > 0) {
        // DEBT PATH
        np = applyGold(np, -2);
        msg = 'The moneylender\'s agents arrive at your door. Your debts weigh heavily. -2 gold penalty. ';
        if (p.decisions.transport === 'horse') {
          np = applyGold(np, 1);
          msg += 'Your horse brought some advantage on the road. +1 gold. ';
        } else if (p.decisions.transport === 'walk') {
          np = applyGold(np, -1);
          msg += 'Walking cost you time and energy. -1 gold. ';
        }
        msg += 'This outcome is affected by your earlier decisions.';
      } else {
        // NO-DEBT PATH
        let bonus = 0;
        if (p.decisions.transport === 'horse') {
          np = applyGold(np, 1);
          msg += 'Your horse served you well on the trade roads. +1 gold. ';
          bonus++;
        } else if (p.decisions.transport === 'walk') {
          np = applyGold(np, -1);
          msg += 'Travelling on foot slowed your dealings. -1 gold. ';
        }
        if (p.decisions.housing === 'build') {
          np = applyGold(np, 1);
          msg += 'Your sturdy home brings continued stability. +1 gold. ';
          bonus++;
        }
        if (bonus === 0 && p.decisions.transport !== 'walk') {
          np = applyGold(np, 1);
          msg += 'A period of calm brings modest comfort. +1 gold. ';
        }
        if (!msg) msg = 'The realm is quiet. You continue steadily. ';
        msg += 'This outcome is affected by your earlier decisions.';
      }
      return { player: np, message: msg.trim() };
    },
  },
  // Stage 14: Major Expense + Community Payoff + Income — consequence (auto)
  {
    id: 14, name: 'The Great Reckoning', type: 'individual', eventType: 'consequence',
    description: 'A major expense demands payment. Community contributors receive their reward. The season\'s final income arrives.',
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
      if (communityGain > 0) np = applyGold(np, communityGain);
      let income = p.playerClass === 'Duke' ? 4 : p.playerClass === 'Knight' ? 2 : 1;
      income += p.passiveIncomeBonus;
      if (p.hardship) income = Math.max(0, income - 1);
      np = applyGold(np, income);
      let msg = 'A heavy expense of 4 gold falls upon you.';
      if (communityGain > 0) msg += ` The community repays your generosity: +${communityGain} gold. This outcome is affected by your earlier decision.`;
      msg += ` Season's income: +${income} gold.`;
      return { player: np, message: msg };
    },
  },
  // Stage 15: Final Investment — decision
  {
    id: 15, name: 'Final Gambit', type: 'individual', eventType: 'decision',
    description: 'One last opportunity to risk your fortune. The stakes are at their highest as the journey nears its end.',
    getOptions: (p) => {
      const canInvest = p.debt === 0 && p.gold >= 4;
      return [
        { label: 'Invest 4 Gold', description: 'Win: +8 / Lose: -4', disabled: !canInvest, disabledReason: canInvest ? undefined : 'This option is unavailable due to your financial condition.' },
        { label: 'Hold Steady', description: 'Keep what you have. No risk, no reward.' },
      ];
    },
    apply: (p, choice) => {
      if (choice === 0) {
        const np = applyGold(clonePlayer(p), -4);
        const win = Math.random() > 0.5;
        if (win) {
          return { player: applyGold(np, 8), message: 'Your final gambit paid off brilliantly! Fortune favours you. +8 gold!' };
        }
        return { player: applyGold(np, -4), message: 'Your final gambit failed. The realm is unforgiving. -4 additional gold.' };
      }
      return { player: clonePlayer(p), message: 'You held steady, keeping what you have. The journey ends here.' };
    },
  },
];
