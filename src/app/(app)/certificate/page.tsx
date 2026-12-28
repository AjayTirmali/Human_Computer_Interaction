"use client";

import { useEffect, useState } from "react";
import { Award, CheckCircle2, Lock, Printer, Download } from "lucide-react";
import { COURSE, TOPICS, TOTAL_TOPICS } from "@/data/topics";
import { useProgress } from "@/lib/progress";
import { PageHeader } from "@/components/PageHeader";
import { ProgressBar, Callout } from "@/components/ui";

const PASS = 60;

export default function CertificatePage() {
  const { progress, loaded } = useProgress();
  const [name, setName] = useState("");

  useEffect(() => {
    try {
      setName(localStorage.getItem("hci-student-name") ?? "");
    } catch {
      /* ignore */
    }
  }, []);

  const saveName = (v: string) => {
    setName(v);
    try {
      localStorage.setItem("hci-student-name", v);
    } catch {
      /* ignore */
    }
  };

  const completed = progress.completed.length;
  const testBest = progress.quizzes["unit-test"]?.best ?? 0;
  const allTopics = completed >= TOTAL_TOPICS;
  const unlocked = loaded && allTopics && testBest >= PASS;
  const quizAvg = Object.keys(progress.quizzes).length
    ? Math.round(Object.values(progress.quizzes).reduce((a, r) => a + r.best, 0) / Object.keys(progress.quizzes).length)
    : 0;

  const requirements = [
    { label: "Complete all 5 topics", done: allTopics, detail: `${completed}/${TOTAL_TOPICS} completed` },
    { label: `Score ${PASS}% or more in the Unit 1 Test`, done: testBest >= PASS, detail: testBest ? `Best: ${testBest}%` : "Not attempted" },
  ];

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Unit completion" title="Unit 1 summary & certificate" subtitle="Finish all topics and pass the Unit 1 test to unlock your completion certificate." />

      <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
        <div className="card space-y-5 p-6">
          <h2 className="font-bold">Unit summary</h2>
          <div>
            <div className="mb-1 flex justify-between text-xs"><span>Topics completed</span><span>{completed}/{TOTAL_TOPICS}</span></div>
            <ProgressBar value={(completed / TOTAL_TOPICS) * 100} />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-xs"><span>Average quiz score (best attempts)</span><span>{quizAvg}%</span></div>
            <ProgressBar value={quizAvg} />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-xs"><span>Unit 1 test (best)</span><span>{testBest}%</span></div>
            <ProgressBar value={testBest} />
          </div>
          <ul className="space-y-2 pt-2">
            {requirements.map((r) => (
              <li key={r.label} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
                {r.done ? <CheckCircle2 className="mt-0.5 text-emerald-500" size={18} /> : <Lock className="mt-0.5 text-slate-400" size={18} />}
                <div><p className="font-semibold">{r.label}</p><p className="text-xs text-slate-500">{r.detail}</p></div>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-1 gap-2 pt-2 text-xs sm:grid-cols-2">
            {TOPICS.map((t) => (
              <div key={t.slug} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                {progress.completed.includes(t.slug) ? <CheckCircle2 size={14} className="text-emerald-500" /> : <span className="h-3.5 w-3.5 rounded-full border border-slate-400" />}
                {t.num}. {t.title}
              </div>
            ))}
          </div>
        </div>

        <div>
          {unlocked ? (
            <div className="space-y-4">
              <label className="block text-sm font-semibold">Student name (appears on the certificate)
                <input className="input mt-2" value={name} onChange={(e) => saveName(e.target.value)} placeholder="Your full name" />
              </label>
              <div className="flex flex-wrap gap-3 no-print">
                <button className="btn-primary" onClick={() => window.print()}><Printer size={16} /> Print / Save as PDF</button>
                <button className="btn-ghost" onClick={() => window.print()}><Download size={16} /> Download</button>
              </div>
              <div id="certificate" className="relative overflow-hidden rounded-3xl border-[6px] border-double border-violet-400 bg-white p-8 text-center text-slate-800 shadow-2xl sm:p-10">
                <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-blue-200/60" />
                <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-fuchsia-200/60" />
                <div className="relative">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white"><Award size={32} /></div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-violet-600">Certificate of Completion</p>
                  <p className="mt-4 text-sm">This certifies that</p>
                  <p className="mt-2 text-2xl font-black gradient-text">{name || "Student Name"}</p>
                  <p className="mt-3 text-sm">has successfully completed <b>{COURSE.unit}: {COURSE.unitTitle}</b></p>
                  <p className="mt-1 text-xs text-slate-600">{COURSE.subject} · {COURSE.branch} · {COURSE.year}, {COURSE.semester}</p>
                  <p className="mt-1 text-xs text-slate-600">{COURSE.university}</p>
                  <div className="mt-6 flex items-end justify-around text-xs">
                    <div><p className="font-semibold">{testBest}%</p><p className="text-slate-500">Unit test score</p></div>
                    <div><p className="font-semibold">{new Date().toLocaleDateString()}</p><p className="text-slate-500">Date</p></div>
                  </div>
                  <p className="mt-6 text-[11px] italic text-slate-500">HCI Learning Hub – Learn. Interact. Experience.</p>
                </div>
              </div>
            </div>
          ) : (
            <Callout title="Certificate locked" tone="amber">
              <p>Complete the requirements on the left to unlock your certificate. Your progress is saved automatically in this browser.</p>
              <p className="mt-3 text-xs">Tip: start with the <a className="font-semibold underline" href="/assessment">Assessments</a> page to practise topic quizzes.</p>
            </Callout>
          )}
        </div>
      </div>
    </div>
  );
}
