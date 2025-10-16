import { createSlice } from '@reduxjs/toolkit';
import { createEmptyBoard, addRandomTile } from '../../logics/gameManager';

const DEFAULT_SIZE = 4;

const initialBoard = (() => {
  let b = createEmptyBoard(DEFAULT_SIZE);
  b = addRandomTile(b);
  b = addRandomTile(b);
  return b;
})();

const initialState = {
  board: initialBoard,
  size: DEFAULT_SIZE,
  score: 0,
  bestScore: Number(localStorage.getItem('bestScore') || 0),
  status: 'PLAYING', // PLAYING | WON | LOST
  history: [],
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setBoard(state, action) {
      state.board = action.payload;
    },
    setScore(state, action) {
      state.score = action.payload;
      if (state.score > state.bestScore) {
        state.bestScore = state.score;
        localStorage.setItem('bestScore', state.bestScore);
      }
    },
    setStatus(state, action) {
      state.status = action.payload;
    },
    restartGame(state, action) {
      const size = action.payload?.size || state.size;
      let b = createEmptyBoard(size);
      b = addRandomTile(b);
      b = addRandomTile(b);
      state.board = b;
      state.size = size;
      state.score = 0;
      state.status = 'PLAYING';
      state.history = [];
    },
    pushHistory(state, action) {
      state.history.push(action.payload);
      if (state.history.length > 20) state.history.shift();
    },
    undo(state) {
      if (state.history.length === 0) return;
      const last = state.history.pop();
      state.board = last.board;
      state.score = last.score;
      state.status = last.status;
    },
    setSize(state, action) {
      state.size = action.payload;
    },
  },
});

export const { setBoard, setScore, setStatus, restartGame, pushHistory, undo, setSize } =
  gameSlice.actions;
export default gameSlice.reducer;
