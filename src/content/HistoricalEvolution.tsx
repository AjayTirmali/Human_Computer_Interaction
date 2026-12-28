"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CreditCard, Terminal, MousePointer2, Monitor, Globe, Smartphone, Mic, BrainCircuit, Glasses, ArrowRight, History,
} from "lucide-react";
import { Section, Callout, Reveal } from "@/components/ui";
import { KnowledgeCheck, MatchPairs, FillBlanks } from "@/components/activities";

type Era = {
  period: string;
  name: string;
  icon: typeof CreditCard;
  gradient: string;
  background: string;
  technology: string;
  interaction: string;
  developments: string[];
  comparison: string;
};

const ERAS: Era[] = [
  {
    period: "1940s–1950s", name: "Batch Processing", icon: CreditCard, gradient: "from-slate-500 to-slate-700",
    background: "Early computers such as ENIAC (1945) filled entire rooms. Operators, not end users, ran the machines.",
    technology: "Vacuum tubes, punched cards, paper tape, line printers.",
    interaction: "Users handed a deck of punched cards to an operator and waited hours or days for a printout. There was no live conversation.",
    developments: ["ENIAC (1945) – first general-purpose electronic computer", "IBM 704 and FORTRAN – high-level languages for batch jobs"],
    comparison: "Compared with manual calculation, it was fast. Compared with later eras, feedback took hours and errors were found only after a run.",
  },
  {
    period: "1960s–1970s", name: "Command-Line Interfaces", icon: Terminal, gradient: "from-emerald-500 to-teal-600",
    background: "Time-sharing let many users share one computer at the same time through terminals.",
    technology: "Teletype and CRT terminals, UNIX (1969), DEC VT100.",
    interaction: "Users typed commands such as `ls` or `cp` and got an immediate text reply. Real-time dialogue became possible.",
    developments: ["Time-sharing systems (MIT CTSS, Multics)", "UNIX shell and pipes (1969–1973)"],
    comparison: "Batch gave delayed results; CLI gave immediate responses. But users had to remember exact syntax, so learning was hard.",
  },
  {
    period: "1973–1985", name: "Graphical User Interfaces", icon: MousePointer2, gradient: "from-blue-500 to-indigo-600",
    background: "Researchers asked how people think visually. Xerox PARC created windows, icons, menus and a pointer (WIMP).",
    technology: "Bitmap displays, mouse, Xerox Alto (1973), Xerox Star (1981), Apple Lisa and Macintosh (1983–84).",
    interaction: "Users recognised icons and picked menu items with a mouse. Direct manipulation: drag a file to the trash.",
    developments: ["Douglas Engelbart's mouse demo (1968)", "Apple Macintosh (1984) brought GUI to mass markets"],
    comparison: "CLI needed recall; GUI needs recognition. Learning became far easier, but early GUIs were slower for expert users.",
  },
  {
    period: "1980s–1990s", name: "Personal Computing Revolution", icon: Monitor, gradient: "from-sky-500 to-blue-600",
    background: "Affordable PCs moved computing from big institutions to homes and offices.",
    technology: "IBM PC (1981), Microsoft Windows 3.x and 95, office suites, CD-ROMs.",
    interaction: "Desktop metaphor, keyboard + mouse on every desk, software for documents, spreadsheets and games.",
    developments: ["IBM PC (1981) set the standard architecture", "Windows 95 popularised the Start menu and taskbar"],
    comparison: "Shared mainframes became personal machines. Users could customise their environment, but software had to be installed one machine at a time.",
  },
  {
    period: "1990s–2000s", name: "Web-Based Interfaces", icon: Globe, gradient: "from-cyan-500 to-blue-500",
    background: "Tim Berners-Lee created the World Wide Web (1991). Browsers made documents clickable across the world.",
    technology: "HTML, HTTP, Mosaic (1993), JavaScript (1995), AJAX (2005).",
    interaction: "Hyperlinks, forms and buttons in a browser. AJAX made pages update without reloading, like desktop apps.",
    developments: ["World Wide Web (1991)", "Google (1998) and online banking changed daily habits"],
    comparison: "Installed desktop software gave way to browser apps that run anywhere. Maintenance became easier, but design for slow connections mattered.",
  },
  {
    period: "2007–2010s", name: "Mobile and Touch Interfaces", icon: Smartphone, gradient: "from-fuchsia-500 to-violet-600",
    background: "Smartphones combined a phone, internet, camera and sensors in a pocket-sized device.",
    technology: "Capacitive multi-touch screens, accelerometers, GPS, haptic motors.",
    interaction: "Direct finger touch, gestures like swipe and pinch, tilt-to-rotate, vibration feedback.",
    developments: ["Apple iPhone (2007) popularised multi-touch", "Android (2008) and app stores created a huge ecosystem"],
    comparison: "Keyboards and styluses gave way to fingers. Interaction became more direct, but small screens made design harder.",
  },
  {
    period: "2011–2020s", name: "Voice User Interfaces", icon: Mic, gradient: "from-purple-500 to-pink-500",
    background: "Speech recognition became accurate enough for everyday use, especially with cloud processing.",
    technology: "Automatic speech recognition, natural-language understanding, text-to-speech, smart speakers.",
    interaction: "Users speak naturally: 'Set a timer for ten minutes.' The system replies by voice or screen.",
    developments: ["Siri (2011)", "Amazon Alexa (2014) and Google Assistant (2016) smart speakers"],
    comparison: "Touch needs eyes and hands. Voice works hands-free, but it is hard in noisy places and for private information.",
  },
  {
    period: "2015–Present", name: "AI-Based and Intelligent Interfaces", icon: BrainCircuit, gradient: "from-amber-500 to-rose-500",
    background: "Machine learning lets systems learn patterns of user behaviour and adapt to each person.",
    technology: "Machine learning, recommendation engines, chatbots, large language models, computer vision.",
    interaction: "Systems predict intent, personalise content, auto-complete text and hold conversations. Interfaces adapt over time.",
    developments: ["Recommendation feeds (Netflix, YouTube)", "Conversational AI assistants and generative tools"],
    comparison: "Fixed menus gave way to adaptive ones. Convenience improved, but users need transparency, control and trust.",
  },
  {
    period: "2016–Future", name: "AR, VR, MR and Brain-Computer Interfaces", icon: Glasses, gradient: "from-indigo-500 to-violet-700",
    background: "Interfaces are moving from flat screens into 3D space and even directly into the brain.",
    technology: "Head-mounted displays, hand and eye tracking, spatial audio, EEG and implanted BCI sensors.",
    interaction: "Users look, point with hands, speak, or in research settings think to move a cursor. The screen surrounds the user.",
    developments: ["Pokémon GO (2016) brought AR to millions", "Apple Vision Pro (2024) and BCI clinical trials"],
    comparison: "2D screens gave way to 3D spatial interaction. Immersion is powerful, but comfort, privacy and accessibility are open challenges.",
  },
];

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="card p-5">
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">{title}</p>
      <p className="text-sm leading-relaxed">{text}</p>
    </div>
  );
}

export default function HistoricalEvolution() {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const era = ERAS[active];
  const Icon = era.icon;

  return (
    <>
      <Section number="Timeline" title="Explore 70+ years of interaction" icon={History}>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
          Click any period on the timeline (or use the arrows) to explore how users talked to computers at that time.
        </p>

        <div className="card relative p-4 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <button className="btn-ghost !px-3 !py-2 text-xs" onClick={() => setActive((a) => Math.max(0, a - 1))} disabled={active === 0}>← Previous</button>
            <span className="text-xs text-slate-500">Stage {active + 1} of {ERAS.length}</span>
            <button className="btn-ghost !px-3 !py-2 text-xs" onClick={() => setActive((a) => Math.min(ERAS.length - 1, a + 1))} disabled={active === ERAS.length - 1}>Next →</button>
          </div>
          <div ref={trackRef} className="relative overflow-x-auto pb-3 [scrollbar-width:thin]">
            <div className="relative flex min-w-[900px] items-start justify-between px-6 pt-4">
              <div className="absolute left-6 right-6 top-[2.1rem] h-1 rounded-full bg-slate-200 dark:bg-slate-800" />
              <motion.div
                className="absolute left-6 top-[2.1rem] h-1 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500"
                animate={{ width: `calc((100% - 3rem) * ${active / (ERAS.length - 1)})` }}
                transition={{ duration: 0.5 }}
              />
              {ERAS.map((e, i) => {
                const Ico = e.icon;
                const on = i === active;
                return (
                  <button key={e.name} onClick={() => setActive(i)} className="relative z-10 flex w-[104px] cursor-pointer flex-col items-center text-center">
                    <motion.span
                      whileHover={{ scale: 1.1 }}
                      animate={{ scale: on ? 1.15 : 1 }}
                      className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br text-white shadow-lg ${e.gradient} ${on ? "ring-4 ring-violet-300/50" : ""}`}
                    >
                      <Ico size={18} />
                    </motion.span>
                    <span className={`mt-2 text-[11px] font-semibold ${on ? "text-violet-700 dark:text-violet-300" : "text-slate-500 dark:text-slate-400"}`}>{e.period}</span>
                    <span className={`mt-0.5 line-clamp-2 text-[11px] leading-tight ${on ? "text-slate-900 dark:text-white" : "text-slate-500"}`}>{e.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={era.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.6fr]"
          >
            <div className={`relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white shadow-xl ${era.gradient}`}>
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10" />
              <div className="absolute -bottom-12 -left-6 h-36 w-36 rounded-full bg-white/10" />
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} className="relative">
                <Icon size={64} />
              </motion.div>
              <div className="relative mt-6">
                <p className="text-sm opacity-80">{era.period}</p>
                <h3 className="text-2xl font-bold">{era.name}</h3>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard title="Historical background" text={era.background} />
              <InfoCard title="Technology used" text={era.technology} />
              <InfoCard title="How users interacted" text={era.interaction} />
              <div className="card p-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">Important developments</p>
                <ul className="space-y-2 text-sm">
                  {era.developments.map((d) => (
                    <li key={d} className="flex gap-2"><ArrowRight size={14} className="mt-1 shrink-0 text-blue-500" />{d}</li>
                  ))}
                </ul>
              </div>
              <div className="card p-5 sm:col-span-2">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-fuchsia-600 dark:text-fuchsia-400">Comparison with previous generation</p>
                <p className="text-sm leading-relaxed">{era.comparison}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Section>

      <Section number="Big picture" title="How interaction changed" icon={Monitor}>
        <div className="card overflow-x-auto p-5">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr><th className="pb-3">Generation</th><th className="pb-3">Input</th><th className="pb-3">Output</th><th className="pb-3">Feedback</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
                ["Batch", "Punched cards", "Printout", "Hours later"],
                ["CLI", "Keyboard commands", "Text", "Immediate"],
                ["GUI", "Mouse + keyboard", "Windows & icons", "Visual, instant"],
                ["Web / Mobile", "Touch, forms", "Screens & apps", "Animated, haptic"],
                ["Voice / AI", "Speech, context", "Speech & adaptive UI", "Conversational"],
                ["AR / VR / BCI", "Gaze, gesture, thought", "3D space", "Multi-sensory"],
              ].map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={c} className={`py-3 pr-4 ${i === 0 ? "font-semibold text-violet-700 dark:text-violet-300" : ""}`}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section number="Activity" title="Match the era to its defining idea" icon={History}>
        <MatchPairs
          pairs={[
            { left: "Batch processing", right: "Punched card decks, printouts later" },
            { left: "Command-line interface", right: "Typed commands and exact syntax" },
            { left: "GUI", right: "Windows, icons, menus, pointer" },
            { left: "Mobile & touch", right: "Multi-touch and gestures" },
            { left: "Voice UI", right: "Speak naturally to the system" },
          ]}
        />
      </Section>

      <Section number="Check" title="Quick check on history" icon={History}>
        <div className="space-y-5">
          <FillBlanks
            items={[
              { before: "The first GUI with windows, icons and menus was developed at", after: "in the 1970s.", answer: "Xerox PARC" },
              { before: "The mouse was demonstrated publicly in 1968 by", after: ".", answer: "Douglas Engelbart", hint: "name" },
            ]}
          />
          <KnowledgeCheck
            items={[
              { q: "Which era first allowed real-time typed dialogue with a computer?", options: ["Batch processing", "Command-line interfaces", "AI interfaces", "Batch processing with cards"], answer: 1, explanation: "Time-sharing and terminals made CLI interaction immediate." },
              { q: "What made the Apple Macintosh (1984) important?", options: ["It removed the keyboard", "It brought the GUI to mass markets", "It invented batch jobs", "It was the first smartphone"], answer: 1, explanation: "The Macintosh popularised the mouse-driven graphical interface for everyday users." },
            ]}
          />
        </div>
        <div className="mt-5">
          <Callout title="Remember" tone="violet">
            Each generation did not erase the previous one. Today you still use CLI tools (terminals), GUIs (desktops), touch (phones), voice (speakers) and AI assistants together.
          </Callout>
        </div>
      </Section>

    </>
  );
}
