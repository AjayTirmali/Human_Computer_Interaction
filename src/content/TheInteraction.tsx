"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal, ListTree, FormInput, Hand, MousePointerClick, Smartphone, Mic, Move, MessageSquare,
  Eye, Sparkles, Trash2, FileText, Loader2, CheckCircle2, Gauge, Layers, Star, Lightbulb, ThumbsUp,
} from "lucide-react";
import { Section, Callout } from "@/components/ui";
import { ClickExplore, Classifier, KnowledgeCheck, MatchPairs, FillBlanks } from "@/components/activities";

/* ---------- Interaction loop ---------- */
function InteractionLoop() {
  const steps = [
    { t: "User intention", d: "I want to send a file." },
    { t: "Action", d: "Drag the file onto 'Send'." },
    { t: "System response", d: "The app uploads the file." },
    { t: "Feedback", d: "A progress bar and 'Sent ✓' appear." },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="card p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((s, k) => (
          <div key={s.t} className="flex items-center gap-2">
            <button onClick={() => setI(k)} className={`cursor-pointer rounded-xl px-3 py-2 text-sm font-semibold transition ${i === k ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>
              {k + 1}. {s.t}
            </button>
            {k < steps.length - 1 && <motion.span animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.4 }} className="text-violet-500">→</motion.span>}
          </div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 text-sm">
          <b>{steps[i].t}:</b> {steps[i].d}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

/* ---------- Live CLI demo ---------- */
function CliDemo() {
  const [hist, setHist] = useState<string[]>(["Welcome to HCI-Shell. Type 'help'."]);
  const [val, setVal] = useState("");
  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    const out: Record<string, string> = {
      help: "Commands: help, date, hello, clear",
      date: new Date().toDateString(),
      hello: "Hello! Interaction is a dialogue.",
    };
    if (cmd === "clear") setHist([]);
    else setHist((h) => [...h, `> ${cmd}`, out[cmd] ?? `'${cmd}' is not recognised. Type 'help'.`]);
    setVal("");
  };
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 text-xs text-slate-300"><Terminal size={14} /> Command-line demo</div>
      <div className="min-h-[9rem] space-y-1 bg-slate-950 p-4 font-mono text-xs text-emerald-300">
        {hist.map((h, i) => <p key={i}>{h}</p>)}
        <form onSubmit={(e) => { e.preventDefault(); run(val); }} className="flex gap-2">
          <span>&gt;</span>
          <input autoFocus value={val} onChange={(e) => setVal(e.target.value)} className="flex-1 bg-transparent outline-none" placeholder="type a command" aria-label="command input" />
        </form>
      </div>
      <p className="px-4 py-2 text-xs text-slate-500">Exact syntax is required: this is why CLIs are powerful but hard to learn.</p>
    </div>
  );
}

/* ---------- Form validation demo ---------- */
function FormDemo() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [ok, setOk] = useState(false);
  const submit = () => {
    const e: { name?: string; email?: string } = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Enter a valid email, e.g. student@dbatu.ac.in";
    setErrors(e);
    setOk(Object.keys(e).length === 0);
  };
  return (
    <div className="card p-5">
      <p className="mb-3 text-sm font-semibold">Registration form (try submitting empty)</p>
      <label className="mb-1 block text-xs text-slate-500">Full name</label>
      <input className={`input mb-1 ${errors.name ? "!border-rose-500" : ""}`} value={name} onChange={(e) => setName(e.target.value)} />
      <p className="mb-3 h-4 text-xs text-rose-600">{errors.name}</p>
      <label className="mb-1 block text-xs text-slate-500">Email</label>
      <input className={`input mb-1 ${errors.email ? "!border-rose-500" : ""}`} value={email} onChange={(e) => setEmail(e.target.value)} />
      <p className="mb-3 h-4 text-xs text-rose-600">{errors.email}</p>
      <button className="btn-primary !py-2" onClick={submit}>Submit</button>
      {ok && <p className="mt-3 flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300"><CheckCircle2 size={16} /> Registered! Inline feedback helped you fix errors.</p>}
    </div>
  );
}

/* ---------- Direct manipulation demo ---------- */
function DirectManipulation() {
  const binRef = useRef<HTMLDivElement>(null);
  const [deleted, setDeleted] = useState(false);
  return (
    <div className="card p-5">
      <p className="mb-3 text-sm font-semibold">Drag the file onto the Recycle Bin</p>
      <div className="relative h-44 overflow-hidden rounded-xl bg-gradient-to-br from-slate-100 to-blue-50 dark:from-slate-800 dark:to-slate-900">
        <AnimatePresence>
          {!deleted && (
            <motion.div
              drag
              dragMomentum={false}
              whileDrag={{ scale: 1.08, rotate: 3 }}
              onDragEnd={(_, info) => {
                const r = binRef.current?.getBoundingClientRect();
                if (r && info.point.x > r.left && info.point.x < r.right && info.point.y > r.top && info.point.y < r.bottom) setDeleted(true);
              }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute left-6 top-8 z-10 flex w-20 cursor-grab flex-col items-center gap-1 rounded-xl bg-white p-2 text-xs shadow-lg active:cursor-grabbing dark:bg-slate-700"
            >
              <FileText className="text-blue-600" size={28} />
              report.pdf
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={binRef} className="absolute bottom-3 right-4 flex flex-col items-center gap-1 rounded-xl bg-white/80 p-3 text-xs dark:bg-slate-800/80">
          <Trash2 className={deleted ? "text-slate-400" : "text-rose-500"} size={28} />
          Recycle Bin
        </div>
        {deleted && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 grid place-items-center text-sm font-semibold text-emerald-700 dark:text-emerald-300">
            Moved to bin! Immediate, visible feedback.
            <button onClick={() => setDeleted(false)} className="btn-ghost ml-3 !py-1 !text-xs">Reset</button>
          </motion.p>
        )}
      </div>
    </div>
  );
}

/* ---------- Feedback demo ---------- */
function FeedbackDemo() {
  const [mode, setMode] = useState<"none" | "good">("good");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const send = () => {
    setState("busy");
    setTimeout(() => setState("done"), 1500);
  };
  return (
    <div className="card p-5">
      <div className="mb-3 flex flex-wrap gap-2 text-xs">
        <button onClick={() => { setMode("none"); setState("idle"); }} className={`cursor-pointer rounded-lg px-3 py-1.5 font-semibold ${mode === "none" ? "bg-rose-500 text-white" : "bg-slate-100 dark:bg-slate-800"}`}>No feedback</button>
        <button onClick={() => { setMode("good"); setState("idle"); }} className={`cursor-pointer rounded-lg px-3 py-1.5 font-semibold ${mode === "good" ? "bg-emerald-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}>Good feedback</button>
      </div>
      <button
        onClick={send}
        disabled={state === "busy"}
        className="btn-primary min-w-[10rem] !py-2.5"
      >
        {mode === "good" && state === "busy" ? <><Loader2 className="animate-spin" size={16} /> Sending…</> : mode === "good" && state === "done" ? <><CheckCircle2 size={16} /> Sent ✓</> : "Send message"}
      </button>
      <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
        {mode === "none"
          ? "The button looks the same while the message is sent. Users click again, unsure if it worked."
          : state === "busy" ? "Spinner shows the system is working." : state === "done" ? "Confirmation tells the user the task succeeded." : "Tap Send to see the response."}
      </p>
    </div>
  );
}

/* ---------- Voice demo (simulated) ---------- */
function VoiceDemo() {
  const phrases = [
    { say: "Set a timer for five minutes", reply: "Timer set for 5 minutes." },
    { say: "What is the weather today?", reply: "It is 31°C and sunny in Lonere." },
    { say: "Open the calendar", reply: "Opening calendar…" },
  ];
  const [last, setLast] = useState<null | (typeof phrases)[number]>(null);
  return (
    <div className="card p-5">
      <p className="mb-3 text-sm font-semibold">Voice interaction (simulated)</p>
      <div className="flex flex-wrap gap-2">
        {phrases.map((p) => (
          <button key={p.say} onClick={() => setLast(p)} className="btn-ghost !py-2 !text-xs"><Mic size={14} /> “{p.say}”</button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {last && (
          <motion.div key={last.say} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 space-y-2 text-sm">
            <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-blue-600 px-3 py-2 text-white">{last.say}</div>
            <div className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm bg-slate-100 px-3 py-2 dark:bg-slate-800">{last.reply}</div>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="mt-3 text-xs text-slate-500">Voice needs speech recognition, language understanding and spoken feedback.</p>
    </div>
  );
}

/* ---------- Gesture demo ---------- */
function GestureDemo() {
  const [zoom, setZoom] = useState(100);
  return (
    <div className="card p-5">
      <p className="mb-3 text-sm font-semibold">Gesture: pinch to zoom (simulated with a slider)</p>
      <div className="grid h-40 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-emerald-100 to-cyan-100 dark:from-emerald-900/40 dark:to-cyan-900/40">
        <motion.div animate={{ scale: zoom / 100 }} className="grid h-20 w-20 place-items-center rounded-full bg-white text-3xl shadow-lg dark:bg-slate-800">🗺️</motion.div>
      </div>
      <input type="range" min={50} max={200} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="mt-3 w-full accent-violet-600" aria-label="zoom" />
      <p className="text-xs text-slate-500">Zoom: {zoom}% · Two fingers on a phone map do this directly.</p>
    </div>
  );
}

export default function TheInteraction() {
  return (
    <>
      <Section number="Concept" title="What is interaction?" icon={MessageSquare}>
        <div className="card mb-5 p-5 text-sm leading-relaxed sm:p-6">
          <p>Interaction is a <b>conversation</b>: the user expresses an intention, takes an action, the system responds, and the user evaluates the response. A good interface keeps this loop short, clear and forgiving.</p>
        </div>
        <InteractionLoop />
      </Section>

      <Section number="Styles" title="Interaction styles: explore and try" icon={Layers}>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">Click each style to learn it. Then try the live demos below.</p>
        <ClickExplore
          accent="from-purple-500 to-indigo-500"
          items={[
            { title: "Command-line", icon: Terminal, short: "Type commands", detail: "The user types exact commands (e.g., 'copy a.txt b/'). Very fast for experts, scripts and automation; needs memory and precise syntax." },
            { title: "Menu-based", icon: ListTree, short: "Choose from lists", detail: "Options are shown in menus; the user selects one. Recognition over recall, easy for novices. Deep or long menus slow users down." },
            { title: "Form-based", icon: FormInput, short: "Fill in fields", detail: "Labelled fields collect structured data (registration, booking, exam forms). Good labels, defaults and inline validation help." },
            { title: "Direct manipulation", icon: Hand, short: "Act on objects", detail: "Users drag, resize and rotate visible objects with immediate feedback, e.g., dragging a file to a folder. Intuitive and reversible." },
            { title: "GUI", icon: MousePointerClick, short: "Windows, icons, pointer", detail: "Combines windows, icons, menus and a pointer (WIMP). Users recognise icons instead of recalling commands." },
            { title: "Touch-based", icon: Smartphone, short: "Taps & swipes", detail: "Fingers act directly on content. Targets must be large enough (about 44–48 px) and the screen should respond instantly." },
            { title: "Voice-based", icon: Mic, short: "Speak commands", detail: "Users speak naturally and the system replies by voice or screen. Hands-free, but hard in noise and for private data." },
            { title: "Gesture-based", icon: Move, short: "Body movements", detail: "Swipes, pinches, mid-air hand movements or head gestures trigger actions. Gestures must be discoverable and easy to undo." },
          ]}
        />
      </Section>

      <Section number="Try it" title="Live interaction demos" icon={Sparkles}>
        <div className="grid gap-5 lg:grid-cols-2">
          <CliDemo />
          <FormDemo />
          <DirectManipulation />
          <FeedbackDemo />
          <VoiceDemo />
          <GestureDemo />
        </div>
      </Section>

      <Section number="Feedback" title="Feedback and response" icon={ThumbsUp}>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: "Immediate", d: "Respond within about 0.1 s so the user feels in control." },
            { t: "Informative", d: "Say what happened and what to do next: 'Password must have 8 characters.'" },
            { t: "Visible & multi-sensory", d: "Combine colour, icon, text, sound or vibration for accessibility." },
          ].map((c) => (
            <div key={c.t} className="card p-5"><p className="font-bold">{c.t}</p><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{c.d}</p></div>
          ))}
        </div>
      </Section>

      <Section number="Perception" title="Affordances and signifiers" icon={Eye}>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card p-5 text-sm leading-relaxed">
            <p><b>Affordance</b>: what an object <i>can</i> be used for. A button affords pressing; a handle affords pulling.</p>
            <p className="mt-3"><b>Signifier</b>: the visible cue that <i>shows</i> the affordance. An underline on a link, a shadow under a button, or a 'Drag here' hint.</p>
            <p className="mt-3">Designers must make affordances visible through signifiers, or users will not know what to do.</p>
          </div>
          <div className="card p-5">
            <MatchPairs
              pairs={[
                { left: "Raised button with shadow", right: "Affordance: it can be pressed" },
                { left: "Underlined blue text", right: "Signifier: it is a clickable link" },
                { left: "Scroll bar on the side", right: "Signifier: more content exists" },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section number="Usability" title="Usability and user experience" icon={Gauge}>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card p-5">
            <p className="mb-3 font-bold">Usability attributes (Nielsen)</p>
            <ul className="grid gap-2 text-sm">
              {["Learnability: easy for first-time users", "Efficiency: fast for experienced users", "Memorability: easy to return after a break", "Errors: few, and easy to recover from", "Satisfaction: pleasant to use"].map((u) => (
                <li key={u} className="flex items-start gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-violet-600" />{u}</li>
              ))}
            </ul>
          </div>
          <div className="card p-5 text-sm leading-relaxed">
            <p className="mb-3 font-bold">User Experience (UX)</p>
            <p>UX is the <b>whole experience</b>: before, during and after use. It includes usefulness, usability, emotion, trust, aesthetics and support.</p>
            <p className="mt-3">A product can be usable but still give a poor experience if it feels boring, untrustworthy or slow.</p>
          </div>
        </div>
      </Section>

      <Section number="Activity" title="Sort the interaction examples" icon={Star}>
        <Classifier
          title="Which style is it?"
          instruction="Drag each example into the matching interaction style."
          items={[
            { label: "Typing 'ls -l'", zone: "Command-line" },
            { label: "Choosing File → Save", zone: "Menu-based" },
            { label: "Two-finger pinch on a map", zone: "Gesture-based" },
            { label: "Saying 'Play music'", zone: "Voice-based" },
          ]}
          zones={["Command-line", "Menu-based", "Gesture-based", "Voice-based"]}
        />
      </Section>

      <Section number="Check" title="Knowledge check" icon={Lightbulb}>
        <div className="space-y-5">
          <FillBlanks
            items={[
              { before: "The visible cue that shows an action is possible is called a", after: ".", answer: "signifier" },
              { before: "Immediate, informative responses are called", after: ".", answer: "feedback" },
            ]}
          />
          <KnowledgeCheck
            items={[
              { q: "A raised button with a shadow mainly shows:", options: ["An affordance (it can be pressed)", "A batch job", "A keyboard layout", "A sensor reading"], answer: 0, explanation: "The shape suggests pressing; that possibility is the affordance." },
              { q: "Which style is most suitable for hands-free use while driving?", options: ["Command-line", "Voice-based", "Form-based", "Menu-based"], answer: 1, explanation: "Voice lets the driver keep their hands and eyes on the road." },
              { q: "Which attribute measures how quickly an experienced user completes tasks?", options: ["Learnability", "Efficiency", "Memorability", "Satisfaction"], answer: 1, explanation: "Efficiency measures speed of use for experienced users." },
            ]}
          />
        </div>
      </Section>

      <Section number="Summary" title="Topic summary" icon={CheckCircle2}>
        <div className="card p-5 sm:p-6">
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {[
              "Interaction is a loop of intention, action, response and feedback.",
              "Styles range from command-line to voice and gesture; each suits different users.",
              "Feedback must be immediate, informative and visible.",
              "Affordances say what is possible; signifiers show it.",
              "Usability is measurable; UX is the complete experience.",
            ].map((s) => (
              <li key={s} className="flex items-start gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-violet-600" />{s}</li>
            ))}
          </ul>
        </div>
        <div className="mt-5">
          <Callout title="Looking ahead" tone="violet">Units 2 and 3 build on this: you will learn to design, prototype and evaluate these interaction styles systematically.</Callout>
        </div>
      </Section>
    </>
  );
}
