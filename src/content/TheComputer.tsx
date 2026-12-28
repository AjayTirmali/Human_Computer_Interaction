"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor, Keyboard, MousePointer2, Volume2, HardDrive, Mic, Hand, Cpu, Watch, Tablet, Laptop, Smartphone,
  Gauge, Vibrate, Scan, Sun, Layers, Lightbulb,
} from "lucide-react";
import { Section, Callout } from "@/components/ui";
import { ClickExplore, Classifier, KnowledgeCheck, FillBlanks } from "@/components/activities";

type Part = { id: string; title: string; role: string; detail: string; cls: string; style: React.CSSProperties };

const PARTS: Part[] = [
  { id: "monitor", title: "Monitor (output)", role: "Output · Display", detail: "Shows text, images and video using millions of pixels. Its resolution, brightness and refresh rate decide how comfortable the screen is to read.", cls: "", style: { left: "24%", top: "10%" } },
  { id: "keyboard", title: "Keyboard (input)", role: "Input · Discrete", detail: "Sends one key code per press. Ideal for typing and shortcuts; the layout is learned and then used by muscle memory.", cls: "", style: { left: "18%", top: "70%" } },
  { id: "mouse", title: "Mouse (input)", role: "Input · Relative pointing", detail: "Reports how far it moved since the last reading. Used to point at icons, select and drag. Its sensitivity (DPI) affects control.", cls: "", style: { left: "58%", top: "74%" } },
  { id: "speaker", title: "Speakers (output)", role: "Output · Audio", detail: "Convert electrical signals into sound. Used for alerts, music and voice replies from assistants.", cls: "", style: { left: "6%", top: "38%" } },
  { id: "mic", title: "Microphone (input)", role: "Input · Audio", detail: "Converts sound pressure into an electrical signal. Powers voice commands, video calls and dictation.", cls: "", style: { left: "48%", top: "2%" } },
  { id: "tower", title: "CPU & storage (processing)", role: "Processing · Storage", detail: "The CPU executes instructions; RAM holds running data; the SSD keeps files when power is off. These are invisible to the user but decide speed.", cls: "", style: { left: "84%", top: "42%" } },
];

function Workstation() {
  const [sel, setSel] = useState<string>("monitor");
  const cur = PARTS.find((p) => p.id === sel) ?? PARTS[0];
  return (
    <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
      <div className="card relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-blue-50 to-violet-100 p-2 dark:from-slate-900 dark:to-indigo-950 sm:aspect-[16/11]">
        {/* Monitor */}
        <div className="absolute left-[22%] top-[6%] h-[48%] w-[50%] rounded-2xl bg-slate-800 p-2 shadow-xl">
          <div className="h-full w-full rounded-lg bg-gradient-to-br from-sky-400 via-blue-500 to-violet-600">
            <div className="m-3 h-3 w-1/2 rounded bg-white/60" />
            <div className="mx-3 h-2 w-2/3 rounded bg-white/40" />
            <div className="mx-3 mt-2 h-2 w-1/3 rounded bg-white/40" />
          </div>
        </div>
        <div className="absolute left-[46%] top-[54%] h-[6%] w-[6%] bg-slate-500" />
        <div className="absolute left-[40%] top-[59%] h-[3%] w-[20%] rounded bg-slate-600" />
        {/* Keyboard */}
        <div className="absolute left-[16%] top-[66%] h-[10%] w-[44%] rounded-lg bg-slate-700 p-1.5 shadow-lg">
          <div className="grid h-full grid-cols-10 gap-[3px]">
            {Array.from({ length: 30 }).map((_, i) => <div key={i} className="rounded-sm bg-slate-400/80" />)}
          </div>
        </div>
        {/* Mouse */}
        <div className="absolute left-[64%] top-[70%] h-[12%] w-[7%] rounded-[50%] bg-slate-600 shadow-lg" />
        {/* Speakers */}
        <div className="absolute left-[4%] top-[34%] h-[18%] w-[9%] rounded-md bg-slate-700" />
        {/* Tower */}
        <div className="absolute left-[82%] top-[30%] h-[44%] w-[13%] rounded-xl bg-slate-800 shadow-xl">
          <div className="mx-2 mt-3 h-1.5 rounded bg-blue-400" />
          <div className="mx-2 mt-2 h-1.5 rounded bg-violet-400" />
        </div>
        {/* Mic */}
        <div className="absolute left-[48%] top-[1%] h-[6%] w-[3%] rounded-full bg-slate-700" />

        {PARTS.map((p, i) => {
          const on = p.id === sel;
          return (
            <motion.button
              key={p.id}
              style={p.style}
              onClick={() => setSel(p.id)}
              animate={{ scale: on ? 1.15 : 1 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              aria-label={p.title}
            >
              <span className={`relative grid h-8 w-8 place-items-center rounded-full text-xs font-bold text-white shadow-lg ${on ? "bg-gradient-to-br from-blue-600 to-fuchsia-600" : "bg-white text-violet-700"}`}>
                {!on && <span className="absolute inset-0 animate-ping rounded-full bg-violet-400/40" />}
                <span className="relative">{i + 1}</span>
              </span>
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={cur.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="card flex flex-col justify-center p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">{cur.role}</p>
          <h3 className="mt-1 text-xl font-bold">{cur.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{cur.detail}</p>
          <p className="mt-4 text-xs text-slate-500">Click the numbered pins on the illustration to explore each component.</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Compare({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="card overflow-x-auto p-4 sm:p-5">
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead className="text-xs uppercase text-slate-500">
          <tr>{head.map((h) => <th key={h} className="pb-3 pr-3">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => <td key={c} className={`py-2.5 pr-3 align-top ${i === 0 ? "font-semibold text-violet-700 dark:text-violet-300" : ""}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function TheComputer() {
  return (
    <>
      <Section number="Overview" title="Click the computer to explore it" icon={Monitor}>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
          A computer is a loop: <b>input</b> devices send your actions in, <b>processing</b> decides what to do, <b>storage</b> keeps data, and <b>output</b> devices show results back to you.
        </p>
        <Workstation />
      </Section>

      <Section number="Classification" title="Input, output, processing or storage?" icon={Cpu}>
        <Classifier
          items={[
            { label: "Keyboard", zone: "Input" },
            { label: "Touchscreen", zone: "Input" },
            { label: "Microphone", zone: "Input" },
            { label: "Sensors", zone: "Input" },
            { label: "Speaker", zone: "Output" },
            { label: "Haptic motor", zone: "Output" },
            { label: "CPU", zone: "Processing" },
            { label: "SSD", zone: "Storage" },
          ]}
          zones={["Input", "Output", "Processing", "Storage"]}
        />
      </Section>

      <Section number="Input" title="Keyboard and mouse" icon={Keyboard}>
        <Compare
          head={["Feature", "Keyboard", "Mouse"]}
          rows={[
            ["Type of data", "Discrete symbols (keys)", "Continuous movement"],
            ["Best for", "Typing, shortcuts, text", "Pointing, selecting, dragging"],
            ["Learning effort", "High (layout must be learned)", "Low (move and click)"],
            ["Speed & precision", "Very fast for text", "Precise for targets (Fitts's Law)"],
          ]}
        />
      </Section>

      <Section number="Input" title="Touchscreens" icon={Hand}>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-5 text-sm leading-relaxed">
            <p><b>Capacitive</b> screens (phones, tablets) sense the small electrical change caused by a finger. They support multi-touch and light touches.</p>
            <p className="mt-3"><b>Resistive</b> screens (older kiosks, some ATMs) detect pressure when two layers meet. They work with a stylus or gloved hand but are less responsive.</p>
          </div>
          <div className="card p-5 text-sm leading-relaxed">
            <p>Touchscreens merge input and output on the same surface, which is <b>direct manipulation</b>: you touch what you see.</p>
            <p className="mt-3">Trade-off: fingers hide small targets and leave smudges, so buttons should be at least about 44–48 px.</p>
          </div>
        </div>
      </Section>

      <Section number="Input & Output" title="Microphones and speakers" icon={Mic}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="card p-5"><Mic className="text-blue-500" size={22} /><p className="mt-2 font-bold">Microphone</p><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Transducer: sound pressure → electrical signal → digital samples. Used by voice assistants and dictation.</p></div>
          <div className="card p-5"><Volume2 className="text-violet-500" size={22} /><p className="mt-2 font-bold">Speaker</p><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Transducer in reverse: electrical signal → sound. Audio feedback gives fast, eyes-free confirmation.</p></div>
        </div>
      </Section>

      <Section number="Sensors" title="Sensors make devices context-aware" icon={Scan}>
        <ClickExplore
          items={[
            { title: "Accelerometer", icon: Gauge, short: "Motion & tilt", detail: "Measures acceleration. Rotates the screen when you turn the phone and counts steps." },
            { title: "Gyroscope", icon: Layers, short: "Rotation", detail: "Measures angular speed. Used for games, camera stabilisation and AR tracking." },
            { title: "Ambient light", icon: Sun, short: "Brightness", detail: "Adjusts screen brightness to the room, saving battery and reducing eye strain." },
            { title: "Proximity", icon: Hand, short: "Near the face?", detail: "Turns off the screen during a call so your cheek does not press buttons." },
          ]}
        />
      </Section>

      <Section number="Output" title="Display technologies" icon={Monitor}>
        <Compare
          head={["Technology", "How it works", "Strength", "Typical use"]}
          rows={[
            ["LCD", "Backlight shines through liquid crystals", "Cheap, bright", "Monitors, budget TVs"],
            ["OLED", "Each pixel emits its own light", "Deep blacks, thin, efficient", "Premium phones, TVs"],
            ["E-ink", "Charged particles change reflectance", "Readable in sunlight, very low power", "E-readers"],
          ]}
        />
      </Section>

      <Section number="Output & Input" title="Haptic devices" icon={Vibrate}>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: "Vibration motors", d: "Phones and watches buzz to confirm actions." },
            { t: "Force feedback", d: "Game wheels and controllers push back when you turn or hit something." },
            { t: "Haptic gloves & surgery", d: "Simulate texture or resistance for training and remote surgery." },
          ].map((h) => (
            <div key={h.t} className="card p-5"><p className="font-bold">{h.t}</p><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{h.d}</p></div>
          ))}
        </div>
      </Section>

      <Section number="Platforms" title="Different computer platforms" icon={Laptop}>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">Each platform changes the interaction style. Click to compare.</p>
        <ClickExplore
          accent="from-indigo-500 to-blue-600"
          items={[
            { title: "Desktop", icon: Monitor, short: "Big screen, keyboard + mouse", detail: "Best for long documents, programming and multitasking. Precise input, large displays, but not portable." },
            { title: "Laptop", icon: Laptop, short: "Portable desktop", detail: "Keyboard, trackpad and built-in screen in one unit. Balances portability with productivity." },
            { title: "Tablet", icon: Tablet, short: "Touch first", detail: "Direct touch with a larger screen than a phone. Good for reading, sketching and media. Stylus adds precision." },
            { title: "Smartphone", icon: Smartphone, short: "Always with you", detail: "Touch, voice, camera and many sensors. Small screen means simple, focused interfaces." },
            { title: "Wearables", icon: Watch, short: "Glanceable", detail: "Smartwatches and fitness bands show tiny screens and rely on taps, crown rotation, voice and vibration." },
          ]}
        />
      </Section>

      <Section number="Check" title="Check your understanding" icon={Lightbulb}>
        <div className="space-y-5">
          <FillBlanks
            items={[
              { before: "A mouse is a", after: "pointing device because it reports movement relative to its last position.", answer: "relative" },
              { before: "The", after: "executes instructions and performs calculations.", answer: "CPU", hint: "abbreviation" },
              { before: "Sensors such as the accelerometer help a phone to", after: "its screen.", answer: "rotate", hint: "verb" },
            ]}
          />
          <KnowledgeCheck
            items={[
              { q: "Which platform is best suited for long document editing and multitasking?", options: ["Smartwatch", "Desktop", "Smartphone", "E-reader"], answer: 1, explanation: "Desktops offer large displays and precise keyboard and mouse input." },
              { q: "OLED displays are preferred in phones mainly because:", options: ["They are cheapest", "Each pixel emits its own light and blacks are true black", "They need no power", "They are not touch-enabled"], answer: 1, explanation: "OLED pixels switch off for black, giving deep contrast and better battery use with dark content." },
            ]}
          />
        </div>
        <div className="mt-5">
          <Callout title="Remember" tone="blue">
            HCI does not only care about the screen. Every input device, output device and sensor changes how easy and natural an interaction feels.
          </Callout>
        </div>
      </Section>
    </>
  );
}
