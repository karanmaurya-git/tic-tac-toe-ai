// ai.js — the "brain" of the AI opponent.
// Three difficulty levels, from a coin flip to a mathematically unbeatable player.

export const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],           // diagonals
];

// Returns "X", "O", "draw", or null (game still in progress)
export function getWinner(board) {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  if (board.every((cell) => cell !== null)) return "draw";
  return null;
}

// Returns the winning line (array of 3 indices) if there is one, else null.
// Used purely for the UI strike-through animation.
export function getWinningLine(board) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return line;
    }
  }
  return null;
}

function emptyIndices(board) {
  return board.reduce((acc, cell, i) => {
    if (cell === null) acc.push(i);
    return acc;
  }, []);
}

function randomMove(board) {
  const empties = emptyIndices(board);
  return empties[Math.floor(Math.random() * empties.length)];
}

// Would `player` win immediately by playing at `index`?
function isWinningMove(board, index, player) {
  const testBoard = [...board];
  testBoard[index] = player;
  return getWinner(testBoard) === player;
}

// --- Medium: rule-based ---
// 1. Take a winning move if available
// 2. Otherwise block the opponent's winning move
// 3. Otherwise take the center
// 4. Otherwise take a random open corner
// 5. Otherwise take any random open cell
function ruleBasedMove(board, aiPlayer, humanPlayer) {
  const empties = emptyIndices(board);

  for (const i of empties) {
    if (isWinningMove(board, i, aiPlayer)) return i;
  }
  for (const i of empties) {
    if (isWinningMove(board, i, humanPlayer)) return i;
  }
  if (board[4] === null) return 4;

  const corners = [0, 2, 6, 8].filter((i) => board[i] === null);
  if (corners.length > 0) {
    return corners[Math.floor(Math.random() * corners.length)];
  }

  return randomMove(board);
}

// --- Hard: minimax with alpha-beta pruning ---
// Explores every possible future game state and picks the move that
// guarantees the best outcome for the AI, assuming the human also plays
// optimally. This makes the AI mathematically unbeatable — the worst a
// human can do is force a draw.
function minimax(board, depth, isMaximizing, aiPlayer, humanPlayer, alpha, beta) {
  const winner = getWinner(board);
  if (winner === aiPlayer) return 10 - depth;
  if (winner === humanPlayer) return depth - 10;
  if (winner === "draw") return 0;

  const empties = emptyIndices(board);

  if (isMaximizing) {
    let best = -Infinity;
    for (const i of empties) {
      board[i] = aiPlayer;
      const score = minimax(board, depth + 1, false, aiPlayer, humanPlayer, alpha, beta);
      board[i] = null;
      best = Math.max(best, score);
      alpha = Math.max(alpha, score);
      if (beta <= alpha) break; // prune
    }
    return best;
  } else {
    let best = Infinity;
    for (const i of empties) {
      board[i] = humanPlayer;
      const score = minimax(board, depth + 1, true, aiPlayer, humanPlayer, alpha, beta);
      board[i] = null;
      best = Math.min(best, score);
      beta = Math.min(beta, score);
      if (beta <= alpha) break; // prune
    }
    return best;
  }
}

function minimaxMove(board, aiPlayer, humanPlayer) {
  let bestScore = -Infinity;
  let bestMove = null;
  const workingBoard = [...board];

  for (const i of emptyIndices(workingBoard)) {
    workingBoard[i] = aiPlayer;
    const score = minimax(workingBoard, 0, false, aiPlayer, humanPlayer, -Infinity, Infinity);
    workingBoard[i] = null;
    if (score > bestScore) {
      bestScore = score;
      bestMove = i;
    }
  }

  return bestMove;
}

// Public entry point: pick a move for the AI given the current board,
// chosen difficulty, and which symbol each side plays.
export function getBestMove(board, difficulty, aiPlayer, humanPlayer) {
  switch (difficulty) {
    case "easy":
      return randomMove(board);
    case "medium":
      return ruleBasedMove(board, aiPlayer, humanPlayer);
    case "hard":
      return minimaxMove(board, aiPlayer, humanPlayer);
    default:
      return randomMove(board);
  }
}
