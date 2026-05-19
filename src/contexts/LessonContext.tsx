import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Lesson } from '../types';

interface LessonContextType {
  currentLesson: Lesson | null;
  setCurrentLesson: (lesson: Lesson) => void;
  currentExplanationIdx: number;
  goToNextExplanation: () => void;
  resetLesson: () => void;
}

const LessonContext = createContext<LessonContextType>({} as LessonContextType);

export const LessonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLesson, setCurrentLessonState] = useState<Lesson | null>(null);
  const [currentExplanationIdx, setCurrentExplanationIdx] = useState(0);

  const setCurrentLesson = useCallback((lesson: Lesson) => {
    setCurrentLessonState(lesson);
    setCurrentExplanationIdx(0);
  }, []);

  const goToNextExplanation = useCallback(() => {
    if (currentLesson && currentExplanationIdx < currentLesson.explanationPages.length) {
      setCurrentExplanationIdx(prev => prev + 1);
    }
  }, [currentLesson, currentExplanationIdx]);

  const resetLesson = useCallback(() => {
    setCurrentLessonState(null);
    setCurrentExplanationIdx(0);
  }, []);

  return (
    <LessonContext.Provider value={{
      currentLesson,
      setCurrentLesson,
      currentExplanationIdx,
      goToNextExplanation,
      resetLesson,
    }}>
      {children}
    </LessonContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLesson = () => useContext(LessonContext);