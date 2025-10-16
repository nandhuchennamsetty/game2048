import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Tile from './Tile';
import { setBoard, setScore, setStatus } from '../redux/reducers/gameSlice';
import { addRandomTile, checkGameStatus } from '../logics/gameManager';
import { moveLeft, moveRight, moveUp, moveDown } from '../logics/boardUtils';
import '../styles/board.css';

const GameBoard = () => {
  const board = useSelector((s) => s.game.board);
  const status = useSelector((s) => s.game.status);
  const score = useSelector((s) => s.game.score);
  const dispatch = useDispatch();

  useEffect(() => {
    function handleKey(e) {
      if (status !== 'PLAYING') return;
      let moved;
      if (e.key === 'ArrowLeft') moved = moveLeft(board);
      else if (e.key === 'ArrowRight') moved = moveRight(board);
      else if (e.key === 'ArrowUp') moved = moveUp(board);
      else if (e.key === 'ArrowDown') moved = moveDown(board);
      else return;

      if (moved && moved.changed) {
        const withTile = addRandomTile(moved.board);
        dispatch(setBoard(withTile));
        dispatch(setScore(score + moved.scoreInc));
        dispatch(setStatus(checkGameStatus(withTile)));
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [board, dispatch, score, status]);

  const n = board.length;

  return (
    <div className='game-area' >
      <div className='grid' style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
        {board.flat().map((val, idx) => (
          <Tile key={idx} value={val} />
        ))}
      </div>

      {status !== 'PLAYING' && (
        <div className={`overlay ${status === 'WON' ? 'won' : 'lost'}`}>
          <div className='overlay-inner'>
            <h2>{status === 'WON' ? 'You Win!' : 'Game Over'}</h2>
            <button className='btn' onClick={() => dispatch({ type: 'game/restartGame' })}>
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameBoard;
