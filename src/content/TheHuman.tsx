"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Eye, Ear, Hand, Database, Clock, Archive, Focus, GraduationCap, Puzzle, Brain, AlertTriangle,
  Vibrate, ArrowRight, Zap, Palette, Hash, Layers, Lightbulb,
} from "lucide-react";
import { Section, Callout, Reveal } from "@/components/ui";
import { ClickExplore, Classifier, KnowledgeCheck, MatchPairs } from "@/components/activities";
import { ReactionTest, StroopTest, DigitSpanTest } from "@/components/experiments";

function ProcessingLoop() {
  const steps = [
    { t: "Perceive", d: "Senses take in light, sound, touch", i: Eye },
    { t: "Remember", d: "Compare with memory", i: Database },
    { t: "Decide", d: "Think, solve, choose", i: Brain },
    { t: "Act", d: "Press, type, speak", i: Hand },
  ];
  const [on, setOn] = useState(0);
  return (
    <div className="card p-5 sm:p-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {steps.map((s, i) => (
          <button
            key={s.t}
            onMouseEnter={() => setOn(i)}
            onClick={() => setOn(i)}
            className={`relative cursor-pointer rounded-2xl border p-4 text-left transition ${on === i ? "border-violet-500 bg-violet-50 shadow-lg dark:bg-violet-500/15" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"}`}
          >
            <s.i className={on === i ? "text-violet-600" : "text-slate-400"} size={24} />
            <p className="mt-2 font-bold">{i + 1}. {s.t}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{s.d}</p>
            {i < steps.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-violet-400 md:block" size={16} />}
          </button>
        ))}
      </div>
      <motion.p key={on} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-sm text-slate-700 dark:text-slate-300">
        Every interaction follows this loop: <b>perceive → remember → decide → act</b>. Each step has limits, which is why good interfaces reduce work at every stage.
      </motion.p>
    </div>
  );
}

function VibrateDemo() {
  const [pulse, setPulse] = useState(0);
  const feel = () => {
    setPulse((p) => p + 1);
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(60);
  };
  return (
    <div className="card flex flex-col items-center gap-4 p-6 text-center">
      <p className="text-sm text-slate-600 dark:text-slate-300">Tap the button. Feel the confirmation (on supported phones) and see the ring.</p>
      <button onClick={feel} className="relative grid h-24 w-24 cursor-pointer place-items-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg">
        <motion.span key={pulse} initial={{ scale: 1, opacity: 0.7 }} animate={{ scale: 2, opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0 rounded-full border-4 border-violet-400" />
        <Vibrate size={30} />
      </button>
      <p className="text-xs text-slate-500">Haptic feedback confirmed {pulse} action{pulse === 1 ? "" : "s"} without looking at the screen.</p>
    </div>
  );
}

function Gestalt() {
  const dots = (cols: number, ids: number[]) => (
    <svg viewBox="0 0 120 80" className="h-20 w-full">
      {Array.from({ length: 16 }).map((_, i) => {
        const x = 12 + (i % 4) * 26;
        const y = 12 + Math.floor(i / 4) * 18;
        const hi = ids.includes(i);
        return <circle key={i} cx={x} cy={y} r="5" className={hi ? "fill-violet-600" : "fill-slate-400 dark:fill-slate-500"} />;
      })}
      {cols === 0 && null}
    </svg>
  );
  const items = [
    { t: "Proximity", d: "Close items look like a group.", v: dots(0, [0, 1, 4, 5]) },
    { t: "Similarity", d: "Same colour or shape look related.", v: dots(0, [2, 6, 10, 14]) },
    { t: "Closure", d: "The mind completes incomplete shapes.", v: dots(0, [0, 3, 12, 15]) },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map((it) => (
        <div key={it.t} className="card p-4">
          {it.v}
          <p className="mt-2 font-bold">{it.t}</p>
          <p className="text-xs text-slate-600 dark:text-slate-400">{it.d}</p>
        </div>
      ))}
    </div>
  );
}

export default function TheHuman() {
  return (
    <>
      <Section number="Overview" title="How humans process information" icon={Brain}>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">Designing for people means designing for their senses, memory and thinking. Click each stage of the human processing loop.</p>
        <ProcessingLoop />
      </Section>

      <Section number="Perception" title="Vision and visual perception" icon={Eye}>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card p-5">
            <p className="text-sm leading-relaxed">
              Vision is the strongest input channel. The eye notices <b>contrast, motion, colour and shape</b> very quickly.
              Designers use this with <b>Gestalt principles</b>: the brain groups things that look related.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <p className="flex items-center gap-2"><Lightbulb size={16} className="text-amber-500" /> Recognising a familiar icon takes less effort than reading a label.</p>
              <p className="flex items-center gap-2"><Lightbulb size={16} className="text-amber-500" /> Motion draws attention, which is why animated ads are noticed.</p>
            </div>
          </div>
          <Gestalt />
        </div>
      </Section>

      <Section number="Perception" title="Hearing and auditory perception" icon={Ear}>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: "Alerts", d: "A short tone signals an error or message even when the user looks away." },
            { t: "Speech", d: "Voice assistants rely on hearing; clear pronunciation and short prompts help understanding." },
            { t: "Limits", d: "Loud noise masks sounds, so important audio should also have a visual cue." },
          ].map((c) => (
            <div key={c.t} className="card p-5">
              <Ear className="text-blue-500" size={22} />
              <p className="mt-2 font-bold">{c.t}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section number="Perception" title="Touch and tactile perception" icon={Hand}>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card p-5 text-sm leading-relaxed">
            <p>The skin senses pressure, vibration and texture. Touch gives a <b>fast, private</b> confirmation: you feel a key click or a phone buzz without looking.</p>
            <p className="mt-3">Haptic feedback is widely used in smartphones, game controllers and car dashboards.</p>
          </div>
          <VibrateDemo />
        </div>
      </Section>

      <Section number="Memory" title="Human memory: three stores" icon={Database}>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">Information flows from a very brief sensory store, into a small working memory, and finally into long-term storage. Click each store.</p>
        <ClickExplore
          accent="from-fuchsia-500 to-violet-600"
          items={[
            { title: "Sensory memory", icon: Eye, short: "< 1 second", detail: "Holds raw sensory input for a fraction of a second. If you do not attend to it, it fades. Example: the after-image of a flashing screen." },
            { title: "Short-term memory", icon: Clock, short: "7 ± 2 chunks", detail: "Working memory keeps about 7 ± 2 chunks for roughly 20–30 seconds unless rehearsed. Example: remembering an OTP long enough to type it. Keep menus short and grouped." },
            { title: "Long-term memory", icon: Archive, short: "Huge, lasting", detail: "Stores knowledge and skills for years. Familiar patterns (like the 'save' floppy icon) are retrieved from here. Consistent interfaces help users build long-term memory." },
          ]}
        />
      </Section>

      <Section number="Cognition" title="Attention, learning and problem-solving" icon={Focus}>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            { i: Focus, t: "Attention", d: "Users focus on a few things at once. Use contrast and layout to highlight the next step." },
            { i: GraduationCap, t: "Learning", d: "People learn by repeating consistent patterns. Keep actions in the same place across screens." },
            { i: Puzzle, t: "Problem-solving", d: "Users try to reach goals step by step. Provide hints, undo and clear error messages." },
            { i: Brain, t: "Cognitive abilities", d: "Recognition is easier than recall. Menus beat blank command prompts for most users." },
          ].map((c) => (
            <div key={c.t} className="card p-5">
              <c.i className="text-violet-600 dark:text-violet-400" size={22} />
              <p className="mt-2 font-bold">{c.t}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section number="Experiments" title="Experience the human limits yourself" icon={Zap}>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">Three quick experiments demonstrate reaction time, attention and short-term memory.</p>
        <div className="grid gap-5 lg:grid-cols-2">
          <ReactionTest />
          <StroopTest />
          <div className="lg:col-span-2"><DigitSpanTest /></div>
        </div>
        <div className="mt-5">
          <Callout title="What you just observed" tone="violet">
            Reaction is slowed by surprises (Experiment 1). Conflicting cues slow decisions (Experiment 2, Stroop effect). Recall is limited to a few chunks (Experiment 3). Good design respects all three.
          </Callout>
        </div>
      </Section>

      <Section number="Practical examples" title="Why do interfaces look this way?" icon={Palette}>
        <ClickExplore
          accent="from-rose-500 to-violet-500"
          items={[
            { title: "Why red warnings?", icon: AlertTriangle, short: "Attention + danger", detail: "Red is strongly linked to danger and grabs attention very fast. A warning in red is noticed even in a busy screen. Use it sparingly so it keeps its meaning." },
            { title: "Why icons?", icon: Palette, short: "Recognition beats reading", detail: "The visual system recognises shapes quickly. A recognised 'trash' or 'print' icon needs less memory than a text label, and saves screen space." },
            { title: "Why avoid crowded screens?", icon: Layers, short: "Cognitive overload", detail: "Too many options compete for attention and short-term memory. Users slow down, miss items and make errors. Show only what the current task needs." },
            { title: "Why vibration?", icon: Vibrate, short: "Touch confirms", detail: "A short buzz confirms that a tap or long-press worked, so users do not need to keep staring at the screen. It helps while walking or driving." },
          ]}
        />
      </Section>

      <Section number="Limitations" title="Human limitations and errors" icon={AlertTriangle}>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card p-5 text-sm leading-relaxed">
            <p><b>Limitations</b> include small working memory, slow reaction to surprises, limited attention, fatigue, and differences in vision, hearing and motor skill.</p>
            <p className="mt-3"><b>Fitts's Law</b>: time to hit a target grows with distance and shrinks with size. Make important buttons large and near the cursor or thumb.</p>
            <p className="mt-3"><b>Hick's Law</b>: more choices take longer to decide. Keep menus focused.</p>
          </div>
          <div className="card p-5 text-sm leading-relaxed">
            <p><b>Slip</b>: right intention, wrong action (tapping the neighbouring button).</p>
            <p className="mt-2"><b>Mistake</b>: wrong intention from the start (choosing the wrong command).</p>
            <p className="mt-2"><b>Lapse</b>: a memory failure (forgetting the next step).</p>
          </div>
        </div>
        <div className="mt-5">
          <Classifier
            title="Slip, mistake or lapse?"
            instruction="Drag each example into the type of human error it represents."
            items={[
              { label: "Tapped Delete instead of Save", zone: "Slip" },
              { label: "Used the wrong command believing it was right", zone: "Mistake" },
              { label: "Forgot the next step of a wizard", zone: "Lapse" },
              { label: "Pressed the wrong key while typing fast", zone: "Slip" },
            ]}
            zones={["Slip", "Mistake", "Lapse"]}
          />
        </div>
      </Section>

      <Section number="Check" title="Match and check your understanding" icon={GraduationCap}>
        <div className="space-y-5">
          <MatchPairs
            pairs={[
              { left: "Sensory memory", right: "Under one second" },
              { left: "Short-term memory", right: "About 7 ± 2 chunks" },
              { left: "Fitts's Law", right: "Bigger, closer targets are faster" },
              { left: "Gestalt proximity", right: "Nearby items look grouped" },
            ]}
          />
          <KnowledgeCheck
            items={[
              { q: "Which principle explains why icons are easier than text?", options: ["Recognition over recall", "Hick's law", "Ohm's law", "Moore's law"], answer: 0, explanation: "Recognition needs less memory effort than recalling a command or label." },
              { q: "True or False: Short-term memory holds information indefinitely.", options: ["True", "False"], answer: 1, explanation: "Short-term memory lasts about 20–30 seconds without rehearsal." },
              { q: "A 'slip' is best described as:", options: ["Right plan, wrong action", "Wrong plan from the start", "Hardware failure", "Network delay"], answer: 0, explanation: "Slips are action errors when the user knew the correct plan." },
            ]}
          />
        </div>
      </Section>

      <Section number="Summary" title="Key points about the human" icon={Lightbulb}>
        <div className="card p-5 sm:p-6">
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {[
              "Perception: vision is strongest; sound and touch give fast alerts.",
              "Sensory → short-term (7 ± 2) → long-term memory.",
              "Attention is limited; highlight what matters.",
              "Recognition is easier than recall.",
              "Design around slips, mistakes and lapses with confirmations and undo.",
            ].map((s) => (
              <li key={s} className="flex items-start gap-2"><Lightbulb size={16} className="mt-0.5 shrink-0 text-amber-500" />{s}</li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
