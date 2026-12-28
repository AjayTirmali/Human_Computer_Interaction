"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy, ArrowRight, RotateCcw, Target } from "lucide-react";
import { TOPICS } from "@/data/topics";
import { QUESTION_BANK } from "@/data/quizzes";
import { useProgress } from "@/lib/progress";
import { PageHeader } from "@/components/PageHeader";

export default function AssessmentIndex() {
  const { progress } = useProgress();
  const bestOf = (k: string) => progress.quizzes[k];

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Assessment module" title="Quizzes & Unit Test" subtitle="Practise each topic with randomised MCQs, then attempt the 25-question Unit 1 test." />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {TOPICS.map((t, i) => {
          const r = bestOf(t.slug);
          const count = QUESTION_BANK.filter((q) => q.topic === t.slug).length;
          const Icon = t.icon;
          return (
            <motion.div key={t.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="card flex flex-col p-6">
              <div className="flex items-start justify-between">
                <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white ${t.gradient}`}><Icon size={22} /></div>
                <span className="chip">{count} MCQs</span>
              </div>
              <h3 className="mt-4 font-bold">Topic {t.num}: {t.title}</h3>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-lg bg-slate-100 p-2 dark:bg-slate-800"><p className="font-bold">{r?.best ?? "—"}{r ? "%" : ""}</p><p className="text-slate-500">Best</p></div>
                <div className="rounded-lg bg-slate-100 p-2 dark:bg-slate-800"><p className="font-bold">{r?.last ?? "—"}{r ? "%" : ""}</p><p className="text-slate-500">Last</p></div>
                <div className="rounded-lg bg-slate-100 p-2 dark:bg-slate-800"><p className="font-bold">{r?.attempts ?? 0}</p><p className="text-slate-500">Attempts</p></div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href={`/assessment/${t.slug}`} className="btn-primary !py-2 !text-xs">{r ? <><RotateCcw size={14} /> Retry</> : <><Target size={14} /> Start quiz</>}</Link>
                <Link href={`/topics/${t.slug}`} className="btn-ghost !py-2 !text-xs">Review notes</Link>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="card relative overflow-hidden p-6 sm:p-8">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gradient-to-br from-amber-300/40 to-fuchsia-400/30 blur-2xl" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg"><Trophy size={26} /></div>
            <div>
              <h3 className="text-xl font-bold">Unit 1 Comprehensive Test</h3>
              <p className="mt-1 max-w-xl text-sm text-slate-600 dark:text-slate-300">25 randomly selected MCQs from all five topics. Scores below 60% suggest revising the topic notes first.</p>
              <p className="mt-2 text-xs text-slate-500">Best score: <b>{progress.quizzes["unit-test"]?.best ?? "—"}{progress.quizzes["unit-test"] ? "%" : ""}</b> · Attempts: {progress.quizzes["unit-test"]?.attempts ?? 0}</p>
            </div>
          </div>
          <Link href="/assessment/unit-test" className="btn-primary">Start Unit Test <ArrowRight size={16} /></Link>
        </div>
      </div>
    </div>
  );
}
