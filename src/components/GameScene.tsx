import React, { useState, useCallback, useEffect } from 'react';
import { GameSession, AnimationKey } from '../core/types';
import { SeaAnimalHost } from '../animations/SeaAnimalHost';
import { QuestionCard } from './QuestionCard';
import { PassButton } from './PassButton';
import { UnderseaBackground } from './UnderseaBackground';
import { useGamepad } from '../core/useGamepad';
import { motion, AnimatePresence } from 'framer-motion';

interface GameSceneProps {
  session: GameSession;
  onAnswer: (choice: number | null) => void;
}

export const GameScene: React.FC<GameSceneProps> = ({ session, onAnswer }) => {
  const [selectedIndex, setSelectedIndex] = useState(0); // 0, 1 for options, 2 for PASS
  const [currentAnimation, setCurrentAnimation] = useState<AnimationKey>('IDLE');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentQuestion = session.questions[session.currentIndex];

  const handleConfirm = useCallback(() => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    const choice = selectedIndex === 2 ? null : selectedIndex;
    
    // Trigger animation first
    let animation: AnimationKey = 'PASS';
    if (choice !== null) {
      animation = choice === currentQuestion.correctIndex ? 'CORRECT' : 'WRONG';
    }
    setCurrentAnimation(animation);

    // Wait for animation, then move to next question
    setTimeout(() => {
      onAnswer(choice);
      setCurrentAnimation('IDLE');
      setSelectedIndex(0);
      setIsTransitioning(false);
    }, 2000);
  }, [selectedIndex, currentQuestion, onAnswer, isTransitioning]);

  const handleAction = useCallback((action: string) => {
    if (isTransitioning) return;

    switch (action) {
      case 'UP':
      case 'LEFT':
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
        break;
      case 'DOWN':
      case 'RIGHT':
        setSelectedIndex(prev => (prev < 2 ? prev + 1 : prev));
        break;
      case 'SELECT':
        handleConfirm();
        break;
      case 'PASS':
        setSelectedIndex(2);
        handleConfirm();
        break;
    }
  }, [handleConfirm, isTransitioning]);

  useGamepad(handleAction);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTransitioning) return;
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') handleAction('LEFT');
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') handleAction('RIGHT');
      if (e.key === 'Enter') handleAction('SELECT');
      if (e.key === 'p' || e.key === 'P') handleAction('PASS');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleAction, isTransitioning]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative">
      <UnderseaBackground />
      
      {/* HUD */}
      <div className="absolute top-8 left-8 bg-black/30 px-6 py-2 rounded-full border border-white/20">
        <span className="text-yellow-400 font-bold mr-2">進度:</span>
        <span className="text-2xl font-black">{session.currentIndex + 1} / 5</span>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full max-w-6xl">
        <SeaAnimalHost animationKey={currentAnimation} />
        
        <AnimatePresence mode="wait">
          {!isTransitioning && currentQuestion && (
            <motion.div
              key={session.currentIndex}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              className="flex flex-col items-center flex-1"
            >
              <QuestionCard
                prompt={currentQuestion.prompt}
                options={currentQuestion.options}
                selectedIndex={selectedIndex < 2 ? selectedIndex : -1}
                onSelect={(idx) => {
                  setSelectedIndex(idx);
                  // Optional: Auto-confirm on click if you want
                }}
              />
              <PassButton
                selected={selectedIndex === 2}
                onClick={() => {
                   setSelectedIndex(2);
                   handleConfirm();
                }}
              />
              
              <div className="mt-8 text-sm opacity-50">
                使用 ⬅️➡️ 方向鍵移動，Enter 確認選擇
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
