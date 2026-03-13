import React from 'react';
import { motion } from 'framer-motion';

interface PassButtonProps {
  selected: boolean;
  onClick: () => void;
}

export const PassButton: React.FC<PassButtonProps> = ({ selected, onClick }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        mt-8 px-12 py-4 rounded-full text-xl font-black transition-all border-2
        ${selected 
          ? 'bg-white text-blue-900 border-yellow-400 scale-110 shadow-lg' 
          : 'bg-blue-800/50 text-white/70 border-white/20 hover:text-white hover:border-white'}
      `}
    >
      跳過這題 (PASS)
    </motion.button>
  );
};
