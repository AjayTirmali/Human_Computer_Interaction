"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type QuizRecord = { best: number; last: number; total: number; attempts: number };

export type Progress = {
  visited: string[];
  completed: string[];
  quizzes: Record<string, QuizRecord>;
  lastTopic?: string;
  lastVisitedAt?: number;
};

const EMPTY: Progress = { visited: [], completed: [], quizzes: {} };
const KEY = "hci-learning-progress-v1";

type Ctx = {
  progress: Progress;
  loaded: boolean;
  markVisited: (slug: string) => void;
  toggleComplete: (slug: string) => void;
  recordQuiz: (slug: string, score: number, total: number) => void;
  reset: () => void;
};

const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(EMPTY);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setProgress({ ...EMPTY, ...JSON.parse(raw) });
    } catch {
      /* ignore corrupt storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(progress));
    } catch {
      /* storage unavailable */
    }
  }, [progress, loaded]);

  const markVisited = useCallback((slug: string) => {
    setProgress((p) => ({
      ...p,
      visited: p.visited.includes(slug) && p.lastTopic === slug ? p.visited : Array.from(new Set([...p.visited, slug])),
      lastTopic: slug,
      lastVisitedAt: Date.now(),
    }));
  }, []);

  const toggleComplete = useCallback((slug: string) => {
    setProgress((p) => ({
      ...p,
      completed: p.completed.includes(slug)
        ? p.completed.filter((s) => s !== slug)
        : [...p.completed, slug],
    }));
  }, []);

  const recordQuiz = useCallback((slug: string, score: number, total: number) => {
    setProgress((p) => {
      const prev = p.quizzes[slug];
      const pct = total ? Math.round((score / total) * 100) : 0;
      return {
        ...p,
        quizzes: {
          ...p.quizzes,
          [slug]: {
            best: Math.max(prev?.best ?? 0, pct),
            last: pct,
            total,
            attempts: (prev?.attempts ?? 0) + 1,
          },
        },
      };
    });
  }, []);

  const reset = useCallback(() => setProgress(EMPTY), []);

  const value = useMemo(
    () => ({ progress, loaded, markVisited, toggleComplete, recordQuiz, reset }),
    [progress, loaded, markVisited, toggleComplete, recordQuiz, reset],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}

/** Per-topic progress: 100 when completed, 50 when visited, else 0. */
export function topicPercent(p: Progress, slug: string) {
  if (p.completed.includes(slug)) return 100;
  if (p.visited.includes(slug)) return 50;
  return 0;
}
