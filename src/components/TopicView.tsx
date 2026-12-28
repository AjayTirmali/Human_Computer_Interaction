"use client";

import { useEffect, type ComponentType } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, ChevronLeft, ChevronRight, ClipboardCheck, Circle } from "lucide-react";
import { getTopic, neighbours, TOPICS } from "@/data/topics";
import { FLASHCARDS } from "@/data/study";
import { useProgress } from "@/lib/progress";
import { ProgressBar, Section } from "@/components/ui";
import { Flashcards } from "@/components/activities";
import CourseOverview from "@/content/CourseOverview";
import HistoricalEvolution from "@/content/HistoricalEvolution";
import TheHuman from "@/content/TheHuman";
import TheComputer from "@/content/TheComputer";
import TheInteraction from "@/content/TheInteraction";
import { topicPercent } from "@/lib/progress";

const CONTENT: Record<string, ComponentType> = {
  "course-overview": CourseOverview,
  "historical-evolution": HistoricalEvolution,
  "the-human": TheHuman,
  "the-computer": TheComputer,
  "the-interaction": TheInteraction,
};

export default function TopicView({ slug }: { slug: string }) {
  const topic = getTopic(slug);
  const { progress, markVisited, toggleComplete, loaded } = useProgress();
  const { prev, next } = neighbours(slug);

  useEffect(() => {
    markVisited(slug);
  }, [slug, markVisited]);

  if (!topic) return null;
  const Body = CONTENT[slug];
  const completed = progress.completed.includes(slug);
  const pct = topicPercent(progress, slug);
  const cards = FLASHCARDS.filter((c) => c.topic === slug);
  const Icon = topic.icon;

  return (
    <div className="space-y-2">
      {/* Hero */}
      <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${topic.gradient} p-6 text-white shadow-xl sm:p-10`}>
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-sm" />
        <div className="absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-white/10" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold opacity-90">Topic {topic.num} of {TOPICS.length} · Unit 1</p>
            <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">{topic.title}</h1>
            <p className="mt-2 text-sm opacity-90 sm:text-base">{topic.tagline}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1"><Clock size={13} /> ~{topic.minutes} min</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1">
                {completed ? <CheckCircle2 size={13} /> : <Circle size={13} />} {completed ? "Completed" : "In progress"}
              </span>
            </div>
          </div>
          <Icon size={96} className="hidden opacity-30 md:block" />
        </div>
      </div>

      {/* Progress + completion */}
      <div className="card sticky top-[4.5rem] z-10 mt-4 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <div className="mb-1 flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Topic progress</span><span>{loaded ? pct : 0}%</span>
          </div>
          <ProgressBar value={loaded ? pct : 0} />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => toggleComplete(slug)}
            className={completed ? "btn-ghost" : "btn-primary"}
          >
            <CheckCircle2 size={16} /> {completed ? "Completed ✓ (undo)" : "Mark topic complete"}
          </button>
          <Link href={`/assessment/${slug}`} className="btn-ghost"><ClipboardCheck size={16} /> Take quiz</Link>
        </div>
      </div>

      {/* Lesson content */}
      <Body />

      {/* Flashcards */}
      {cards.length > 0 && (
        <Section number="Revision" title="Flashcards for key terms" icon={ClipboardCheck}>
          <Flashcards cards={cards} />
        </Section>
      )}

      {/* Navigation */}
      <div className="mt-12 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={`/topics/${prev.slug}`} className="card flex items-center gap-3 p-4 transition hover:-translate-y-0.5">
            <ChevronLeft className="text-violet-600" />
            <div><p className="text-xs text-slate-500">Previous topic</p><p className="font-semibold">{prev.title}</p></div>
          </Link>
        ) : <div />}
        {next ? (
          <Link href={`/topics/${next.slug}`} className="card flex items-center justify-end gap-3 p-4 text-right transition hover:-translate-y-0.5 sm:col-start-2">
            <div><p className="text-xs text-slate-500">Next topic</p><p className="font-semibold">{next.title}</p></div>
            <ChevronRight className="text-violet-600" />
          </Link>
        ) : (
          <Link href="/assessment/unit-test" className="btn-primary sm:col-start-2 sm:justify-self-end">Take the Unit 1 test <ChevronRight size={16} /></Link>
        )}
      </div>
    </div>
  );
}
