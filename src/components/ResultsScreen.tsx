import React, { useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ResultEntry } from '../core/types';
import { useGamepad } from '../core/useGamepad';

interface ResultsScreenProps {
  results: ResultEntry[];
  onRestart: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ results, onRestart }) => {
  const correctCount = results.filter(r => r.isCorrect).length;
  const passCount = results.filter(r => r.userChoice === null).length;
  const wrongCount = results.length - correctCount - passCount;

  const handleAction = useCallback((action: string) => {
    if (action === 'SELECT') {
      onRestart();
    }
  }, [onRestart]);

  useGamepad(handleAction);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        onRestart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onRestart]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/10 backdrop-blur-xl p-12 rounded-[3rem] border-4 border-white/30 shadow-2xl flex flex-col items-center max-w-xl w-full"
      >
        <h2 className="text-6xl font-black text-yellow-300 mb-8 drop-shadow-lg">大功告成！</h2>
        
        <div className="grid grid-cols-3 gap-8 mb-12 w-full">
          <div className="flex flex-col items-center">
            <span className="text-4xl mb-2">✅</span>
            <span className="text-2xl font-bold">{correctCount}</span>
            <span className="text-sm opacity-60">答對</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl mb-2">❌</span>
            <span className="text-2xl font-bold">{wrongCount}</span>
            <span className="text-sm opacity-60">答錯</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl mb-2">⏩</span>
            <span className="text-2xl font-bold">{passCount}</span>
            <span className="text-sm opacity-60">跳過</span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onRestart}
          className="bg-yellow-400 text-blue-900 px-12 py-6 rounded-full text-3xl font-black shadow-xl hover:bg-yellow-300 transition-colors"
        >
          再玩一次！
        </motion.button>
      </motion.div>
    </div>
  );
};
