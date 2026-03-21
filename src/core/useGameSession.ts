import { useState, useCallback } from 'react';
import { GameSession, Question, ResultEntry, AnimationKey } from './types';
import { generateQuestion } from '../services/gemini';
import fallbackQuestions from '../assets/fallback_questions.json';

const INITIAL_SESSION: GameSession = {
  sessionId: '',
  level: 1,
  questions: [],
  currentIndex: 0,
  results: [],
  status: 'SELECTING_LEVEL',
};

export const useGameSession = () => {
  const [session, setSession] = useState<GameSession>(INITIAL_SESSION);
  const [loading, setLoading] = useState(false);

  const startSession = useCallback(async (level: number) => {
    setLoading(true);
    setSession(prev => ({
      ...prev,
      level,
      status: 'PLAYING',
      currentIndex: 0,
      results: [],
    }));

    const questions: Question[] = [];
    for (let i = 0; i < 5; i++) {
      try {
        const q = await generateQuestion(level);
        console.log(`Question ${i + 1}: Generated via Gemini API`);
        questions.push({
          id: Math.random().toString(36).substr(2, 9),
          ...q,
        } as Question);
      } catch (e) {
        console.warn(`Question ${i + 1}: API failed, using Fallback. Error:`, e);
        const fallbacks = (fallbackQuestions as any)[level.toString()];
        const randomFallback = fallbacks[Math.floor(Math.random() * fallbacks.length)];
        questions.push({
          id: Math.random().toString(36).substr(2, 9),
          ...randomFallback,
          difficulty: level,
          source: 'Fallback',
        } as Question);
      }
    }

    setSession(prev => ({
      ...prev,
      questions,
      sessionId: Math.random().toString(36).substr(2, 9),
    }));
    setLoading(false);
  }, []);

  const handleAnswer = useCallback((userChoice: number | null) => {
    setSession(prev => {
      const currentQuestion = prev.questions[prev.currentIndex];
      const isCorrect = userChoice === currentQuestion.correctIndex;
      let animationKey: AnimationKey = 'PASS';
      
      if (userChoice !== null) {
        animationKey = isCorrect ? 'CORRECT' : 'WRONG';
      }

      const result: ResultEntry = {
        questionId: currentQuestion.id,
        userChoice,
        isCorrect,
        animationTriggered: animationKey,
      };

      const newResults = [...prev.results, result];
      const nextIndex = prev.currentIndex + 1;
      const isFinished = nextIndex >= 5;

      return {
        ...prev,
        results: newResults,
        currentIndex: nextIndex,
        status: isFinished ? 'COMPLETED' : 'PLAYING',
      };
    });
  }, []);

  const resetGame = useCallback(() => {
    setSession(INITIAL_SESSION);
  }, []);

  return {
    session,
    loading,
    startSession,
    handleAnswer,
    resetGame,
  };
};
