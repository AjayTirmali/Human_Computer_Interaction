"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PlayCircle, RotateCw, Clock, BookOpen, Target, Users, Building2, CalendarDays, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { COURSE, TOPICS, TOTAL_MINUTES, TOTAL_TOPICS, UNIT_OBJECTIVES } from "@/data/topics";
import { useProgress, topicPercent } from "@/lib/progress";
import { ProgressBar, Stat } from "@/components/ui";

export default function HomePage() {
  const { progress, loaded } = useProgress();
  const completedCount = progress.completed.length;
  const overall = Math.round((completedCount / TOTAL_TOPICS) * 100);
  const firstPending = TOPICS.find((t) => !progress.completed.includes(t.slug));
  const continueTopic = progress.lastTopic ? TOPICS.find((t) => t.slug === progress.lastTopic) : undefined;
  const startSlug = firstPending?.slug ?? TOPICS[0].slug;

  return (
    <div className="space-y-10">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-violet-600 to-fuchsia-600 p-6 text-white shadow-2xl sm:p-10"
      >
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-white/10" />
        <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold"><Sparkles size={13} /> Learn. Interact. Experience.</span>
            <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-5xl">Welcome to Human Computer Interaction</h1>
            <p className="mt-3 max-w-xl text-base opacity-90 sm:text-lg">Understand how humans interact with computers and digital systems.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/topics/${startSlug}`} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-violet-700 shadow-lg transition hover:-translate-y-0.5">
                <PlayCircle size={18} /> Start Learning
              </Link>
              {loaded && continueTopic && (
                <Link href={`/topics/${continueTopic.slug}`} className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold backdrop-blur transition hover:-translate-y-0.5">
                  <RotateCw size={18} /> Continue Learning
                </Link>
              )}
            </div>
          </div>
          <div className="hidden justify-self-end md:block">
            <div className="grid grid-cols-3 gap-3">
              {TOPICS.map((t, i) => {
                const Icon = t.icon;
                return (
                  <motion.div key={t.slug} animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3, delay: i * 0.3 }} className="grid h-20 w-20 place-items-center rounded-2xl bg-white/15 backdrop-blur">
                    <Icon size={28} />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Course info */}
      <section>
        <h2 className="mb-4 text-xl font-bold">Course information</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <InfoCard icon={Building2} label="University" value={COURSE.university} />
          <InfoCard icon={BookOpen} label="Programme & Branch" value={`${COURSE.programme} · ${COURSE.branch}`} />
          <InfoCard icon={Users} label="Class & Semester" value={`${COURSE.year} · ${COURSE.semester}`} />
          <InfoCard icon={CalendarDays} label="Subject · Type" value={`${COURSE.subject} · ${COURSE.type}`} />
        </div>
      </section>

      {/* Unit + stats */}
      <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="card p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">{COURSE.unit} · {COURSE.duration}</p>
          <h2 className="mt-1 text-2xl font-bold">{COURSE.unitTitle}</h2>
          <h3 className="mt-6 flex items-center gap-2 font-semibold"><Target size={18} className="text-violet-600" /> Learning objectives</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {UNIT_OBJECTIVES.map((o) => (
              <li key={o} className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-500" />{o}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <Stat label="Total topics" value={TOTAL_TOPICS} icon={BookOpen} />
          <Stat label="Estimated learning time" value={`${Math.round(TOTAL_MINUTES / 60)} hrs (${TOTAL_MINUTES} min)`} icon={Clock} />
        </div>
      </section>

      {/* Progress + topics */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Your learning progress</h2>
            <p className="text-sm text-slate-500">{loaded ? `${completedCount} of ${TOTAL_TOPICS} topics completed` : "Loading your progress…"}</p>
          </div>
          <span className="gradient-text text-2xl font-black">{loaded ? overall : 0}%</span>
        </div>
        <div className="card mb-6 p-5"><ProgressBar value={loaded ? overall : 0} /></div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {TOPICS.map((t, i) => {
            const pct = loaded ? topicPercent(progress, t.slug) : 0;
            const Icon = t.icon;
            return (
              <motion.div key={t.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                <Link href={`/topics/${t.slug}`} className="card group flex h-full flex-col p-5 transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex items-start justify-between">
                    <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-md ${t.gradient}`}><Icon size={22} /></div>
                    <span className="text-xs font-semibold text-slate-500">{t.minutes} min</span>
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">Topic {t.num}</p>
                  <h3 className="mt-1 font-bold">{t.title}</h3>
                  <p className="mt-1 flex-1 text-sm text-slate-600 dark:text-slate-400">{t.tagline}</p>
                  <div className="mt-4">
                    <div className="mb-1 flex justify-between text-xs"><span className="text-slate-500">{pct === 100 ? "Completed" : pct === 50 ? "Started" : "Not started"}</span><span className="font-semibold">{pct}%</span></div>
                    <ProgressBar value={pct} />
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-violet-600 transition group-hover:gap-2 dark:text-violet-400">Open module <ArrowRight size={14} /></span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function InfoCard({ icon: Icon, label, value }: { icon: typeof Building2; label: string; value: string }) {
  return (
    <div className="card p-5">
      <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"><Icon size={18} /></div>
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}
