"use client";

import Link from "next/link";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { BookCheck, Hourglass, Trophy, Gauge, History, Compass, RotateCcw, ArrowRight } from "lucide-react";
import { TOPICS, TOTAL_TOPICS, getTopic } from "@/data/topics";
import { useProgress, topicPercent } from "@/lib/progress";
import { PageHeader } from "@/components/PageHeader";
import { ProgressBar, Stat } from "@/components/ui";

export default function DashboardPage() {
  const { progress, toggleComplete, reset, loaded } = useProgress();
  const completed = progress.completed.length;
  const pending = TOTAL_TOPICS - completed;
  const overall = Math.round((completed / TOTAL_TOPICS) * 100);

  const quizEntries = Object.entries(progress.quizzes);
  const avgQuiz = quizEntries.length
    ? Math.round(quizEntries.reduce((a, [, r]) => a + r.best, 0) / quizEntries.length)
    : 0;

  const chartData = [
    ...TOPICS.map((t) => ({ name: `T${t.num}`, full: t.title, score: progress.quizzes[t.slug]?.best ?? 0 })),
    { name: "Unit test", full: "Unit 1 Comprehensive Test", score: progress.quizzes["unit-test"]?.best ?? 0 },
  ];

  const pieData = [
    { name: "Completed", value: completed || 0.0001 },
    { name: "Pending", value: pending },
  ];
  const PIE_COLORS = ["#7c3aed", "#cbd5e1"];

  const recent = progress.lastTopic ? getTopic(progress.lastTopic) : undefined;
  const recommended =
    TOPICS.find((t) => t.slug !== progress.lastTopic && !progress.completed.includes(t.slug)) ??
    TOPICS.find((t) => !progress.completed.includes(t.slug));

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Learning dashboard"
        title="Your progress at a glance"
        subtitle="Track completed topics, quiz scores and what to study next. Progress is saved in this browser."
        action={
          <button
            className="btn-ghost"
            onClick={() => { if (confirm("Reset all progress on this device?")) reset(); }}
          >
            <RotateCcw size={16} /> Reset progress
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
        <Stat label="Total topics" value={TOTAL_TOPICS} icon={BookCheck} />
        <Stat label="Completed topics" value={loaded ? completed : 0} icon={Trophy} />
        <Stat label="Pending topics" value={loaded ? pending : TOTAL_TOPICS} icon={Hourglass} />
        <Stat label="Average quiz score" value={`${avgQuiz}%`} icon={Gauge} />
        <Stat label="Overall progress" value={`${loaded ? overall : 0}%`} icon={History} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="card p-5 sm:p-6">
          <h2 className="mb-1 font-bold">Quiz scores (best attempt)</h2>
          <p className="mb-4 text-xs text-slate-500">Take a quiz to see your bars fill up.</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(v) => [`${v}%`, "Best score"]}
                  labelFormatter={(_, p) => (p?.[0]?.payload?.full as string) ?? ""}
                  contentStyle={{ borderRadius: 12, border: "none" }}
                />
                <Bar dataKey="score" fill="url(#bar)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card flex flex-col p-5 sm:p-6">
          <h2 className="font-bold">Completion</h2>
          <div className="relative mx-auto h-48 w-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" innerRadius={58} outerRadius={80} startAngle={90} endAngle={-270} stroke="none">
                  {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 grid place-items-center text-center">
              <div><p className="text-3xl font-black gradient-text">{loaded ? overall : 0}%</p><p className="text-xs text-slate-500">complete</p></div>
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-4 text-xs">
            <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-violet-600" /> Completed</span>
            <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /> Pending</span>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="card p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-bold"><History size={18} className="text-blue-600" /> Recently studied</h2>
          {recent ? (
            <Link href={`/topics/${recent.slug}`} className="mt-4 flex items-center gap-4 rounded-xl bg-slate-50 p-4 transition hover:bg-blue-50 dark:bg-slate-800/60">
              <div className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br text-white ${recent.gradient}`}><recent.icon size={20} /></div>
              <div className="flex-1"><p className="font-semibold">{recent.title}</p><p className="text-xs text-slate-500">Topic {recent.num}</p></div>
              <ArrowRight size={16} />
            </Link>
          ) : <p className="mt-3 text-sm text-slate-500">You have not opened a topic yet.</p>}
        </div>
        <div className="card p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-bold"><Compass size={18} className="text-violet-600" /> Recommended next topic</h2>
          {recommended ? (
            <Link href={`/topics/${recommended.slug}`} className="mt-4 flex items-center gap-4 rounded-xl bg-gradient-to-r from-blue-600/10 to-violet-600/10 p-4 transition hover:from-blue-600/20">
              <div className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br text-white ${recommended.gradient}`}><recommended.icon size={20} /></div>
              <div className="flex-1"><p className="font-semibold">{recommended.title}</p><p className="text-xs text-slate-500">~{recommended.minutes} min</p></div>
              <ArrowRight size={16} />
            </Link>
          ) : <p className="mt-3 text-sm text-emerald-700 dark:text-emerald-300">All topics completed! Attempt the Unit 1 test.</p>}
        </div>
      </div>

      <div className="card p-5 sm:p-6">
        <h2 className="mb-4 font-bold">Topic-wise progress</h2>
        <div className="space-y-4">
          {TOPICS.map((t) => {
            const pct = loaded ? topicPercent(progress, t.slug) : 0;
            const q = progress.quizzes[t.slug];
            return (
              <div key={t.slug} className="grid gap-2 sm:grid-cols-[1fr_1.2fr_auto] sm:items-center">
                <Link href={`/topics/${t.slug}`} className="text-sm font-semibold hover:text-violet-600">{t.num}. {t.title}</Link>
                <ProgressBar value={pct} />
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-20 text-right text-slate-500">Quiz: {q ? `${q.best}%` : "—"}</span>
                  <button onClick={() => toggleComplete(t.slug)} className={`rounded-lg px-2.5 py-1 font-semibold ${progress.completed.includes(t.slug) ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}>
                    {progress.completed.includes(t.slug) ? "Completed ✓" : "Mark done"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
