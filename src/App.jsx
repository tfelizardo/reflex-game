import React, { useState } from 'react';
import StartScreen from './components/StartScreen';
import Game from './components/Game';
import ResultScreen from './components/ResultScreen';
import './App.css';

function App() {
  const [gameState, setGameState] = useState('START'); // START, PLAYING, RESULT
  const [results, setResults] = useState({ score: 0, avgReaction: 0 });

  const startGame = () => {
    console.log('Iniciando jogo...');
    setGameState('PLAYING');
  };

  const endGame = (finalResults) => {
    console.log('Fim de jogo:', finalResults);
    setResults(finalResults);
    setGameState('RESULT');
  };

  const restartGame = () => {
    console.log('Reiniciando jogo...');
    setGameState('START');
  };

  return (
    <>
      {gameState !== 'PLAYING' && (
        <header className="app-header">
          <h1>reflex.game</h1>
          <span className="header-tag">thiago.dev</span>
        </header>
      )}
      <div className="App">
        {gameState === 'START' && <StartScreen onStart={startGame} />}
        {gameState === 'PLAYING' && <Game onEnd={endGame} onHome={restartGame} />}
        {gameState === 'RESULT' && <ResultScreen results={results} onRestart={restartGame} />}
      </div>
      {gameState !== 'PLAYING' && (
        <footer className="app-footer">
          © 2026 thiago.dev
        </footer>
      )}
    </>
  );
}

export default App;
