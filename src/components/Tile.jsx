import React from 'react';
import '../styles/tile.css';
const Tile = ({ value }) => {
  const cls = value === 0 ? 'tile tile-empty' : `tile tile-${value}`;
  return (
    <div className={cls} aria-label={`tile ${value}`}>
      {value !== 0 && <div className='tile-inner'>{value}</div>}
    </div>
  );
};

export default Tile;
