"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Mic, Brain, Shield } from "lucide-react";

const ease = [0.25, 0.4, 0.25, 1] as const;

function AppMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.6, ease }}
      className="relative mx-auto mt-20 max-w-2xl"
    >
      <div className="absolute -inset-8 rounded-3xl bg-accent/8 blur-3xl" />
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-accent/20 via-accent/5 to-transparent" />

      <div className="relative rounded-2xl bg-[#0c0c12] border border-white/[0.06] overflow-hidden noise">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.04] bg-white/[0.02]">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
          </div>
          <span className="text-[11px] text-muted ml-2 font-mono">Think With Me</span>
          <div className="ml-auto flex items-center gap-1.5">
            <Shield size={11} className="text-emerald-400" />
            <span className="text-[10px] text-emerald-400 font-medium">Stealth</span>
          </div>
        </div>

        {/* Chat content */}
        <div className="p-5 space-y-4 font-mono text-sm">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.6, ease }}
            className="flex gap-3"
          >
            <div className="w-7 h-7 rounded-lg bg-accent/15 flex items-center justify-center shrink-0 mt-0.5">
              <Mic size={14} className="text-accent" />
            </div>
            <div className="rounded-xl bg-accent/[0.06] border border-accent/10 px-4 py-2.5">
              <p className="text-[10px] text-muted/70 mb-0.5">You (voice)</p>
              <p className="text-foreground text-[13px]">How do I center a div in CSS?</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.7, duration: 0.6, ease }}
            className="flex gap-3"
          >
            <div className="w-7 h-7 rounded-lg bg-blue-500/15 flex items-center justify-center shrink-0 mt-0.5">
              <Brain size={14} className="text-blue-400" />
            </div>
            <div className="rounded-xl bg-white/[0.02] border border-white/[0.05] px-4 py-2.5 flex-1">
              <p className="text-[10px] text-muted/70 mb-0.5">Claude 3.5 Sonnet</p>
              <p className="text-foreground/90 text-[13px] leading-relaxed">
                Use <code className="px-1.5 py-0.5 rounded bg-accent/10 text-accent-light text-xs">display: flex</code> with{" "}
                <code className="px-1.5 py-0.5 rounded bg-accent/10 text-accent-light text-xs">justify-content: center</code>{" "}
                and{" "}
                <code className="px-1.5 py-0.5 rounded bg-accent/10 text-accent-light text-xs">align-items: center</code>{" "}
                on the parent.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.5 }}
            className="flex items-center gap-3 text-[11px] text-muted pt-2 border-t border-white/[0.04]"
          >
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Ready
            </span>
            <span className="text-white/10">|</span>
            <span>Tokens: 47</span>
            <span className="ml-auto text-accent/50 font-sans">Ctrl + Space to record</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16 pb-8">
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      <div
        className="absolute top-10 left-1/4 w-[600px] h-[600px] rounded-full bg-accent/12 blur-[160px]"
        style={{ animation: "pulse-slow 10s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-10 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/8 blur-[140px]"
        style={{ animation: "pulse-slow 12s ease-in-out infinite 3s" }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass text-xs text-muted/80 mb-10">
            <Sparkles size={13} className="text-accent" />
            AI-Powered Voice Assistant for Windows
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.03em] leading-[1.05] mb-7"
        >
          Your voice,
          <br />
          <span className="gradient-text">amplified by AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="text-base md:text-lg text-muted max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Speak naturally. Get instant transcription and AI-powered answers
          from OpenAI, Claude, or Gemini — all from a single hotkey. Invisible
          to screen capture when you need it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#pricing"
            className="group relative px-8 py-4 rounded-xl bg-accent hover:bg-accent-light text-white font-medium transition-all duration-300 glow hover:scale-[1.03]"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              Start Free
              <span className="inline-block group-hover:translate-x-0.5 transition-transform">&rarr;</span>
            </span>
          </a>
          <a
            href="#features"
            className="px-8 py-4 rounded-xl glass text-foreground font-medium hover:bg-white/[0.04] transition-all duration-300"
          >
            See Features
          </a>
        </motion.div>

        <AppMockup />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="mt-16"
        >
          <a href="#features" className="inline-block text-muted/40 hover:text-muted transition-colors">
            <ArrowDown size={18} style={{ animation: "float 3s ease-in-out infinite" }} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
