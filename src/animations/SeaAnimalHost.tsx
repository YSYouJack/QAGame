import React from 'react';
import { motion } from 'framer-motion';
import { AnimationKey } from '../core/types';

interface SeaAnimalHostProps {
  animationKey: AnimationKey;
}

const variants = {
  IDLE: {
    y: [0, -20, 0],
    scale: [1, 1.05, 1],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  CORRECT: {
    scale: [1, 1.5, 1],
    rotate: [0, 360],
    transition: { duration: 1 },
  },
  WRONG: {
    x: [0, -20, 20, -20, 20, 0],
    transition: { duration: 0.5 },
  },
  PASS: {
    opacity: [1, 0.5, 1],
    scale: [1, 0.8, 1],
    transition: { duration: 1 },
  },
};

export const SeaAnimalHost: React.FC<SeaAnimalHostProps> = ({ animationKey }) => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center p-8"
      animate={animationKey}
      variants={variants}
    >
      <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Jellyfish body */}
        <motion.path
          initial={{ d: "M40 100C40 66.8629 66.8629 40 100 40C133.137 40 160 66.8629 160 100V120H40V100Z" }}
          d="M40 100C40 66.8629 66.8629 40 100 40C133.137 40 160 66.8629 160 100V120H40V100Z"
          fill="#4FD1C5"
        />
        {/* Tentacles */}
        <motion.rect x="50" y="120" width="10" height="40" rx="5" fill="#4FD1C5" style={{ originY: 0 }} animate={{ scaleY: [1, 1.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
        <motion.rect x="80" y="120" width="10" height="60" rx="5" fill="#4FD1C5" style={{ originY: 0 }} animate={{ scaleY: [1, 0.66, 1] }} transition={{ duration: 2, repeat: Infinity }} />
        <motion.rect x="110" y="120" width="10" height="45" rx="5" fill="#4FD1C5" style={{ originY: 0 }} animate={{ scaleY: [1, 1.44, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
        <motion.rect x="140" y="120" width="10" height="55" rx="5" fill="#4FD1C5" style={{ originY: 0 }} animate={{ scaleY: [1, 0.63, 1] }} transition={{ duration: 2.2, repeat: Infinity }} />
        
        {/* Eyes */}
        <circle cx="80" cy="80" r="8" fill="white" />
        <circle cx="120" cy="80" r="8" fill="white" />
        <circle cx="80" cy="80" r="4" fill="black" />
        <circle cx="120" cy="80" r="4" fill="black" />
        
        {/* Mouth */}
        <motion.path
          initial={{ d: "M85 105Q100 115 115 105" }}
          animate={{ d: animationKey === 'CORRECT' ? "M85 105Q100 125 115 105" : "M85 105Q100 115 115 105" }}
          stroke="black"
          strokeWidth="3"
          strokeLinecap="round"
          fill="transparent"
        />
      </svg>
      <div className="mt-4 text-xl font-bold text-teal-700 bg-white/80 px-4 py-2 rounded-full shadow-lg">
        {animationKey === 'IDLE' && '你好呀！來挑戰看看吧！'}
        {animationKey === 'CORRECT' && '太棒了！答對了！'}
        {animationKey === 'WRONG' && '沒關係，下次會更好！'}
        {animationKey === 'PASS' && '跳過這題，我們看下一題吧！'}
      </div>
    </motion.div>
  );
};
