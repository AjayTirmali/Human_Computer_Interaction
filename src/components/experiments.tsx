"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Zap, Palette, Hash, RotateCcw } from "lucide-react";

/* ---------- 1. Reaction time ---------- */
export function ReactionTest() {
  const [phase, setPhase] = useState<"idle" | "wait" | "go" | "early" | "result">("idle");
  const [ms, setMs] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(null);
  const start = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const click = () => {
    if (phase === "idle" || phase === "result" || phase === "early") {
      setPhase("wait");
      timer.current = setTimeout(() => {
        start.current = performance.now();
        setPhase("go");
      }, 1500 + Math.random() * 2500);
    } else if (phase === "wait") {
      if (timer.current) clearTimeout(timer.current);
      setPhase("early");
    } else if (phase === "go") {
      const t = Math.round(performance.now() - start.current);
      setMs(t);
      setBest((b) => (b === null ? t : Math.min(b, t)));
      setPhase("result");
    }
  };

  const colour = { idle: "bg-blue-500", wait: "bg-rose-500", go: "bg-emerald-500", early: "bg-amber-500", result: "bg-blue-500" }[phase];
  const text = {
    idle: "Click to start. Wait for GREEN, then click as fast as you can.",
    wait: "Wait for green…",
    go: "CLICK NOW!",
    early: "Too early! Click to try again.",
    result: `Your reaction time: ${ms} ms. Click to retry.`,
  }[phase];

  return (
    <div className="card p-5 sm:p-6">
      <h3 className="mb-1 flex items-center gap-2 font-bold"><Zap size={18} className="text-amber-500" /> Experiment 1 · Reaction Time</h3>
      <p className="mb-4 text-xs text-slate-500">Typical visual reaction time is about 200–300 ms. Notice how feedback speed matters.</p>
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={click}
        className={`grid min-h-[10rem] w-full cursor-pointer place-items-center rounded-2xl ${colour} p-6 text-center text-base font-semibold text-white transition-colors sm:text-lg`}
      >
        {text}
      </motion.button>
      <p className="mt-3 text-xs text-slate-500">Best so far: <b className="text-slate-800 dark:text-slate-200">{best ? `${best} ms` : "—"}</b></p>
    </div>
  );
}

/* ---------- 2. Attention (Stroop) ---------- */
const COLOURS = [
  { name: "RED", css: "#ef4444" },
  { name: "BLUE", css: "#3b82f6" },
  { name: "GREEN", css: "#22c55e" },
  { name: "YELLOW", css: "#eab308" },
];

export function StroopTest() {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [item, setItem] = useState(() => makeItem());
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const TOTAL = 8;

  function makeItem() {
    const word = COLOURS[Math.floor(Math.random() * COLOURS.length)];
    let ink = COLOURS[Math.floor(Math.random() * COLOURS.length)];
    return { word, ink };
  }

  const answer = (name: string) => {
    if (done) return;
    const ok = name === item.ink.name;
    if (ok) setScore((s) => s + 1);
    setFeedback(ok ? "✅ Correct" : "❌ Wrong");
    const next = round + 1;
    if (next >= TOTAL) {
      setDone(true);
    } else {
      setRound(next);
      setItem(makeItem());
    }
    setTimeout(() => setFeedback(null), 500);
  };

  const reset = () => { setRound(0); setScore(0); setDone(false); setItem(makeItem()); };

  return (
    <div className="card p-5 sm:p-6">
      <h3 className="mb-1 flex items-center gap-2 font-bold"><Palette size={18} className="text-fuchsia-500" /> Experiment 2 · Attention (Stroop)</h3>
      <p className="mb-4 text-xs text-slate-500">Tap the <b>INK colour</b> of the word, not the word itself. Conflicting cues slow us down: attention is limited.</p>
      {!done ? (
        <>
          <div className="grid min-h-[8rem] place-items-center rounded-2xl bg-slate-100 dark:bg-slate-800">
            <motion.span key={round} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-4xl font-black sm:text-5xl" style={{ color: item.ink.css }}>
              {item.word.name}
            </motion.span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {COLOURS.map((c) => (
              <button key={c.name} onClick={() => answer(c.name)} className="btn-ghost !justify-center text-xs">
                <span className="mr-1 inline-block h-3 w-3 rounded-full" style={{ background: c.css }} /> {c.name}
              </button>
            ))}
          </div>
          <p className="mt-3 h-5 text-sm font-semibold">{feedback}</p>
          <p className="text-xs text-slate-500">Round {round + 1} of {TOTAL} · Score {score}</p>
        </>
      ) : (
        <div className="text-center">
          <p className="text-3xl font-bold gradient-text">{score}/{TOTAL}</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {score >= 6 ? "Great focus! You filtered distractions well." : "Many people slip on conflicting words. This is selective attention in action."}
          </p>
          <button onClick={reset} className="btn-primary mt-4 !py-2"><RotateCcw size={14} /> Try again</button>
        </div>
      )}
    </div>
  );
}

/* ---------- 3. Short-term memory (digit span) ---------- */
export function DigitSpanTest() {
  const [len, setLen] = useState(3);
  const [phase, setPhase] = useState<"ready" | "show" | "input" | "result">("ready");
  const [seq, setSeq] = useState<number[]>([]);
  const [shown, setShown] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const [ok, setOk] = useState<boolean | null>(null);
  const [maxSpan, setMaxSpan] = useState(0);

  const run = () => {
    const s = Array.from({ length: len }, () => Math.floor(Math.random() * 10));
    setSeq(s);
    setInput("");
    setOk(null);
    setPhase("show");
    let i = 0;
    const tick = () => {
      if (i < s.length) {
        setShown(s[i]);
        setTimeout(() => { setShown(null); setTimeout(() => { i++; tick(); }, 250); }, 700);
      } else {
        setShown(null);
        setPhase("input");
      }
    };
    setTimeout(tick, 400);
  };

  const check = () => {
    const correct = input.replace(/\s/g, "") === seq.join("");
    setOk(correct);
    if (correct) setMaxSpan((m) => Math.max(m, len));
    setPhase("result");
  };

  return (
    <div className="card p-5 sm:p-6">
      <h3 className="mb-1 flex items-center gap-2 font-bold"><Hash size={18} className="text-blue-500" /> Experiment 3 · Short-Term Memory</h3>
      <p className="mb-4 text-xs text-slate-500">Watch the digits appear one by one, then type them back. Most people manage about 7 ± 2.</p>
      <div className="grid min-h-[7rem] place-items-center rounded-2xl bg-gradient-to-br from-blue-500/10 to-violet-500/10 p-4">
        {phase === "show" && <motion.span key={shown ?? "x"} initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="text-5xl font-black text-blue-700 dark:text-blue-300">{shown ?? "·"}</motion.span>}
        {phase === "ready" && <p className="text-sm text-slate-600 dark:text-slate-300">Sequence length: <b>{len}</b> digits</p>}
        {phase === "input" && <p className="text-sm">Type the {len} digits you saw:</p>}
        {phase === "result" && (
          <p className="text-center text-sm">
            {ok ? "✅ Perfect recall!" : <>❌ Not quite. The sequence was <b className="font-mono">{seq.join(" ")}</b></>}
          </p>
        )}
      </div>
      {phase === "input" && (
        <div className="mt-3 flex gap-2">
          <input className="input" value={input} onChange={(e) => setInput(e.target.value)} placeholder={`e.g. ${seq.map(() => "5").join("")}`} inputMode="numeric" />
          <button className="btn-primary" onClick={check}>Check</button>
        </div>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {(phase === "ready" || phase === "result") && (
          <>
            <button className="btn-primary !py-2" onClick={run}>{phase === "ready" ? "Start" : "Next round"}</button>
            <button className="btn-ghost !py-2" onClick={() => setLen((l) => (ok === false ? Math.max(3, l - 1) : Math.min(10, ok ? l + 1 : l)))} disabled={phase === "ready"}>
              {ok === false ? "Shorter" : "Longer"}
            </button>
          </>
        )}
        <span className="ml-auto text-xs text-slate-500">Best span: <b>{maxSpan || "—"}</b></span>
      </div>
    </div>
  );
}
