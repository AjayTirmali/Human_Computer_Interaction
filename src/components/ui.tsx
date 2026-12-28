"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  number,
  title,
  icon: Icon,
  children,
}: {
  id?: string;
  number?: string;
  title: string;
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <Reveal className="mt-10">
      <section id={id} className="scroll-mt-24">
        <div className="mb-5 flex items-center gap-3">
          {Icon && (
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-md shadow-violet-500/25">
              <Icon size={20} />
            </div>
          )}
          <div>
            {number && <p className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">{number}</p>}
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">{title}</h2>
          </div>
        </div>
        {children}
      </section>
    </Reveal>
  );
}

export function Callout({
  title,
  children,
  tone = "blue",
}: {
  title?: string;
  children: ReactNode;
  tone?: "blue" | "violet" | "amber" | "green";
}) {
  const tones: Record<string, string> = {
    blue: "border-blue-300 bg-blue-50 text-blue-950 dark:border-blue-500/40 dark:bg-blue-500/10 dark:text-blue-100",
    violet: "border-violet-300 bg-violet-50 text-violet-950 dark:border-violet-500/40 dark:bg-violet-500/10 dark:text-violet-100",
    amber: "border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-100",
    green: "border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-100",
  };
  return (
    <div className={`rounded-2xl border-l-4 border p-4 text-sm leading-relaxed sm:p-5 ${tones[tone]}`}>
      {title && <p className="mb-1 font-bold">{title}</p>}
      {children}
    </div>
  );
}

export function ProgressBar({ value, className = "" }: { value: number; className?: string }) {
  return (
    <div className={`h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 ${className}`}>
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500"
        initial={{ width: 0 }}
        animate={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
}

export function Stat({ label, value, icon: Icon }: { label: string; value: string | number; icon: LucideIcon }) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
        <Icon size={22} />
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      </div>
    </div>
  );
}
