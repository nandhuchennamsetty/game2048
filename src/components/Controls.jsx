import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setBoard, setScore, setStatus, pushHistory, undo, setSize } from '../redux/reducers/gameSlice';
import { addRandomTile, checkGameStatus } from '../logics/gameManager';
import { moveLeft, moveRight, moveUp, moveDown } from '../logics/boardUtils';
import '../styles/board.css';
const Controls = () => {
  const dispatch = useDispatch();
  const board = useSelector((s) => s.game.board);
  const score = useSelector((s) => s.game.score);
  const status = useSelector((s) => s.game.status);
  const history = useSelector((s) => s.game.history);
  const size = useSelector((s) => s.game.size);
  const [sizeInput, setSizeInput] = useState(size);

  function applyMove(moveFn) {
    if (status !== 'PLAYING') return;
    const { board: newBoard, changed, scoreInc } = moveFn(board);
    if (!changed) return;
    dispatch(pushHistory({ board: board.map((r) => r.slice()), score, status }));
    const withTile = addRandomTile(newBoard);
    dispatch(setBoard(withTile));
    dispatch(setScore(score + scoreInc));
    dispatch(setStatus(checkGameStatus(withTile)));
  }

  return (
    <div className='controls-panel'>
      <div className='arrow-controls'>
        <button className='arrow' onClick={() => applyMove(moveUp)}>
          ▲
        </button>
        <div className='hrow'>
          <button className='arrow' onClick={() => applyMove(moveLeft)}>
            ◀
          </button>
          <button className='arrow' onClick={() => applyMove(moveRight)}>
            ▶
          </button>
        </div>
        <button className='arrow' onClick={() => applyMove(moveDown)}>
          ▼
        </button>
      </div>

      <div className='misc-controls'>
        <button className='btn' onClick={() => dispatch(undo())} disabled={history.length === 0}>
          Undo
        </button>
        <div className='size-control'>
          <label>Board size</label>
          <input
            type='number'
            min='3'
            max='8'
            value={sizeInput}
            onChange={(e) => setSizeInput(Number(e.target.value))}
          />
          <button
            className='btn'
            onClick={() => {
              dispatch(setSize(sizeInput));
              dispatch({ type: 'game/restartGame', payload: { size: sizeInput } });
            }}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default Controls;
