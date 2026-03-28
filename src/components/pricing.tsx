"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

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
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-accent/10 blur-[150px] pointer-events-none"
      />

      <div className="relative mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Simple, <span className="gradient-text">honest pricing</span>
          </h2>
          <p className="text-muted max-w-md mx-auto">
            Start free. Upgrade when you need AI power.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Free */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl p-8 bg-card border border-border"
          >
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-1">Free</h3>
              <p className="text-sm text-muted mb-6">
                Perfect for trying things out
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-muted text-sm">/ forever</span>
              </div>
            </div>

            <a
              href="#"
              className="block w-full text-center py-3 rounded-xl border border-border hover:border-accent/40 text-sm font-medium transition-all hover:bg-card-hover"
            >
              Download Free
            </a>

            <ul className="mt-8 space-y-3">
              {planFeatures.map((f) => (
                <li key={f.name} className="flex items-center gap-3 text-sm">
                  {f.free ? (
                    <Check size={16} className="text-emerald-400 shrink-0" />
                  ) : (
                    <X size={16} className="text-zinc-600 shrink-0" />
                  )}
                  <span className={f.free ? "text-foreground" : "text-zinc-600"}>
                    {f.name}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Pro */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl p-8 gradient-border bg-card glow"
          >
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="text-xl font-semibold">Pro</h3>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/20 text-accent">
                  Popular
                </span>
              </div>
              <p className="text-sm text-muted mb-6">
                Full power, all features unlocked
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">$9.99</span>
                <span className="text-muted text-sm">/ month</span>
              </div>
              <p className="text-xs text-muted mt-1">or $89.99/year (save 25%)</p>
            </div>

            <a
              href="#"
              className="block w-full text-center py-3 rounded-xl bg-accent hover:bg-accent-light text-white text-sm font-medium transition-all hover:scale-[1.01]"
            >
              Start Pro Trial
            </a>

            <ul className="mt-8 space-y-3">
              {planFeatures.map((f) => (
                <li key={f.name} className="flex items-center gap-3 text-sm">
                  <Check
                    size={16}
                    className={
                      f.pro ? "text-emerald-400 shrink-0" : "text-zinc-600 shrink-0"
                    }
                  />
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
