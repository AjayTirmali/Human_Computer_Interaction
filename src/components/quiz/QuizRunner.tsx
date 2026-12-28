"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XCircle, Trophy, RotateCcw, ArrowRight, Shuffle } from "lucide-react";
import type { McqItem } from "@/data/quizzes";
import { useProgress } from "@/lib/progress";
import { ProgressBar } from "@/components/ui";

type Shuffled = { id: string; q: string; explanation: string; topic: string; options: { text: string; correct: boolean }[] };

function shuffleArr<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function build(pool: McqItem[], count: number): Shuffled[] {
  return shuffleArr(pool)
    .slice(0, count)
    .map((it) => ({
      id: it.id,
      q: it.q,
      explanation: it.explanation,
      topic: it.topic,
      options: shuffleArr(it.options.map((text, i) => ({ text, correct: i === it.answer }))),
    }));
}

export default function QuizRunner({
  quizKey,
  title,
  description,
  pool,
  count,
}: {
  quizKey: string;
  title: string;
  description: string;
  pool: McqItem[];
  count: number;
}) {
  const { recordQuiz, progress } = useProgress();
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState<Shuffled[]>([]);
  const [idx, setIdx] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);

  const start = () => {
    setQuestions(build(pool, count));
    setIdx(0);
    setChoice(null);
    setScore(0);
    setResults([]);
    setFinished(false);
    setStarted(true);
  };

  const q = questions[idx];
  const pct = useMemo(() => (questions.length ? Math.round((score / questions.length) * 100) : 0), [score, questions.length]);

  const answer = (j: number) => {
    if (choice !== null || !q) return;
    setChoice(j);
    const ok = q.options[j].correct;
    if (ok) setScore((s) => s + 1);
    setResults((r) => [...r, ok]);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      setFinished(true);
      recordQuiz(quizKey, score, questions.length);
    } else {
      setIdx(idx + 1);
      setChoice(null);
    }
  };

  const record = progress.quizzes[quizKey];

  if (!started) {
    return (
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-600 p-6 text-white sm:p-8">
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm opacity-90">{description}</p>
        </div>
        <div className="grid gap-4 p-6 sm:grid-cols-3 sm:p-8">
          <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-800"><p className="text-xs text-slate-500">Questions</p><p className="text-xl font-bold">{count}</p></div>
          <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-800"><p className="text-xs text-slate-500">Options per question</p><p className="text-xl font-bold">4</p></div>
          <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-800"><p className="text-xs text-slate-500">Best score</p><p className="text-xl font-bold">{record ? `${record.best}%` : "—"}</p></div>
        </div>
        <div className="flex flex-wrap items-center gap-3 px-6 pb-8 sm:px-8">
          <button className="btn-primary" onClick={start}><Shuffle size={16} /> Start quiz (randomised)</button>
          <p className="text-xs text-slate-500">Questions and options are shuffled every attempt.</p>
        </div>
      </div>
    );
  }

  if (finished) {
    const band =
      pct >= 80 ? { label: "Excellent", msg: "You have a strong grasp of this material. Move on to the next topic." }
      : pct >= 60 ? { label: "Good", msg: "Solid understanding. Revise the explanations of the questions you missed." }
      : { label: "Needs practice", msg: "Re-read the topic notes and the flashcards, then retry the quiz." };
    const wrongIdx = results.map((r, i) => (r ? -1 : i)).filter((i) => i >= 0);
    const topicStats = Object.entries(
      questions.reduce<Record<string, { t: number; c: number }>>((acc, qq, i) => {
        const k = qq.topic;
        acc[k] = acc[k] ?? { t: 0, c: 0 };
        acc[k].t += 1;
        if (results[i]) acc[k].c += 1;
        return acc;
      }, {}),
    );
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card p-6 sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg">
            <Trophy size={36} />
          </div>
          <p className="mt-4 text-sm text-slate-500">Final score</p>
          <p className="text-5xl font-black gradient-text">{score}/{questions.length}</p>
          <p className="mt-1 text-lg font-semibold">{pct}% · {band.label}</p>
          <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">{band.msg}</p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="mb-3 font-bold">Performance analysis</h3>
            <div className="space-y-3">
              {topicStats.map(([topic, s]) => (
                <div key={topic}>
                  <div className="mb-1 flex justify-between text-xs"><span>{topic.replace(/-/g, " ")}</span><span>{s.c}/{s.t}</span></div>
                  <ProgressBar value={(s.c / s.t) * 100} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-3 font-bold">Review mistakes</h3>
            {wrongIdx.length === 0 ? (
              <p className="text-sm text-emerald-700 dark:text-emerald-300">No mistakes. Perfect attempt! 🎉</p>
            ) : (
              <ul className="space-y-2 text-sm">
                {wrongIdx.map((i) => (
                  <li key={i} className="rounded-xl bg-rose-50 p-3 dark:bg-rose-500/10">
                    <p className="font-medium">{questions[i].q}</p>
                    <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-300">Answer: {questions[i].options.find((o) => o.correct)?.text}</p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{questions[i].explanation}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button className="btn-primary" onClick={start}><RotateCcw size={16} /> Retry quiz</button>
          <Link href="/assessment" className="btn-ghost">All assessments</Link>
          <Link href="/dashboard" className="btn-ghost">View dashboard</Link>
        </div>
      </motion.div>
    );
  }

  if (!q) return null;

  return (
    <div className="card p-5 sm:p-8">
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="chip">Question {idx + 1} of {questions.length}</span>
        <span className="text-sm font-semibold">Score: {score}</span>
      </div>
      <ProgressBar value={((idx + (choice !== null ? 1 : 0)) / questions.length) * 100} className="mb-6" />

      <AnimatePresence mode="wait">
        <motion.div key={q.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
          <h3 className="text-lg font-semibold leading-snug sm:text-xl">{q.q}</h3>
          <div className="mt-5 grid gap-3">
            {q.options.map((o, j) => {
              const shown = choice !== null;
              let cls = "border-slate-200 bg-white hover:border-violet-400 hover:bg-violet-50/50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800";
              if (shown && o.correct) cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15";
              else if (shown && choice === j) cls = "border-rose-500 bg-rose-50 dark:bg-rose-500/15";
              else if (shown) cls = "border-slate-200 bg-white opacity-60 dark:border-slate-700 dark:bg-slate-900";
              return (
                <button key={j} disabled={shown} onClick={() => answer(j)} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition disabled:cursor-default sm:text-base ${cls}`}>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-slate-100 text-xs font-bold dark:bg-slate-800">{String.fromCharCode(65 + j)}</span>
                  <span className="flex-1">{o.text}</span>
                  {shown && o.correct && <CheckCircle2 className="text-emerald-600" size={18} />}
                  {shown && choice === j && !o.correct && <XCircle className="text-rose-600" size={18} />}
                </button>
              );
            })}
          </div>

          {choice !== null && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`mt-5 rounded-xl p-4 text-sm ${q.options[choice].correct ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-100" : "bg-rose-50 text-rose-900 dark:bg-rose-500/10 dark:text-rose-100"}`}>
              <p className="font-bold">{q.options[choice].correct ? "Correct! 🎉" : "Incorrect."}</p>
              <p className="mt-1"><b>Explanation:</b> {q.explanation}</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {choice !== null && (
        <div className="mt-6 flex justify-end">
          <button className="btn-primary" onClick={next}>
            {idx + 1 >= questions.length ? "See final score" : "Next question"} <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
