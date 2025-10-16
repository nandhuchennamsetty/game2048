import React from 'react';
import GameBoard from './components/GameBoard';
import Controls from './components/Controls';
import Scoreboard from './components/Scoreboard';
import './App.css';

export default function App() {
  return (
    <div className='app-root'>
      <header className='app-header'>
        <Scoreboard />
      </header>

      <main className='main'>
        <section className='center-panel'>
          <GameBoard />
        </section>

        <aside className='right-panel'>
          <Controls />
          <div className='notes'>
            <h3>How to play</h3>
            <ol>
              <li>Use arrow keys or on-screen arrows to move tiles.</li>
              <li>Combine same tiles to increase score.</li>
              <li>Reach 2048 to win or play beyond.</li>
            </ol>
          </div>
        </aside>
      </main>

      <footer className='footer'>
        <span>
          2048 Game &copy; {new Date().getFullYear()} &mdash; Inspired by&nbsp;
          <a href='https://play2048.co/' target='_blank' rel='noopener noreferrer'>
            the original 2048
          </a>
        </span>
      </footer>
    </div>
  );
}
