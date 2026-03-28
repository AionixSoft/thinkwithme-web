"use client";

import { motion } from "framer-motion";
import { Check, X, Sparkles } from "lucide-react";

interface PlanFeature {
  name: string;
  free: boolean;
  pro: boolean;
}

const planFeatures: PlanFeature[] = [
  { name: "Voice transcription", free: true, pro: true },
  { name: "Clipboard auto-paste", free: true, pro: true },
  { name: "Custom hotkeys", free: true, pro: true },
  { name: "AI answers (OpenAI, Claude, Gemini)", free: false, pro: true },
  { name: "Screenshot & window capture", free: false, pro: true },
  { name: "Stealth mode", free: false, pro: true },
  { name: "Auto-send mode", free: false, pro: true },
  { name: "Chat history & export", free: false, pro: true },
  { name: "Priority support", free: false, pro: true },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-32 px-6">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-accent/8 blur-[180px] pointer-events-none"
      />

      <div className="relative mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Simple, <span className="gradient-text">honest pricing</span>
          </h2>
          <p className="text-muted max-w-md mx-auto text-lg">
            Start free. Upgrade when you need AI power.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Free */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl p-8 bg-card border border-border hover:border-zinc-700 transition-all duration-500"
          >
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-1">Free</h3>
              <p className="text-sm text-muted mb-6">
                Perfect for trying things out
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tight">$0</span>
                <span className="text-muted text-sm">/ forever</span>
              </div>
            </div>

            <a
              href="#"
              className="block w-full text-center py-3.5 rounded-xl border border-border hover:border-accent/40 text-sm font-medium transition-all duration-300 hover:bg-card-hover"
            >
              Download Free
            </a>

            <ul className="mt-8 space-y-3.5">
              {planFeatures.map((f) => (
                <li key={f.name} className="flex items-center gap-3 text-sm">
                  {f.free ? (
                    <Check size={16} className="text-emerald-400 shrink-0" />
                  ) : (
                    <X size={16} className="text-zinc-700 shrink-0" />
                  )}
                  <span className={f.free ? "text-foreground" : "text-zinc-700"}>
                    {f.name}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Pro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative rounded-2xl p-8 gradient-border bg-card glow"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-accent/[0.04] to-transparent pointer-events-none" />

            <div className="relative mb-8">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="text-xl font-semibold">Pro</h3>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent/20 text-accent">
                  <Sparkles size={10} />
                  Popular
                </span>
              </div>
              <p className="text-sm text-muted mb-6">
                Full power, all features unlocked
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tight">$9.99</span>
                <span className="text-muted text-sm">/ month</span>
              </div>
              <p className="text-xs text-muted mt-2">or $89.99/year (save 25%)</p>
            </div>

            <a
              href="#"
              className="relative block w-full text-center py-3.5 rounded-xl bg-accent hover:bg-accent-light text-white text-sm font-medium transition-all duration-300 hover:scale-[1.01]"
            >
              Start Pro Trial
            </a>

            <ul className="relative mt-8 space-y-3.5">
              {planFeatures.map((f) => (
                <li key={f.name} className="flex items-center gap-3 text-sm">
                  <Check size={16} className="text-emerald-400 shrink-0" />
                  <span className="text-foreground">{f.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
