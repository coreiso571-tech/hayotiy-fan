import { useCallback, useEffect, useState } from 'react';
import { ProgressState } from '../types/app';

const STORAGE_KEY = 'hayotiy_fan_v3_progress';

const DEFAULT_PROGRESS: ProgressState = {
  xp: 0,
  solvedProblemIds: [],
  aiProblemsSolved: 0,
};

function loadInitialProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      xp: typeof parsed.xp === 'number' && parsed.xp >= 0 ? parsed.xp : 0,
      solvedProblemIds: Array.isArray(parsed.solvedProblemIds)
        ? parsed.solvedProblemIds
        : [],
      aiProblemsSolved:
        typeof parsed.aiProblemsSolved === 'number' && parsed.aiProblemsSolved >= 0
          ? parsed.aiProblemsSolved
          : 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function getStudentRank(xp: number): string {
  if (xp >= 500) return 'Koinot eksperti';
  if (xp >= 300) return 'Usta muhandis';
  if (xp >= 150) return 'Amaliyotchi olim';
  if (xp >= 50) return 'Yosh tadqiqotchi';
  return 'Boshlovchi kashfiyotchi';
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const recordSolvedProblem = useCallback(
    (problemId: string, isAiGenerated = false): boolean => {
      let awarded = false;
      setProgress((prev) => {
        if (prev.solvedProblemIds.includes(problemId)) {
          return prev;
        }
        awarded = true;
        return {
          xp: prev.xp + 25,
          solvedProblemIds: [...prev.solvedProblemIds, problemId],
          aiProblemsSolved: prev.aiProblemsSolved + (isAiGenerated ? 1 : 0),
        };
      });
      return awarded;
    },
    []
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return {
    progress,
    recordSolvedProblem,
    resetProgress,
  };
}
