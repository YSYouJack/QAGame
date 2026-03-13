export interface Question {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  difficulty: number;
  source: 'LLM' | 'Fallback';
}

export type AnimationKey = 'IDLE' | 'CORRECT' | 'WRONG' | 'PASS';

export interface HostState {
  id: string;
  animationKey: AnimationKey;
  svgConfig?: Record<string, any>;
}

export interface ResultEntry {
  questionId: string;
  userChoice: number | null;
  isCorrect: boolean;
  animationTriggered: AnimationKey;
}

export interface GameSession {
  sessionId: string;
  level: number;
  questions: Question[];
  currentIndex: number;
  results: ResultEntry[];
  status: 'IDLE' | 'SELECTING_LEVEL' | 'PLAYING' | 'COMPLETED';
}
