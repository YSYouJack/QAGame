import React from 'react';
import { useGameSession } from './core/useGameSession';
import { LevelSelector } from './components/LevelSelector';
import { GameScene } from './components/GameScene';
import { ResultsScreen } from './components/ResultsScreen';

function App() {
  const { session, startSession, handleAnswer, resetGame, loading } = useGameSession();

  return (
    <div className="min-h-screen bg-blue-900 text-white relative overflow-hidden">
      <div className="relative z-10">
        {session.status === 'SELECTING_LEVEL' && !loading && (
          <LevelSelector onSelect={startSession} />
        )}
        
        {loading && (
          <div className="flex flex-col items-center justify-center min-h-screen">
            <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mb-4" />
            <div className="text-2xl font-bold text-yellow-300 animate-pulse">正在生成問題...</div>
          </div>
        )}

        {session.status === 'PLAYING' && !loading && (
          <GameScene session={session} onAnswer={handleAnswer} />
        )}

        {session.status === 'COMPLETED' && (
          <ResultsScreen 
            results={session.results} 
            onRestart={resetGame} 
          />
        )}
      </div>
    </div>
  );
}

export default App;
