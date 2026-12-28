"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, ShieldCheck, Gauge, Target, CheckCircle2, Search, PenTool, Layers, FlaskConical, RefreshCw,
  Landmark, Smartphone, Globe, Tv, CreditCard, GraduationCap, Car, HeartPulse, Home, Gamepad2,
  Lightbulb, MessageCircle, User, Cpu, Quote,
} from "lucide-react";
import { Section, Callout, Reveal } from "@/components/ui";
import { ClickExplore, Classifier, KnowledgeCheck, MatchPairs } from "@/components/activities";

const NODES = {
  human: {
    title: "The Human",
    icon: User,
    text: "Users have eyes, ears, hands, memory and attention. They have goals, emotions and limits. HCI starts with understanding them.",
  },
  computer: {
    title: "The Computer",
    icon: Cpu,
    text: "The system includes input devices, processing, storage and output devices such as screens and speakers. It must communicate clearly.",
  },
  interaction: {
    title: "The Interaction",
    icon: MessageCircle,
    text: "The dialogue between the two: the user acts (input), the system responds (output and feedback). Good interaction feels natural and predictable.",
  },
};

function HciTriangle() {
  const [sel, setSel] = useState<keyof typeof NODES>("interaction");
  const pos = {
    human: { x: 90, y: 230 },
    computer: { x: 310, y: 230 },
    interaction: { x: 200, y: 60 },
  };
  const cur = NODES[sel];
  return (
    <div className="card grid gap-6 p-5 sm:p-6 md:grid-cols-[1.2fr_1fr]">
      <svg viewBox="0 0 400 290" className="w-full">
        <defs>
          <linearGradient id="tri" x1="0" x2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <polygon points="90,230 310,230 200,60" fill="none" stroke="url(#tri)" strokeWidth="3" strokeDasharray="8 6" className="animate-[dash_2s_linear_infinite]" />
        <path d="M 90 230 Q 200 300 310 230" fill="none" stroke="#a78bfa" strokeWidth="2" strokeDasharray="4 4" />
        <text x="200" y="278" textAnchor="middle" className="fill-violet-500 text-[11px]">feedback loop</text>
        {(Object.keys(pos) as (keyof typeof NODES)[]).map((k) => {
          const Icon = NODES[k].icon;
          const active = sel === k;
          return (
            <g key={k} onClick={() => setSel(k)} className="cursor-pointer" role="button" aria-label={NODES[k].title}>
              <motion.circle
                cx={pos[k].x}
                cy={pos[k].y}
                r={active ? 34 : 30}
                fill={active ? "url(#tri)" : "#ffffff"}
                stroke="#6366f1"
                strokeWidth="2.5"
                animate={{ r: active ? 34 : 30 }}
              />
              <foreignObject x={pos[k].x - 12} y={pos[k].y - 12} width="24" height="24" className="pointer-events-none">
                <div className={`grid h-6 w-6 place-items-center ${active ? "text-white" : "text-violet-600"}`}>
                  <Icon size={20} />
                </div>
              </foreignObject>
              <text x={pos[k].x} y={pos[k].y + 52} textAnchor="middle" className="fill-slate-700 text-[13px] font-semibold dark:fill-slate-200">
                {NODES[k].title}
              </text>
            </g>
          );
        })}
      </svg>
      <AnimatePresence mode="wait">
        <motion.div key={sel} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">Click the nodes</p>
          <h4 className="mt-1 text-xl font-bold">{cur.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{cur.text}</p>
          <p className="mt-4 text-xs text-slate-500">HCI = the study of how these three parts work together.</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function CourseOverview() {
  return (
    <>
      <Section number="Part 1" title="What is Human Computer Interaction?" icon={Lightbulb}>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="card h-full p-6">
              <p className="text-base leading-relaxed">
                Think about the <b>TV remote</b>. You press a button, the channel changes, and the screen confirms it.
                If the buttons were confusing or the screen did not respond, you would be frustrated.
              </p>
              <p className="mt-3 text-base leading-relaxed">
                <b>HCI</b> is the field that makes this everyday conversation between people and machines clear, efficient and pleasant.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card relative h-full overflow-hidden p-6">
              <Quote className="absolute right-4 top-4 text-violet-200 dark:text-violet-900" size={56} />
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">Technical definition</p>
              <p className="mt-2 text-base leading-relaxed">
                HCI is a discipline concerned with the <b>design, evaluation and implementation</b> of interactive computing systems
                for human use, and with the study of the major phenomena surrounding them.
              </p>
            </div>
          </Reveal>
        </div>
        <div className="mt-5">
          <Callout title="Key idea">HCI is not only about screens. It covers any product where people and computers exchange information: phones, cars, ATMs, medical devices and even washing machines.</Callout>
        </div>
      </Section>

      <Section number="Part 2" title="Why do we study HCI?" icon={Target}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: Users, t: "People-first", d: "Products must fit real users, not the other way around." },
            { i: ShieldCheck, t: "Fewer errors", d: "Good design prevents costly and dangerous mistakes." },
            { i: Gauge, t: "Productivity", d: "Efficient interfaces save time for millions of people." },
            { i: Target, t: "Market success", d: "Usable products are adopted, loved and recommended." },
          ].map((c, idx) => (
            <Reveal key={c.t} delay={idx * 0.05}>
              <div className="card h-full p-5 transition hover:-translate-y-1 hover:shadow-lg">
                <c.i className="text-violet-600 dark:text-violet-400" size={26} />
                <p className="mt-3 font-bold">{c.t}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section number="Part 3" title="Objectives of HCI" icon={CheckCircle2}>
        <div className="card grid gap-3 p-5 sm:grid-cols-2 sm:p-6">
          {[
            "Make systems easy to learn",
            "Make systems efficient to use",
            "Prevent errors and help recovery",
            "Make systems accessible to all users",
            "Make interaction enjoyable and satisfying",
            "Design around the user's tasks and context",
          ].map((o) => (
            <div key={o} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
              <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-500" size={18} />
              {o}
            </div>
          ))}
        </div>
      </Section>

      <Section number="Part 4" title="Relationship: Human · Computer · Interaction" icon={Layers}>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">Click each corner of the triangle to explore how the three parts depend on each other.</p>
        <HciTriangle />
      </Section>

      <Section number="Part 5" title="Importance of HCI in software development" icon={PenTool}>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
          HCI is not a last-minute polish step. It is a cycle that runs through the whole project. Click each stage.
        </p>
        <ClickExplore
          accent="from-violet-500 to-blue-500"
          items={[
            { title: "1. Analyse users", icon: Search, short: "Who are the users?", detail: "Interview users, observe tasks and identify goals, skills and context. Bad assumptions here cause expensive rework later." },
            { title: "2. Design", icon: PenTool, short: "Sketch the solution", detail: "Create task flows, layouts and interaction patterns that match what the users expect (consistency, feedback, affordances)." },
            { title: "3. Prototype", icon: Layers, short: "Build a testable model", detail: "Paper, wireframe or clickable prototypes let you test ideas cheaply before any code is written." },
            { title: "4. Evaluate", icon: FlaskConical, short: "Test with real users", detail: "Usability tests measure task success, time, errors and satisfaction. Watch users, do not just ask them." },
            { title: "5. Iterate", icon: RefreshCw, short: "Improve and repeat", detail: "Use the findings to refine the design. Each loop reduces risk and improves the final product." },
          ]}
        />
      </Section>

      <Section number="Part 6" title="Applications of HCI in everyday life" icon={Home}>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {[
            { i: Landmark, t: "Banking & ATMs", c: "from-blue-500 to-cyan-500" },
            { i: HeartPulse, t: "Healthcare devices", c: "from-rose-500 to-pink-500" },
            { i: GraduationCap, t: "E-learning platforms", c: "from-violet-500 to-purple-500" },
            { i: Car, t: "Car dashboards", c: "from-amber-500 to-orange-500" },
            { i: Gamepad2, t: "Games & entertainment", c: "from-fuchsia-500 to-violet-500" },
            { i: Home, t: "Smart homes", c: "from-emerald-500 to-teal-500" },
          ].map((a, idx) => (
            <Reveal key={a.t} delay={idx * 0.05}>
              <div className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${a.c} p-5 text-white shadow-lg transition hover:-translate-y-1`}>
                <a.i size={28} className="transition group-hover:scale-110" />
                <p className="mt-3 font-semibold">{a.t}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section number="Part 7" title="Real-world examples to explore" icon={Globe}>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">Each example is a system you already use. Click to see what makes its interface good (or bad) HCI.</p>
        <ClickExplore
          items={[
            { title: "ATM", icon: Landmark, short: "Cash in minutes", detail: "Clear step-by-step menus, a PIN keypad with tactile feedback, a card-return prompt and a receipt option. Error prevention: the card is returned before cash is dispensed in many designs." },
            { title: "Smartphone", icon: Smartphone, short: "Touch + haptics", detail: "Large touch targets, gestures like swipe and pinch, vibration confirmations and auto-rotate sensors. Consistency across apps lowers learning effort." },
            { title: "Website", icon: Globe, short: "Navigation & search", detail: "Clear menus, breadcrumbs, search boxes and visible links (signifiers). Uncluttered pages reduce cognitive load and help users find content fast." },
            { title: "Smart TV", icon: Tv, short: "Remote + voice", detail: "Remote buttons with distinct shapes, on-screen menus, voice search and profile switching. Users interact from a distance, so the screen must be readable." },
            { title: "Online banking", icon: CreditCard, short: "Secure but simple", detail: "Balance summaries on the home page, confirmation before transfer (error prevention), OTP feedback and timeout warnings. Security and usability must work together." },
          ]}
        />
      </Section>

      <Section number="Part 8" title="Quick activity: Physical or software?" icon={Target}>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">Drag or tap each example into the box that describes its main interaction medium.</p>
        <Classifier
          items={[
            { label: "ATM", zone: "Physical device" },
            { label: "Smartphone", zone: "Physical device" },
            { label: "Smart TV", zone: "Physical device" },
            { label: "Website", zone: "Software interface" },
            { label: "Online banking", zone: "Software interface" },
          ]}
          zones={["Physical device", "Software interface"]}
        />
      </Section>

      <Section number="Part 9" title="Check your understanding" icon={Lightbulb}>
        <div className="space-y-5">
          <KnowledgeCheck
            items={[
              { q: "HCI is concerned with which three elements?", options: ["Human, Computer, Interaction", "Hardware, Software, Network", "Input, Process, Output", "Data, Code, Users"], answer: 0, explanation: "HCI studies the human, the computer and the interaction between them." },
              { q: "True or False: HCI is only needed for websites.", options: ["True", "False"], answer: 1, explanation: "HCI applies to all interactive systems, including ATMs, cars, TVs and medical devices." },
              { q: "Why should usability testing happen early?", options: ["To find problems when they are cheap to fix", "To delay the release", "To remove the need for designers", "To increase code size"], answer: 0, explanation: "Finding usability issues early avoids expensive redesign later in the project." },
            ]}
          />
          <MatchPairs
            pairs={[
              { left: "Usability", right: "How easily a user reaches a goal" },
              { left: "Interaction", right: "Two-way communication human ↔ computer" },
              { left: "User-centred design", right: "Starting from user needs" },
              { left: "Iteration", right: "Repeating design → test → improve" },
            ]}
          />
        </div>
      </Section>

      <Section number="Summary" title="Topic summary" icon={CheckCircle2}>
        <div className="card p-5 sm:p-6">
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {[
              "HCI designs and evaluates systems for human use.",
              "It rests on three parts: Human, Computer and Interaction.",
              "It reduces errors, saves time and increases satisfaction.",
              "User-centred design runs in a loop: analyse, design, prototype, evaluate, iterate.",
              "HCI is everywhere: ATMs, phones, websites, TVs and banking.",
            ].map((s) => (
              <li key={s} className="flex items-start gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-violet-600" />{s}</li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
