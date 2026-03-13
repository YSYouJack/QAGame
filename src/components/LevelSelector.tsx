import React, { useState, useEffect, useCallback } from 'react';
import { LevelButton } from './LevelButton';
import { motion } from 'framer-motion';
import { useGamepad } from '../core/useGamepad';

interface LevelSelectorProps {
  onSelect: (level: number) => void;
}

export const LevelSelector: React.FC<LevelSelectorProps> = ({ onSelect }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const levels = [1, 2, 3, 4, 5, 6];

  const handleAction = useCallback((action: string) => {
    switch (action) {
      case 'LEFT':
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
        break;
      case 'RIGHT':
        setSelectedIndex(prev => (prev < levels.length - 1 ? prev + 1 : prev));
        break;
      case 'SELECT':
        onSelect(levels[selectedIndex]);
        break;
    }
  }, [selectedIndex, onSelect, levels.length]);

  useGamepad(handleAction);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handleAction('LEFT');
      } else if (e.key === 'ArrowRight') {
        handleAction('RIGHT');
      } else if (e.key === 'Enter') {
        handleAction('SELECT');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleAction]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <motion.h1 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-5xl font-black mb-12 text-yellow-300 drop-shadow-lg"
      >
        海底大探險：知識問答
      </motion.h1>
      
      <div className="text-xl mb-8 font-bold text-white/80">請選擇你的年級：</div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
        {levels.map((level, index) => (
          <LevelButton
            key={level}
            level={level}
            selected={selectedIndex === index}
            onClick={() => onSelect(level)}
          />
        ))}
      </div>

      <div className="mt-12 text-sm opacity-60 flex gap-4">
        <span>⬅️➡️ 移動</span>
        <span>Enter 選擇</span>
      </div>
    </div>
  );
};
