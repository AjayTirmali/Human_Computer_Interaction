"use client";

import { useMemo, useState, type DragEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XCircle, RotateCcw, ChevronLeft, ChevronRight, Lightbulb, type LucideIcon } from "lucide-react";

/* ---------------- Knowledge check (MCQ / True-False) with instant feedback ---------------- */
export type CheckItem = { q: string; options: string[]; answer: number; explanation: string };

export function KnowledgeCheck({ title = "Knowledge check", items }: { title?: string; items: CheckItem[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const score = items.filter((it, i) => picked[i] === it.answer).length;
  const answered = Object.keys(picked).length;
  return (
    <div className="card p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-bold text-slate-900 dark:text-white">🧠 {title}</h3>
        <span className="chip">{answered}/{items.length} answered</span>
      </div>
      <div className="space-y-5">
        {items.map((it, i) => (
          <div key={i}>
            <p className="mb-2 text-sm font-medium">{i + 1}. {it.q}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {it.options.map((opt, j) => {
                const chosen = picked[i] === j;
                const isAns = j === it.answer;
                const shown = picked[i] !== undefined;
                let cls = "border-slate-200 bg-white hover:border-violet-400 dark:border-slate-700 dark:bg-slate-900";
                if (shown && isAns) cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15";
                else if (shown && chosen) cls = "border-rose-500 bg-rose-50 dark:bg-rose-500/15";
                return (
                  <button
                    key={j}
                    disabled={shown}
                    onClick={() => setPicked((p) => ({ ...p, [i]: j }))}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm transition disabled:cursor-default ${cls}`}
                  >
                    <span className="flex-1">{opt}</span>
                    {shown && isAns && <CheckCircle2 size={16} className="text-emerald-600" />}
                    {shown && chosen && !isAns && <XCircle size={16} className="text-rose-600" />}
                  </button>
                );
              })}
            </div>
            <AnimatePresence>
              {picked[i] !== undefined && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className={`mt-2 overflow-hidden text-xs sm:text-sm ${picked[i] === it.answer ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}`}
                >
                  {picked[i] === it.answer ? "✅ Correct. " : "❌ Not quite. "}
                  {it.explanation}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      {answered === items.length && (
        <p className="mt-5 rounded-xl bg-gradient-to-r from-blue-600/10 to-violet-600/10 p-3 text-sm font-semibold">
          Score: {score}/{items.length} {score === items.length ? "🎉 Excellent!" : "— review the explanations and try again."}
          <button className="btn-ghost ml-3 !py-1 !text-xs" onClick={() => setPicked({})}>
            <RotateCcw size={12} /> Reset
          </button>
        </p>
      )}
    </div>
  );
}

/* ---------------- Fill in the blanks ---------------- */
export type BlankItem = { before: string; after: string; answer: string; hint?: string };

export function FillBlanks({ items }: { items: BlankItem[] }) {
  const [vals, setVals] = useState<string[]>(items.map(() => ""));
  const [checked, setChecked] = useState(false);
  const norm = (s: string) => s.trim().toLowerCase();
  const correct = items.filter((it, i) => norm(vals[i]) === norm(it.answer)).length;
  return (
    <div className="card p-5 sm:p-6">
      <h3 className="mb-4 font-bold text-slate-900 dark:text-white">✏️ Fill in the blanks</h3>
      <div className="space-y-4">
        {items.map((it, i) => {
          const ok = norm(vals[i]) === norm(it.answer);
          return (
            <div key={i} className="flex flex-wrap items-center gap-2 text-sm">
              <span>{it.before}</span>
              <input
                value={vals[i]}
                onChange={(e) => setVals((v) => v.map((x, k) => (k === i ? e.target.value : x)))}
                placeholder={it.hint ?? "type here"}
                className={`input !w-auto min-w-[9rem] flex-1 sm:flex-none ${checked ? (ok ? "!border-emerald-500" : "!border-rose-500") : ""}`}
              />
              <span>{it.after}</span>
              {checked && !ok && <span className="text-xs text-rose-600 dark:text-rose-400">Answer: <b>{it.answer}</b></span>}
            </div>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button className="btn-primary" onClick={() => setChecked(true)}>Check answers</button>
        <button className="btn-ghost" onClick={() => { setVals(items.map(() => "")); setChecked(false); }}>Reset</button>
        {checked && <span className="text-sm font-semibold">{correct}/{items.length} correct</span>}
      </div>
    </div>
  );
}

/* ---------------- Match the following ---------------- */
export function MatchPairs({ pairs, title = "Match the following" }: { pairs: { left: string; right: string }[]; title?: string }) {
  const rights = useMemo(() => shuffle(pairs.map((p) => p.right)), [pairs]);
  const [sel, setSel] = useState<number | null>(null);
  const [matches, setMatches] = useState<Record<number, string>>({});
  const [wrong, setWrong] = useState<number | null>(null);

  const pickRight = (r: string) => {
    if (sel === null) return;
    const correct = pairs[sel].right === r;
    if (correct) {
      setMatches((m) => ({ ...m, [sel]: r }));
      setSel(null);
    } else {
      setWrong(sel);
      setTimeout(() => setWrong(null), 600);
    }
  };

  const done = Object.keys(matches).length === pairs.length;
  return (
    <div className="card p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-bold text-slate-900 dark:text-white">🔗 {title}</h3>
        <button className="btn-ghost !py-1.5 !text-xs" onClick={() => { setMatches({}); setSel(null); }}>
          <RotateCcw size={12} /> Reset
        </button>
      </div>
      <p className="mb-4 text-xs text-slate-500">Tap an item on the left, then its match on the right.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          {pairs.map((p, i) => {
            const matched = matches[i] !== undefined;
            return (
              <motion.button
                key={p.left}
                animate={wrong === i ? { x: [0, -6, 6, -4, 4, 0] } : {}}
                disabled={matched}
                onClick={() => setSel(i)}
                className={`w-full cursor-pointer rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                  matched ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15"
                  : sel === i ? "border-violet-500 bg-violet-50 ring-2 ring-violet-400/40 dark:bg-violet-500/15"
                  : "border-slate-200 bg-white hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900"
                }`}
              >
                {p.left}
              </motion.button>
            );
          })}
        </div>
        <div className="space-y-2">
          {rights.map((r) => {
            const used = Object.values(matches).includes(r);
            return (
              <button
                key={r}
                disabled={used || sel === null}
                onClick={() => pickRight(r)}
                className={`w-full cursor-pointer rounded-xl border px-3 py-2.5 text-left text-sm transition disabled:cursor-default ${
                  used ? "border-emerald-500 bg-emerald-50 opacity-70 dark:bg-emerald-500/15"
                  : "border-slate-200 bg-white hover:border-violet-400 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900"
                }`}
              >
                {r}
              </button>
            );
          })}
        </div>
      </div>
      {done && <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200">🎉 All pairs matched correctly!</p>}
    </div>
  );
}

/* ---------------- Drag and drop classifier (drag OR tap) ---------------- */
export function Classifier({
  items,
  zones,
  title = "Drag and drop activity",
  instruction = "Drag each item into the correct box (or tap an item, then tap a box).",
}: {
  items: { label: string; zone: string }[];
  zones: string[];
  title?: string;
  instruction?: string;
}) {
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [dragging, setDragging] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, boolean>>({});
  const pool = useMemo(() => shuffle(items.map((i) => i.label)), [items]);

  const drop = (zone: string, label?: string) => {
    const item = label ?? dragging ?? selected;
    if (!item) return;
    const correct = items.find((i) => i.label === item)?.zone === zone;
    setPlaced((p) => ({ ...p, [item]: zone }));
    setFeedback((f) => ({ ...f, [item]: correct }));
    setDragging(null);
    setSelected(null);
  };

  const unplaced = pool.filter((l) => !placed[l]);
  const score = Object.values(feedback).filter(Boolean).length;

  return (
    <div className="card p-5 sm:p-6">
      <div className="mb-1 flex items-center justify-between">
        <h3 className="font-bold text-slate-900 dark:text-white">🎯 {title}</h3>
        <button className="btn-ghost !py-1.5 !text-xs" onClick={() => { setPlaced({}); setFeedback({}); }}>
          <RotateCcw size={12} /> Reset
        </button>
      </div>
      <p className="mb-4 text-xs text-slate-500">{instruction}</p>

      <div className="mb-4 flex min-h-[3rem] flex-wrap gap-2 rounded-xl border border-dashed border-slate-300 p-3 dark:border-slate-700">
        {unplaced.length === 0 && <span className="text-xs text-slate-400">All items placed ✔</span>}
        {unplaced.map((label) => (
          <div
            key={label}
            draggable
            onDragStart={(e: DragEvent) => { setDragging(label); e.dataTransfer.setData("text/plain", label); }}
            onClick={() => setSelected(selected === label ? null : label)}
            className={`cursor-grab select-none rounded-lg px-3 py-1.5 text-sm font-medium shadow-sm transition active:cursor-grabbing ${
              selected === label ? "bg-violet-600 text-white ring-2 ring-violet-300" : "bg-gradient-to-r from-blue-100 to-violet-100 text-slate-800 dark:from-blue-500/20 dark:to-violet-500/20 dark:text-slate-100"
            }`}
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {zones.map((zone) => {
          const inZone = Object.keys(placed).filter((k) => placed[k] === zone);
          return (
            <div
              key={zone}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); drop(zone, e.dataTransfer.getData("text/plain") || undefined); }}
              onClick={() => drop(zone)}
              className={`min-h-[7rem] cursor-pointer rounded-2xl border-2 border-dashed p-3 transition ${
                selected || dragging ? "border-violet-400 bg-violet-50/60 dark:bg-violet-500/10" : "border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/60"
              }`}
            >
              <p className="mb-2 text-sm font-bold text-blue-700 dark:text-blue-300">{zone}</p>
              <div className="flex flex-wrap gap-2">
                {inZone.map((label) => (
                  <span key={label} className={`rounded-lg px-2.5 py-1 text-xs font-semibold text-white ${feedback[label] ? "bg-emerald-500" : "bg-rose-500"}`}>
                    {label} {feedback[label] ? "✓" : "✗"}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {unplaced.length === 0 && (
        <p className="mt-4 text-sm font-semibold">Score: {score}/{items.length} correct.
          {score < items.length && <span className="font-normal"> Use Reset to try again.</span>}
        </p>
      )}
    </div>
  );
}

/* ---------------- Flashcards ---------------- */
export function Flashcards({ cards }: { cards: { term: string; def: string }[] }) {
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const card = cards[i];
  const go = (d: number) => {
    setFlip(false);
    setI((x) => (x + d + cards.length) % cards.length);
  };
  return (
    <div className="card p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-bold text-slate-900 dark:text-white">🃏 Flashcards</h3>
        <span className="chip">{i + 1} / {cards.length}</span>
      </div>
      <button
        onClick={() => setFlip((f) => !f)}
        aria-label="Flip flashcard"
        className="relative h-44 w-full cursor-pointer [perspective:1000px] sm:h-48"
      >
        <motion.div
          animate={{ rotateX: flip ? 180 : 0 }}
          transition={{ duration: 0.5 }}
          className="relative h-full w-full [transform-style:preserve-3d]"
        >
          <div className="absolute inset-0 grid place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-6 text-center text-white shadow-lg [backface-visibility:hidden]">
            <p className="text-xl font-bold sm:text-2xl">{card.term}</p>
            <p className="mt-2 text-xs opacity-80">Tap to flip</p>
          </div>
          <div className="absolute inset-0 grid place-items-center rounded-2xl border border-violet-300 bg-white p-6 text-center text-sm leading-relaxed text-slate-800 shadow-lg [backface-visibility:hidden] [transform:rotateX(180deg)] dark:border-violet-500/40 dark:bg-slate-800 dark:text-slate-100 sm:text-base">
            {card.def}
          </div>
        </motion.div>
      </button>
      <div className="mt-4 flex items-center justify-between">
        <button className="btn-ghost" onClick={() => go(-1)} aria-label="Previous card"><ChevronLeft size={16} /></button>
        <button className="btn-ghost !text-xs" onClick={() => setFlip((f) => !f)}>Flip</button>
        <button className="btn-ghost" onClick={() => go(1)} aria-label="Next card"><ChevronRight size={16} /></button>
      </div>
    </div>
  );
}

/* ---------------- Click-to-explore ---------------- */
export type ExploreItem = { title: string; icon: LucideIcon; short: string; detail: string };

export function ClickExplore({ items, accent = "from-blue-500 to-violet-500" }: { items: ExploreItem[]; accent?: string }) {
  const [active, setActive] = useState(0);
  const cur = items[active];
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
        {items.map((it, i) => {
          const Icon = it.icon;
          const on = i === active;
          return (
            <button
              key={it.title}
              onClick={() => setActive(i)}
              className={`cursor-pointer rounded-2xl border p-3 text-left transition hover:-translate-y-0.5 ${
                on ? "border-violet-500 bg-white shadow-lg ring-2 ring-violet-400/30 dark:bg-slate-800" : "border-slate-200 bg-white/80 dark:border-slate-800 dark:bg-slate-900/70"
              }`}
            >
              <div className={`mb-2 grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br text-white ${accent}`}>
                <Icon size={18} />
              </div>
              <p className="text-sm font-semibold">{it.title}</p>
              <p className="mt-0.5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">{it.short}</p>
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={cur.title}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="card flex flex-col justify-center p-6"
        >
          <div className="mb-3 flex items-center gap-3">
            <cur.icon className="text-violet-600 dark:text-violet-400" size={28} />
            <h4 className="text-lg font-bold">{cur.title}</h4>
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{cur.detail}</p>
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
            <Lightbulb size={14} className="mt-0.5 shrink-0" />
            <span>Click another card to keep exploring.</span>
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
