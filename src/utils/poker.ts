// 扑克牌类型定义
export interface Card {
  rank: string; // 'A', '2', '3', ..., 'K'
  suit: string; // 'h', 'd', 'c', 's'
  code: string; // 'Ah', 'Kd', etc.
}

// 手牌强度类型
export interface HandRank {
  rank: number; // 1-9: 同花顺到高牌
  value: number; // 用于比较的数值
  name: string; // 手牌名称
}

// 模拟结果
export interface SimulationResult {
  winRate: number;
  tieRate: number;
  equity: number;
}

// 所有可能的牌面
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K'];
const SUITS = ['h', 'd', 'c', 's']; // 红心、方块、梅花、黑桃

// 创建完整的52张牌
export function createDeck(): Card[] {
  const deck: Card[] = [];
  for (const rank of RANKS) {
    for (const suit of SUITS) {
      deck.push({
        rank,
        suit,
        code: `${rank}${suit}`,
      });
    }
  }
  return deck;
}

// 解析牌面字符串（如 "As Kd" 或 "Ah 7c 2d"）
export function parseCards(input: string): Card[] {
  const parts = input.trim().split(/\s+/).filter(p => p.length > 0);
  const cards: Card[] = [];
  const seen = new Set<string>();

  for (const part of parts) {
    if (part.length < 2) continue;
    
    const rank = part[0].toUpperCase();
    const suit = part[1].toLowerCase();
    
    if (!RANKS.includes(rank) || !SUITS.includes(suit)) {
      throw new Error(`无效的牌面: ${part}`);
    }

    const code = `${rank}${suit}`;
    if (seen.has(code)) {
      throw new Error(`重复的牌面: ${code}`);
    }
    seen.add(code);

    cards.push({ rank, suit, code });
  }

  return cards;
}

// 从牌堆中移除已知的牌
export function removeCards(deck: Card[], cardsToRemove: Card[]): Card[] {
  const removedCodes = new Set(cardsToRemove.map(c => c.code));
  return deck.filter(card => !removedCodes.has(card.code));
}

// 简单的线性同余随机数生成器
class SeededRandom {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed;
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }
}

// 随机选择n张牌
export function dealCards(deck: Card[], n: number, randomFn: () => number = Math.random): Card[] {
  const shuffled = [...deck].sort(() => randomFn() - 0.5);
  return shuffled.slice(0, n);
}

// 评估手牌强度（7张牌中选5张最佳组合）
export function evaluateHand(cards: Card[]): HandRank {
  if (cards.length < 5) {
    throw new Error('需要至少5张牌来评估');
  }

  // 生成所有5张牌的组合
  const combinations = getCombinations(cards, 5);
  let bestHand: HandRank | null = null;

  for (const combo of combinations) {
    const handRank = evaluateFiveCards(combo);
    if (!bestHand || compareHands(handRank, bestHand) > 0) {
      bestHand = handRank;
    }
  }

  return bestHand!;
}

// 评估5张牌的手牌强度
function evaluateFiveCards(cards: Card[]): HandRank {
  const ranks = cards.map(c => c.rank);
  const suits = cards.map(c => c.suit);
  
  // 统计牌面数量
  const rankCounts: Record<string, number> = {};
  for (const rank of ranks) {
    rankCounts[rank] = (rankCounts[rank] || 0) + 1;
  }

  const counts = Object.values(rankCounts).sort((a, b) => b - a);
  const isFlush = suits.every(s => s === suits[0]);
  const isStraight = isStraightCheck(ranks);

  // 同花顺
  if (isFlush && isStraight) {
    return {
      rank: 1,
      value: getStraightValue(ranks),
      name: '同花顺',
    };
  }

  // 四条
  if (counts[0] === 4) {
    const fourRank = Object.keys(rankCounts).find(r => rankCounts[r] === 4)!;
    const kicker = Object.keys(rankCounts).find(r => rankCounts[r] === 1)!;
    return {
      rank: 2,
      value: getRankValue(fourRank) * 100 + getRankValue(kicker),
      name: '四条',
    };
  }

  // 葫芦
  if (counts[0] === 3 && counts[1] === 2) {
    const threeRank = Object.keys(rankCounts).find(r => rankCounts[r] === 3)!;
    const pairRank = Object.keys(rankCounts).find(r => rankCounts[r] === 2)!;
    return {
      rank: 3,
      value: getRankValue(threeRank) * 100 + getRankValue(pairRank),
      name: '葫芦',
    };
  }

  // 同花
  if (isFlush) {
    const sortedRanks = ranks.map(r => getRankValue(r)).sort((a, b) => b - a);
    let value = 0;
    for (let i = 0; i < sortedRanks.length; i++) {
      value += sortedRanks[i] * Math.pow(100, 4 - i);
    }
    return {
      rank: 4,
      value,
      name: '同花',
    };
  }

  // 顺子
  if (isStraight) {
    return {
      rank: 5,
      value: getStraightValue(ranks),
      name: '顺子',
    };
  }

  // 三条
  if (counts[0] === 3) {
    const threeRank = Object.keys(rankCounts).find(r => rankCounts[r] === 3)!;
    const kickers = Object.keys(rankCounts)
      .filter(r => rankCounts[r] === 1)
      .map(r => getRankValue(r))
      .sort((a, b) => b - a);
    return {
      rank: 6,
      value: getRankValue(threeRank) * 10000 + kickers[0] * 100 + kickers[1],
      name: '三条',
    };
  }

  // 两对
  if (counts[0] === 2 && counts[1] === 2) {
    const pairs = Object.keys(rankCounts)
      .filter(r => rankCounts[r] === 2)
      .map(r => getRankValue(r))
      .sort((a, b) => b - a);
    const kicker = Object.keys(rankCounts).find(r => rankCounts[r] === 1)!;
    return {
      rank: 7,
      value: pairs[0] * 10000 + pairs[1] * 100 + getRankValue(kicker),
      name: '两对',
    };
  }

  // 一对
  if (counts[0] === 2) {
    const pairRank = Object.keys(rankCounts).find(r => rankCounts[r] === 2)!;
    const kickers = Object.keys(rankCounts)
      .filter(r => rankCounts[r] === 1)
      .map(r => getRankValue(r))
      .sort((a, b) => b - a);
    return {
      rank: 8,
      value: getRankValue(pairRank) * 1000000 + kickers[0] * 10000 + kickers[1] * 100 + kickers[2],
      name: '一对',
    };
  }

  // 高牌
  const sortedRanks = ranks.map(r => getRankValue(r)).sort((a, b) => b - a);
  let value = 0;
  for (let i = 0; i < sortedRanks.length; i++) {
    value += sortedRanks[i] * Math.pow(100, 4 - i);
  }
  return {
    rank: 9,
    value,
    name: '高牌',
  };
}

// 检查是否为顺子
function isStraightCheck(ranks: string[]): boolean {
  const rankValues = ranks.map(r => getRankValue(r)).sort((a, b) => a - b);
  
  // 检查普通顺子
  let isStraight = true;
  for (let i = 1; i < rankValues.length; i++) {
    if (rankValues[i] !== rankValues[i - 1] + 1) {
      isStraight = false;
      break;
    }
  }
  
  if (isStraight) return true;

  // 检查 A-2-3-4-5 顺子（A作为1）
  if (ranks.includes('A') && ranks.includes('2') && ranks.includes('3') && 
      ranks.includes('4') && ranks.includes('5')) {
    return true;
  }

  return false;
}

// 获取顺子的值
function getStraightValue(ranks: string[]): number {
  const rankValues = ranks.map(r => getRankValue(r)).sort((a, b) => a - b);
  
  // A-2-3-4-5 特殊情况
  if (ranks.includes('A') && ranks.includes('2') && ranks.includes('3') && 
      ranks.includes('4') && ranks.includes('5')) {
    return 5; // A-2-3-4-5 是最小的顺子
  }
  
  return Math.max(...rankValues);
}

// 获取牌面的数值（A=14, K=13, Q=12, J=11, T=10, 2-9=2-9）
function getRankValue(rank: string): number {
  if (rank === 'A') return 14;
  if (rank === 'K') return 13;
  if (rank === 'Q') return 12;
  if (rank === 'J') return 11;
  if (rank === 'T') return 10;
  return parseInt(rank);
}

// 比较两手牌（返回正数表示hand1更强，负数表示hand2更强，0表示相等）
function compareHands(hand1: HandRank, hand2: HandRank): number {
  if (hand1.rank !== hand2.rank) {
    return hand2.rank - hand1.rank; // rank越小越强
  }
  return hand1.value - hand2.value;
}

// 生成组合（C(n, k)）
function getCombinations<T>(arr: T[], k: number): T[][] {
  if (k === 0) return [[]];
  if (k > arr.length) return [];
  
  const combinations: T[][] = [];
  
  function backtrack(start: number, current: T[]) {
    if (current.length === k) {
      combinations.push([...current]);
      return;
    }
    
    for (let i = start; i < arr.length; i++) {
      current.push(arr[i]);
      backtrack(i + 1, current);
      current.pop();
    }
  }
  
  backtrack(0, []);
  return combinations;
}

// 蒙特卡洛模拟
export function monteCarloSimulation(
  heroCards: Card[],
  communityCards: Card[],
  numPlayers: number,
  iterations: number,
  seed?: number
): SimulationResult {
  // 创建随机数生成器
  const rng = seed !== undefined ? new SeededRandom(seed) : null;
  const randomFn = rng ? () => rng.next() : Math.random;

  const deck = createDeck();
  const knownCards = [...heroCards, ...communityCards];
  const availableDeck = removeCards(deck, knownCards);

  let wins = 0;
  let ties = 0;
  let losses = 0;

  for (let i = 0; i < iterations; i++) {
    // 为其他玩家发底牌
    const otherPlayersCards: Card[][] = [];
    let remainingDeck = [...availableDeck];
    
    for (let p = 0; p < numPlayers - 1; p++) {
      const playerCards = dealCards(remainingDeck, 2, randomFn);
      otherPlayersCards.push(playerCards);
      remainingDeck = removeCards(remainingDeck, playerCards);
    }

    // 补足公共牌到5张
    const neededCommunityCards = 5 - communityCards.length;
    const additionalCommunityCards = dealCards(remainingDeck, neededCommunityCards, randomFn);
    const fullCommunityCards = [...communityCards, ...additionalCommunityCards];

    // 评估英雄手牌
    const heroHand = evaluateHand([...heroCards, ...fullCommunityCards]);

    // 评估其他玩家手牌
    const otherHands = otherPlayersCards.map(playerCards =>
      evaluateHand([...playerCards, ...fullCommunityCards])
    );

    // 比较手牌：检查英雄是否击败所有其他玩家
    let heroWins = true;
    let heroTies = false;

    for (const otherHand of otherHands) {
      const comparison = compareHands(heroHand, otherHand);
      if (comparison < 0) {
        // 英雄更弱
        heroWins = false;
        break;
      } else if (comparison === 0) {
        // 平局
        heroTies = true;
      }
    }

    if (heroWins && !heroTies) {
      wins++;
    } else if (heroTies) {
      ties++;
    } else {
      losses++;
    }
  }

  const winRate = (wins / iterations) * 100;
  const tieRate = (ties / iterations) * 100;
  const equity = winRate + (tieRate / numPlayers);

  return {
    winRate: Math.round(winRate * 100) / 100,
    tieRate: Math.round(tieRate * 100) / 100,
    equity: Math.round(equity * 100) / 100,
  };
}

