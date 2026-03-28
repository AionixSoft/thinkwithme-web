"use client";

import { motion } from "framer-motion";
import { Check, X, Sparkles, ArrowRight } from "lucide-react";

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
      <div className="section-divider mb-32" />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-accent/8 blur-[200px] pointer-events-none"
      />

      <div className="relative mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-5">Pricing</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            Simple, <span className="gradient-text">honest pricing</span>
          </h2>
          <p className="text-muted max-w-md mx-auto text-lg leading-relaxed">
            Start free. Upgrade when you need AI power.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl p-8 bg-card border border-white/[0.06] hover:border-white/[0.1] transition-all duration-500"
          >
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-1">Free</h3>
              <p className="text-sm text-muted mb-6">Perfect for trying things out</p>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tight">$0</span>
                <span className="text-muted text-sm">/ forever</span>
              </div>
            </div>

            <a
              href="#"
              className="group block w-full text-center py-3.5 rounded-xl border border-white/[0.1] hover:border-accent/40 text-sm font-semibold transition-all duration-300 hover:bg-white/[0.03] flex items-center justify-center gap-2"
            >
              Download Free
              <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </a>

            <ul className="mt-8 space-y-4">
              {planFeatures.map((f) => (
                <li key={f.name} className="flex items-center gap-3 text-sm">
                  {f.free ? (
                    <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center">
                      <Check size={12} className="text-emerald-400" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 rounded-full bg-white/[0.03] flex items-center justify-center">
                      <X size={12} className="text-zinc-700" />
                    </div>
                  )}
                  <span className={f.free ? "text-foreground/90" : "text-zinc-600"}>
                    {f.name}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="relative rounded-2xl p-8 animated-border bg-card glow"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-accent/[0.06] via-transparent to-transparent pointer-events-none" />

            <div className="relative mb-8">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="text-xl font-bold">Pro</h3>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-accent/20 text-accent-light border border-accent/20">
                  <Sparkles size={10} />
                  Popular
                </span>
              </div>
              <p className="text-sm text-muted mb-6">Full power, all features unlocked</p>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tight gradient-text">$9.99</span>
                <span className="text-muted text-sm">/ month</span>
              </div>
              <p className="text-xs text-muted/70 mt-2">or $89.99/year — save 25%</p>
            </div>

            <a
              href="#"
              className="group relative block w-full text-center py-3.5 rounded-xl bg-gradient-to-r from-accent to-violet-600 hover:from-accent-light hover:to-violet-500 text-white text-sm font-bold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-accent/25 flex items-center justify-center gap-2"
            >
              Start Pro Trial
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            <ul className="relative mt-8 space-y-4">
              {planFeatures.map((f) => (
                <li key={f.name} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center">
                    <Check size={12} className="text-emerald-400" />
                  </div>
                  <span className="text-foreground/90">{f.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
