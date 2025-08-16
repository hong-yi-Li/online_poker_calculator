// Poker logic converted from Python to JavaScript (aligned to main.py)

const NUMBER = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
const SUIT = ['club', 'diamond', 'heart', 'spade'];

export function createDeck() {
  const result = [];
  for (const col of SUIT) {
    for (const num of NUMBER) {
      result.push([col, num]);
    }
  }
  return result;
}

export function createBoard(existing = []) {
  const result = [...existing];
  const deck = createDeck();
  
  for (const card of existing) {
    const index = deck.findIndex(c => c[0] === card[0] && c[1] === card[1]);
    if (index !== -1) {
      deck.splice(index, 1);
    }
  }

  while (result.length < 5) {
    const randomIndex = Math.floor(Math.random() * deck.length);
    const theCard = deck[randomIndex];
    deck.splice(randomIndex, 1);
    result.push(theCard);
  }
  return result;
}

export function getNumbers(allCards) {
  return allCards.map(card => card[1]);
}

export function getUnique(allCards) {
  return new Set(getNumbers(allCards));
}

export function getCardByNumber(allCards, number, hand) {
  for (const card of allCards) {
    if (card[1] === number) {
      hand.push(card);
    }
  }
}

export function getHighestSingleCard(allCards, times, hand, rang) {
  const rangCopy = [...rang];
  for (let i = 0; i < times; i++) {
    const maxNum = Math.max(...rangCopy);
    getCardByNumber(allCards, maxNum, hand);
    const index = rangCopy.indexOf(maxNum);
    rangCopy.splice(index, 1);
  }
}

export function checkFlush(allCards) {
  for (const col of SUIT) {
    let count = 0;
    for (const card of allCards) {
      if (card[0] === col) {
        count++;
      }
    }
    if (count >= 5) {
      const copy = allCards.filter(card => card[0] === col);
      const flush = [...copy];
      const numFlush = getNumbers(flush);
      const result = [];
      getHighestSingleCard(flush, 5, result, numFlush);
      return [true, result, col, copy];
    }
  }
  return [false, null, null, null];
}

export function checkStraight(allCards) {
  const unique = getUnique(allCards);
  const uniqueLst = Array.from(unique).sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < 3; i++) {
    const possible = new Set();
    const lst = [];
    for (let number = 0; number < 5; number++) {
      const num = uniqueLst[uniqueLst.length - 1 - i] - 4 + number;
      possible.add(num);
      lst.push(num);
    }
    lst.sort((a, b) => b - a);
    
    let ok = true;
    for (const n of possible) {
      if (!unique.has(n)) {
        ok = false;
        break;
      }
    }
    if (ok) {
      for (const num of lst) {
        for (const card of allCards) {
          if (card[1] === num) {
            result.push(card);
            break;
          }
        }
      }
      return [true, result];
    }
  }

  const possible1 = new Set([2, 3, 4, 5, 14]);
  const lst1 = [5, 4, 3, 2, 14];
  let ok2 = true;
  for (const n of possible1) {
    if (!unique.has(n)) {
      ok2 = false;
      break;
    }
  }
  if (ok2) {
    for (const num of lst1) {
      for (const card of allCards) {
        if (card[1] === num) {
          result.push(card);
          break;
        }
      }
    }
    return [true, result];
  }

  return [false, null];
}

export function checkFour(allCards) {
  const numbers = getNumbers(allCards);
  const unique = getUnique(allCards);
  const uniqueLst = Array.from(unique);
  const result = [];

  if (unique.size === 2) {
    let count = 0;
    const first = uniqueLst[0];
    const second = uniqueLst[1];

    for (const num of numbers) {
      if (num === first) {
        count++;
      }
    }

    if (count === 4) {
      getCardByNumber(allCards, first, result);
      for (const card of allCards) {
        if (card[1] === second) {
          result.push(card);
          break;
        }
      }
      return [true, result];
    } else {
      getCardByNumber(allCards, second, result);
      for (const card of allCards) {
        if (card[1] === first) {
          result.push(card);
          break;
        }
      }
      return [true, result];
    }
  } else if (unique.size === 3) {
    const rest = [...numbers];
    for (const num of uniqueLst) {
      const index = rest.indexOf(num);
      if (index !== -1) {
        rest.splice(index, 1);
        const secondIndex = rest.indexOf(num);
        if (secondIndex !== -1) {
          rest.splice(secondIndex, 1);
        }
      }
    }
    if (new Set(rest).size === 2) {
      return [false, null];
    } else {
      getCardByNumber(allCards, rest[0], result);
      const copy = [...uniqueLst];
      const maxNumIndex = copy.indexOf(rest[0]);
      if (maxNumIndex !== -1) copy.splice(maxNumIndex, 1);
      const maxNum = Math.max(...copy);
      for (const card of allCards) {
        if (card[1] === maxNum) {
          result.push(card);
          break;
        }
      }
      return [true, result];
    }
  } else if (uniqueLst.length === 4) {
    const rest2 = [...numbers];
    const other = [];
    for (const num of uniqueLst) {
      other.push(num);
      const index = rest2.indexOf(num);
      if (index !== -1) {
        rest2.splice(index, 1);
      }
    }
    if (new Set(rest2).size === 1) {
      const otherIndex = other.indexOf(rest2[0]);
      if (otherIndex !== -1) other.splice(otherIndex, 1);
      getCardByNumber(allCards, rest2[0], result);
      getHighestSingleCard(allCards, 1, result, other);
      return [true, result];
    } else {
      return [false, null];
    }
  } else {
    return [false, null];
  }
}

export function checkFullHouse(allCards) {
  const numbers = getNumbers(allCards);
  const unique = getUnique(allCards);
  const uniqueLst = Array.from(unique);
  const result = [];

  const twoTime = [...numbers];
  const oneTime = [...numbers];
  
  for (const num of uniqueLst) {
    const i1 = twoTime.indexOf(num);
    if (i1 !== -1) twoTime.splice(i1, 1);
    const i2 = oneTime.indexOf(num);
    if (i2 !== -1) oneTime.splice(i2, 1);
    const i3 = twoTime.indexOf(num);
    if (i3 !== -1) twoTime.splice(i3, 1);
  }

  if (twoTime.length > 0) {
    const maxThrip = Math.max(...twoTime);
    const j1 = oneTime.indexOf(maxThrip);
    if (j1 !== -1) oneTime.splice(j1, 1);
    const j2 = oneTime.indexOf(maxThrip);
    if (j2 !== -1) oneTime.splice(j2, 1);
    
    if (oneTime.length > 0) {
      const maxTwo = Math.max(...oneTime);
      getCardByNumber(allCards, maxThrip, result);
      for (let i = 0; i < 2; i++) {
        for (const card of allCards) {
          if (card[1] === maxTwo && !result.some(c => c[0] === card[0] && c[1] === card[1])) {
            result.push(card);
            break;
          }
        }
      }
      return [true, result];
    }
    return [false, null];
  }
  return [false, null];
}

export function checkThree(allCards) {
  const numbers = getNumbers(allCards);
  const unique = getUnique(allCards);
  const uniqueLst = Array.from(unique);
  const result = [];

  if (unique.size === 5) {
    const rest = [...numbers];
    const other = [...uniqueLst];

    for (const num of uniqueLst) {
      const index = rest.indexOf(num);
      if (index !== -1) {
        rest.splice(index, 1);
      }
    }
    
    if (new Set(rest).size === 1) {
      const thrip = rest[0];
      const otherIndex = other.indexOf(thrip);
      if (otherIndex !== -1) other.splice(otherIndex, 1);
      getCardByNumber(allCards, thrip, result);
      getHighestSingleCard(allCards, 2, result, other);
      return [true, result];
    } else {
      return [false, null];
    }
  } else {
    return [false, null];
  }
}

export function checkTwoPair(allCards) {
  const numbers = getNumbers(allCards);
  const unique = getUnique(allCards);
  const uniqueLst = Array.from(unique);
  const uniqueLstCopy = [...uniqueLst];
  const result = [];

  if (unique.size === 5) {
    const rest = [...numbers];
    for (const num of uniqueLst) {
      const index = rest.indexOf(num);
      if (index !== -1) {
        rest.splice(index, 1);
      }
    }
    
    if (new Set(rest).size === 2) {
      for (let i = 0; i < 2; i++) {
        const maxNum = Math.max(...rest);
        for (const card of allCards) {
          if (card[1] === maxNum) {
            result.push(card);
          }
        }
        const restIndex = rest.indexOf(maxNum);
        if (restIndex !== -1) rest.splice(restIndex, 1);
        const uniqueIndex = uniqueLstCopy.indexOf(maxNum);
        if (uniqueIndex !== -1) uniqueLstCopy.splice(uniqueIndex, 1);
      }

      const maxRes = Math.max(...uniqueLstCopy);
      for (const card of allCards) {
        if (card[1] === maxRes) {
          result.push(card);
        }
      }
      return [true, result];
    }
    return [false, null];
  } else if (unique.size === 4) {
    const rest = [...numbers];
    for (const num of uniqueLst) {
      const index = rest.indexOf(num);
      if (index !== -1) {
        rest.splice(index, 1);
      }
    }
    
    if (new Set(rest).size === 3) {
      for (let i = 0; i < 2; i++) {
        const maxNum = Math.max(...rest);
        for (const card of allCards) {
          if (card[1] === maxNum) {
            result.push(card);
          }
        }
        const restIndex = rest.indexOf(maxNum);
        if (restIndex !== -1) rest.splice(restIndex, 1);
        const uniqueIndex = uniqueLstCopy.indexOf(maxNum);
        if (uniqueIndex !== -1) uniqueLstCopy.splice(uniqueIndex, 1);
      }
      
      const maxNum2 = Math.max(...uniqueLstCopy);
      for (const card of allCards) {
        if (card[1] === maxNum2) {
          result.push(card);
          break;
        }
      }
      return [true, result];
    }
    return [false, null];
  } else {
    return [false, null];
  }
}

export function checkPair(allCards) {
  const numbers = getNumbers(allCards);
  const copyNum = [...numbers];
  const unique = getUnique(allCards);
  const uniqueLst = Array.from(unique);
  const result = [];

  if (unique.size === 6) {
    for (const num of unique) {
      const index = copyNum.indexOf(num);
      if (index !== -1) {
        copyNum.splice(index, 1);
      }
    }
    const pairNum = copyNum[0];
    getCardByNumber(allCards, pairNum, result);
    const rest = [...uniqueLst];
    const restIndex = rest.indexOf(pairNum);
    if (restIndex !== -1) {
      rest.splice(restIndex, 1);
    }
    getHighestSingleCard(allCards, 3, result, rest);
    return [true, result];
  } else {
    return [false, null];
  }
}

export function findHighCard(allCards) {
  const numbers = getNumbers(allCards);
  const result = [];
  getHighestSingleCard(allCards, 5, result, numbers);
  return [true, result];
}

export function getNumbersOfResult(win, result, position) {
  const num = [];
  for (const player of win) {
    const playerKey = JSON.stringify(player);
    const playerResult = result[playerKey];
    if (playerResult && playerResult[1] && playerResult[1][position]) {
      num.push(playerResult[1][position][1]);
    }
  }
  return num;
}

export function checkWin(players, board = []) {
  const currentDeck = createDeck();

  for (const player of players) {
    for (const card of player) {
      const index = currentDeck.findIndex(c => c[0] === card[0] && c[1] === card[1]);
      if (index !== -1) {
        currentDeck.splice(index, 1);
      }
    }
  }
  
  for (const card1 of board) {
    const index = currentDeck.findIndex(c => c[0] === card1[0] && c[1] === card1[1]);
    if (index !== -1) {
      currentDeck.splice(index, 1);
    }
  }
  
  const currentBoard = [...board];

  while (currentBoard.length < 5) {
    const randomIndex = Math.floor(Math.random() * currentDeck.length);
    const theCard = currentDeck[randomIndex];
    currentDeck.splice(randomIndex, 1);
    currentBoard.push(theCard);
  }

  const winner = [];
  const combine = {};
  const result = {};
  const handLevel = [];

  for (const player of players) {
    const allCards = [...currentBoard];
    for (const card of player) {
      allCards.push(card);
    }
    combine[JSON.stringify(player)] = allCards;
  }

  for (const [playerKey, hand] of Object.entries(combine)) {
    // Straight flush
    const flushResult = checkFlush(hand);
    if (flushResult[0] && flushResult[3]) {
      const straightResult = checkStraight(flushResult[3]);
      if (straightResult[0]) {
        result[playerKey] = ['straight flush', straightResult[1], 9];
        handLevel.push(9);
        continue;
      }
    }
    
    // Four of a kind
    const fourResult = checkFour(hand);
    if (fourResult[0]) {
      result[playerKey] = ['four of a kind', fourResult[1], 8];
      handLevel.push(8);
      continue;
    }
    
    // Full house
    const fullHouseResult = checkFullHouse(hand);
    if (fullHouseResult[0]) {
      result[playerKey] = ['full house', fullHouseResult[1], 7];
      handLevel.push(7);
      continue;
    }
    
    // Flush
    if (flushResult[0]) {
      result[playerKey] = ['flush', flushResult[1], 6];
      handLevel.push(6);
      continue;
    }
    
    // Straight
    const straightResult = checkStraight(hand);
    if (straightResult[0]) {
      result[playerKey] = ['straight', straightResult[1], 5];
      handLevel.push(5);
      continue;
    }
    
    // Three of a kind
    const threeResult = checkThree(hand);
    if (threeResult[0]) {
      result[playerKey] = ['three of a kind', threeResult[1], 4];
      handLevel.push(4);
      continue;
    }
    
    // Two pair
    const twoPairResult = checkTwoPair(hand);
    if (twoPairResult[0]) {
      result[playerKey] = ['two pair', twoPairResult[1], 3];
      handLevel.push(3);
      continue;
    }
    
    // One pair
    const pairResult = checkPair(hand);
    if (pairResult[0]) {
      result[playerKey] = ['one pair', pairResult[1], 2];
      handLevel.push(2);
      continue;
    }
    
    // High card
    const highCardResult = findHighCard(hand);
    result[playerKey] = ['high card', highCardResult[1], 1];
    handLevel.push(1);
  }

  const strongest = Math.max(...handLevel);
  for (const [playerKey, rel] of Object.entries(result)) {
    if (rel[2] === strongest) {
      winner.push(JSON.parse(playerKey));
    }
  }

  let count = 0;
  while (winner.length > 1 && count < 5) {
    const numbers = getNumbersOfResult(winner, result, count);
    const numMax = Math.max(...numbers);
    const winnerCopy = [...winner];
    for (const player of winnerCopy) {
      if (result[JSON.stringify(player)][1][count][1] !== numMax) {
        const index = winner.indexOf(player);
        if (index !== -1) {
          winner.splice(index, 1);
        }
      }
    }
    count++;
  }

  return [winner, result, currentBoard];
}

export function calculateWinRate(players, currentBoard = [], checkTime) {
  if (!players || players.length === 0) {
    return {
      success: false,
      win_rates: {},
      iterations: checkTime
    };
  }

  const result = {};
  for (const player of players) {
    if (player && player.length === 2) {
      result[JSON.stringify(player)] = 0;
    }
  }
  
  for (let i = 0; i < checkTime; i++) {
    try {
      const checkResult = checkWin(players, currentBoard);
      const winners = checkResult[0];
      if (winners && winners.length > 0) {
        const total = winners.length;
        for (const winner of winners) {
          const winnerKey = JSON.stringify(winner);
          if (result[winnerKey] !== undefined) {
            result[winnerKey] += 1 / total;
          }
        }
      }
    } catch (error) {
      console.error('Error in simulation iteration:', error);
      // Continue with next iteration
    }
  }
  
  for (const player of players) {
    if (player && player.length === 2) {
      const playerKey = JSON.stringify(player);
      if (result[playerKey] !== undefined) {
        result[playerKey] = result[playerKey] / checkTime;
      }
    }
  }
  
  // Convert to the format expected by the frontend
  const serializableResult = {};
  for (const [playerKey, rate] of Object.entries(result)) {
    try {
      const player = JSON.parse(playerKey);
      if (player && player.length === 2 && player[0] && player[1]) {
        const playerStr = `${player[0][0]}_${player[0][1]}_${player[1][0]}_${player[1][1]}`;
        serializableResult[playerStr] = rate;
      }
    } catch (error) {
      console.error('Error parsing player key:', error);
    }
  }
  
  return {
    success: true,
    win_rates: serializableResult,
    iterations: checkTime
  };
}
