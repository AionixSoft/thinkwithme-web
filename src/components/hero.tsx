"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Mic, Brain, Shield } from "lucide-react";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] as const },
});

function AppMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
      className="relative mx-auto mt-16 max-w-2xl"
    >
      <div className="absolute -inset-4 rounded-3xl bg-accent/5 blur-2xl" />
      <div className="relative rounded-2xl gradient-border bg-card overflow-hidden glow">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          </div>
          <span className="text-[11px] text-muted ml-2 font-mono">
            Think With Me
          </span>
          <div className="ml-auto flex items-center gap-1.5">
            <Shield size={11} className="text-emerald-400" />
            <span className="text-[10px] text-emerald-400 font-medium">
              Stealth
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 font-mono text-sm">
          {/* User question */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0, duration: 0.5 }}
            className="flex gap-3"
          >
            <div className="w-7 h-7 rounded-lg bg-accent/15 flex items-center justify-center shrink-0 mt-0.5">
              <Mic size={14} className="text-accent" />
            </div>
            <div className="rounded-xl bg-accent/8 border border-accent/15 px-4 py-2.5">
              <p className="text-xs text-muted mb-1">You (voice)</p>
              <p className="text-foreground text-[13px]">
                How do I center a div in CSS?
              </p>
            </div>
          </motion.div>

          {/* AI answer */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            className="flex gap-3"
          >
            <div className="w-7 h-7 rounded-lg bg-blue-500/15 flex items-center justify-center shrink-0 mt-0.5">
              <Brain size={14} className="text-blue-400" />
            </div>
            <div className="rounded-xl bg-zinc-900/80 border border-border px-4 py-2.5 flex-1">
              <p className="text-xs text-muted mb-1">Claude 3.5 Sonnet</p>
              <p className="text-foreground/90 text-[13px] leading-relaxed">
                Use <code className="px-1.5 py-0.5 rounded bg-zinc-800 text-accent-light text-xs">display: flex</code> with{" "}
                <code className="px-1.5 py-0.5 rounded bg-zinc-800 text-accent-light text-xs">
                  justify-content: center
                </code>{" "}
                and{" "}
                <code className="px-1.5 py-0.5 rounded bg-zinc-800 text-accent-light text-xs">
                  align-items: center
                </code>{" "}
                on the parent.
              </p>
            </div>
          </motion.div>

          {/* Status bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.4 }}
            className="flex items-center gap-3 text-[11px] text-muted pt-1 border-t border-border/50"
          >
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Ready
            </span>
            <span>·</span>
            <span>Tokens: 47</span>
            <span className="ml-auto text-accent/60">⌘ + Space to record</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Grid background */}
      <div className="absolute inset-0 dot-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

      {/* Orbs */}
      <div
        className="absolute top-20 -left-40 w-[500px] h-[500px] rounded-full bg-accent/15 blur-[140px]"
        style={{ animation: "pulse-slow 10s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-20 -right-40 w-[400px] h-[400px] rounded-full bg-blue-600/10 blur-[120px]"
        style={{ animation: "pulse-slow 12s ease-in-out infinite 3s" }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div {...fade(0)}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs text-muted mb-8">
            <Sparkles size={14} className="text-accent" />
            AI-Powered Voice Assistant for Windows
          </div>
        </motion.div>

        <motion.h1
          {...fade(0.1)}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
        >
          Your voice,
          <br />
          <span className="gradient-text">amplified by AI</span>
        </motion.h1>

        <motion.p
          {...fade(0.2)}
          className="text-base md:text-lg text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Speak naturally. Get instant transcription and AI-powered answers
          from OpenAI, Claude, or Gemini — all from a single hotkey. Invisible
          to screen capture when you need it.
        </motion.p>

        <motion.div
          {...fade(0.3)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#pricing"
            className="group px-8 py-3.5 rounded-xl bg-accent hover:bg-accent-light text-white font-medium transition-all duration-300 glow hover:scale-[1.03]"
          >
            Start Free
            <span className="inline-block ml-1 group-hover:translate-x-0.5 transition-transform">&rarr;</span>
          </a>
          <a
            href="#features"
            className="px-8 py-3.5 rounded-xl glass text-foreground font-medium hover:bg-card-hover transition-all duration-300"
          >
            See Features
          </a>
        </motion.div>

        <AppMockup />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-14"
        >
          <a
            href="#features"
            className="inline-block text-muted hover:text-foreground transition-colors"
          >
            <ArrowDown
              size={18}
              style={{ animation: "float 3s ease-in-out infinite" }}
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
