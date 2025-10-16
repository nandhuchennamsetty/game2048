import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { restartGame } from '../redux/reducers/gameSlice';
import '../styles/board.css';

const Scoreboard = () => {
  const dispatch = useDispatch();
  const score = useSelector((s) => s.game.score);
  const best = useSelector((s) => s.game.bestScore);
  const status = useSelector((s) => s.game.status);

  return (
    <div className='scoreboard'>
      <div className='title-box'>
        <div className='big-title'>2048</div>
        <div className='sub'>Combine tiles to reach 2048</div>
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center',marginLeft:25 }}>
        <div className='score-card'>
          <div className='label'>SCORE</div>
          <div className='value'>{score}</div>
        </div>
        <div className='score-card'>
          <div className='label'>BEST</div>
          <div className='value'>{best}</div>
        </div>
        <div style={{ marginLeft: 12 }}>
          <button className='btn primary' onClick={() => dispatch(restartGame())}>
            New Game
          </button>
        </div>
      </div>

      <div className='status-text' style={{ marginLeft: 'auto', marginTop: 8 }}>
        {status !== 'PLAYING' ? status : ''}
      </div>
    </div>
  );
};

export default Scoreboard;
