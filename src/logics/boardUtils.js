// Pure functions for slide/merge and transforms

export function cloneBoard(board) {
  return board.map((row) => row.slice());
}

export function transpose(board) {
  const n = board.length;
  const res = Array.from({ length: n }, () => Array(n).fill(0));
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) res[c][r] = board[r][c];
  return res;
}

export function reverseRows(board) {
  return board.map((row) => row.slice().reverse());
}

// Slide & merge left for a single row
export function slideAndMergeRowLeft(row) {
  const n = row.length;
  const compressed = row.filter((x) => x !== 0);
  const merged = [];
  let scoreInc = 0;
  for (let i = 0; i < compressed.length; i++) {
    if (i + 1 < compressed.length && compressed[i] === compressed[i + 1]) {
      const val = compressed[i] * 2;
      merged.push(val);
      scoreInc += val;
      i++;
    } else {
      merged.push(compressed[i]);
    }
  }
  while (merged.length < n) merged.push(0);
  return { row: merged, scoreInc };
}

export function moveLeft(board) {
  const n = board.length;
  let changed = false;
  let scoreInc = 0;
  const newBoard = [];
  for (let r = 0; r < n; r++) {
    const { row, scoreInc: inc } = slideAndMergeRowLeft(board[r]);
    newBoard.push(row);
    scoreInc += inc;
    if (!changed) {
      for (let c = 0; c < n; c++)
        if (row[c] !== board[r][c]) {
          changed = true;
          break;
        }
    }
  }
  return { board: newBoard, changed, scoreInc };
}

export function moveRight(board) {
  const reversed = reverseRows(board);
  const { board: moved, changed, scoreInc } = moveLeft(reversed);
  return { board: reverseRows(moved), changed, scoreInc };
}

export function moveUp(board) {
  const transposed = transpose(board);
  const { board: moved, changed, scoreInc } = moveLeft(transposed);
  return { board: transpose(moved), changed, scoreInc };
}

export function moveDown(board) {
  const transposed = transpose(board);
  const { board: moved, changed, scoreInc } = moveRight(transposed);
  return { board: transpose(moved), changed, scoreInc };
}
