import { cloneBoard } from './boardUtils';

export function createEmptyBoard(n) {
  return Array.from({ length: n }, () => Array(n).fill(0));
}

export function getEmptyCells(board) {
  const empties = [];
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board.length; c++) {
      if (board[r][c] === 0) empties.push([r, c]);
    }
  }
  return empties;
}

export function addRandomTile(board, probabilityOfTwo = 0.9) {
  const empties = getEmptyCells(board);
  if (empties.length === 0) return board;
  const idx = Math.floor(Math.random() * empties.length);
  const [r, c] = empties[idx];
  const val = Math.random() < probabilityOfTwo ? 2 : 4;
  const newBoard = cloneBoard(board);
  newBoard[r][c] = val;
  return newBoard;
}

export function checkGameStatus(board, target = 2048) {
  // Win check
  for (let r = 0; r < board.length; r++)
    for (let c = 0; c < board.length; c++) if (board[r][c] === target) return 'WON';
  // If any empty cell => still playing
  for (let r = 0; r < board.length; r++)
    for (let c = 0; c < board.length; c++) if (board[r][c] === 0) return 'PLAYING';
  // Check neighbors for possible merges
  const n = board.length;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const v = board[r][c];
      if (r + 1 < n && board[r + 1][c] === v) return 'PLAYING';
      if (c + 1 < n && board[r][c + 1] === v) return 'PLAYING';
    }
  }
  return 'LOST';
}
