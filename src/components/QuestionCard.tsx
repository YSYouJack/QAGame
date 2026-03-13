import React from 'react';
import { motion } from 'framer-motion';

interface QuestionCardProps {
  prompt: string;
  options: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ prompt, options, selectedIndex, onSelect }) => {
  return (
    <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border-2 border-white/20 shadow-2xl max-w-2xl w-full">
      <h2 className="text-3xl font-black mb-8 text-center leading-relaxed">
        {prompt}
      </h2>
      
      <div className="grid grid-cols-1 gap-4">
        {options.map((option, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(index)}
            className={`
              p-6 rounded-2xl text-2xl font-bold transition-all text-left flex items-center
              ${selectedIndex === index 
                ? 'bg-yellow-400 text-blue-900 border-4 border-white' 
                : 'bg-white/20 text-white hover:bg-white/30 border-2 border-transparent'}
            `}
          >
            <span className="w-10 h-10 rounded-full bg-black/20 flex items-center justify-center mr-4 text-lg">
              {index === 0 ? 'A' : 'B'}
            </span>
            {option}
          </motion.button>
        ))}
      </div>
    </div>
  );
};
