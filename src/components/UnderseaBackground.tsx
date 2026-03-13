import React from 'react';
import { motion } from 'framer-motion';

export const UnderseaBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-gradient-to-b from-blue-600 to-blue-950">
      {/* Animated bubbles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white/20 rounded-full"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: window.innerHeight + 100,
            width: Math.random() * 20 + 5,
            height: Math.random() * 20 + 5
          }}
          animate={{ 
            y: -100,
            x: `+=${Math.random() * 50 - 25}` 
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity,
            delay: Math.random() * 20
          }}
        />
      ))}
      
      {/* Seaweed */}
      <div className="absolute bottom-0 w-full flex justify-around items-end px-12 opacity-40">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="w-8 bg-green-600 rounded-t-full origin-bottom"
            style={{ height: Math.random() * 200 + 100 }}
            animate={{ skewX: [5, -5, 5] }}
            transition={{ duration: 3 + i % 3, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>
    </div>
  );
};
