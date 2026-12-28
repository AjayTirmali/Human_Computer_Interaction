"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search, Lightbulb } from "lucide-react";
import { IMPORTANT_QUESTIONS, type ImportantQ } from "@/data/study";
import { PageHeader } from "@/components/PageHeader";

const TYPES: ("All" | ImportantQ["type"])[] = ["All", "Definition", "Short Answer", "Long Answer", "Difference", "Diagram", "University"];

const TYPE_STYLE: Record<ImportantQ["type"], string> = {
  Definition: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
  "Short Answer": "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  "Long Answer": "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
  Difference: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  Diagram: "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-500/15 dark:text-fuchsia-300",
  University: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
};

export default function ExamPrepPage() {
  const [type, setType] = useState<(typeof TYPES)[number]>("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<number | null>(null);

  const list = useMemo(
    () =>
      IMPORTANT_QUESTIONS.filter(
        (q) => (type === "All" || q.type === type) && q.q.toLowerCase().includes(query.toLowerCase()),
      ),
    [type, query],
  );

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Examination preparation"
        title="Important questions & answers"
        subtitle="Definitions, short and long answers, differences, diagram questions and university-style problems, answered in simple language."
      />

      <div className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => { setType(t); setOpen(null); }}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition ${type === t ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input !pl-9" placeholder="Search questions…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search questions" />
        </div>
      </div>

      <p className="text-xs text-slate-500">Showing {list.length} of {IMPORTANT_QUESTIONS.length} questions</p>

      <div className="space-y-3">
        {list.map((item, i) => {
          const isOpen = open === i;
          return (
            <motion.div key={item.q} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden">
              <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full cursor-pointer items-center gap-3 p-4 text-left sm:p-5">
                <span className={`hidden shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold sm:inline-block ${TYPE_STYLE[item.type]}`}>{item.type}</span>
                <span className="flex-1 font-semibold">{item.q}</span>
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }}><ChevronDown size={18} /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div key="a" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="space-y-2 border-t border-slate-200 bg-slate-50/60 p-4 text-sm leading-relaxed dark:border-slate-800 dark:bg-slate-800/40 sm:p-5">
                      <span className={`mb-1 inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold sm:hidden ${TYPE_STYLE[item.type]}`}>{item.type}</span>
                      {item.a.map((line, k) => (
                        <p key={k} className={item.type === "Diagram" || item.a.length > 1 ? "pl-1" : ""}>{line}</p>
                      ))}
                      <p className="mt-3 flex items-start gap-2 text-xs text-slate-500"><Lightbulb size={14} className="mt-0.5 shrink-0 text-amber-500" /> Write answers in your own words and add a labelled sketch where asked.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
        {list.length === 0 && <p className="card p-6 text-center text-sm text-slate-500">No questions match your filter.</p>}
      </div>
    </div>
  );
}
