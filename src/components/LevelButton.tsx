import React from 'react';
import { motion } from 'framer-motion';

interface LevelButtonProps {
  level: number;
  selected: boolean;
  onClick: () => void;
}

export const LevelButton: React.FC<LevelButtonProps> = ({ level, selected, onClick }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        w-24 h-24 rounded-2xl flex flex-col items-center justify-center text-3xl font-black transition-colors
        ${selected ? 'bg-yellow-400 text-blue-900 shadow-xl border-4 border-white' : 'bg-blue-600 text-white hover:bg-blue-500'}
      `}
    >
      <span className="text-sm font-bold opacity-80 mb-1">GRADE</span>
      {level}
    </motion.button>
  );
};
