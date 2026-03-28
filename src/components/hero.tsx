"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Mic, Brain, Shield, ChevronRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

function AppMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1.2, delay: 0.5, ease }}
      className="relative mx-auto mt-20 max-w-2xl"
      style={{ perspective: "1200px" }}
    >
      <div className="absolute -inset-12 rounded-3xl bg-accent/10 blur-[80px]" />
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-accent/30 via-accent/5 to-transparent" />

      <div className="relative rounded-2xl bg-[#0c0c14] border border-white/[0.08] overflow-hidden shadow-2xl shadow-black/40">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <span className="text-[11px] text-muted ml-2 font-mono">Think With Me</span>
          <div className="ml-auto flex items-center gap-1.5">
            <Shield size={11} className="text-emerald-400" />
            <span className="text-[10px] text-emerald-400 font-medium">Stealth</span>
          </div>
        </div>

        <div className="p-6 space-y-5 font-mono text-sm">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.7, ease }}
            className="flex gap-3"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center shrink-0 mt-0.5 animate-pulse-glow">
              <Mic size={15} className="text-accent-light" />
            </div>
            <div className="rounded-xl bg-gradient-to-r from-accent/[0.08] to-transparent border border-accent/15 px-4 py-3">
              <p className="text-[10px] text-accent-light/60 mb-1 uppercase tracking-wider">You (voice)</p>
              <p className="text-foreground text-[13px]">How do I center a div in CSS?</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.8, duration: 0.7, ease }}
            className="flex gap-3"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500/30 to-blue-500/10 flex items-center justify-center shrink-0 mt-0.5">
              <Brain size={15} className="text-blue-400" />
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-4 py-3 flex-1">
              <p className="text-[10px] text-blue-400/60 mb-1 uppercase tracking-wider">Claude 3.5 Sonnet</p>
              <p className="text-foreground/90 text-[13px] leading-relaxed">
                Use <code className="px-1.5 py-0.5 rounded-md bg-accent/15 text-accent-bright text-xs font-semibold">display: flex</code> with{" "}
                <code className="px-1.5 py-0.5 rounded-md bg-accent/15 text-accent-bright text-xs font-semibold">justify-content: center</code>{" "}
                and{" "}
                <code className="px-1.5 py-0.5 rounded-md bg-accent/15 text-accent-bright text-xs font-semibold">align-items: center</code>{" "}
                on the parent.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 0.6 }}
            className="flex items-center gap-3 text-[11px] text-muted pt-3 border-t border-white/[0.05]"
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400/80">Ready</span>
            </span>
            <span className="text-white/10">|</span>
            <span>47 tokens</span>
            <span className="ml-auto text-accent/40 font-sans text-[10px] flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white/[0.05] text-[9px]">Ctrl</kbd>
              +
              <kbd className="px-1.5 py-0.5 rounded bg-white/[0.05] text-[9px]">Space</kbd>
            </span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16 pb-8">
      <div className="absolute inset-0 dot-grid opacity-25" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-background)_75%)]" />

      <div
        className="absolute top-0 left-1/3 w-[800px] h-[600px] rounded-full bg-violet-600/15 blur-[160px]"
        style={{ animation: "pulse-slow 8s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-0 right-1/3 w-[600px] h-[500px] rounded-full bg-blue-600/10 blur-[140px]"
        style={{ animation: "pulse-slow 10s ease-in-out infinite 2s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-pink-600/5 blur-[120px]"
        style={{ animation: "pulse-slow 12s ease-in-out infinite 4s" }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease }}
        >
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full glass text-xs text-muted mb-10 group cursor-default hover:border-accent/30 transition-colors duration-500">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            AI-Powered Voice Assistant for Windows
            <ChevronRight size={12} className="text-accent/50 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-[-0.04em] leading-[1.05] mb-8"
        >
          Your voice,
          <br />
          <span className="gradient-text">amplified by AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="text-base md:text-lg text-muted max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Speak naturally. Get instant transcription and AI-powered answers
          from OpenAI, Claude, or Gemini — all from a single hotkey.{" "}
          <span className="text-foreground/80">Invisible to screen capture</span> when you need it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#pricing"
            className="group relative px-8 py-4 rounded-2xl bg-gradient-to-b from-accent to-violet-700 text-white font-semibold transition-all duration-300 glow hover:scale-[1.04] hover:shadow-[0_0_120px_-20px_rgba(124,58,237,0.5)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start Free
              <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
            </span>
          </a>
          <a
            href="#features"
            className="group px-8 py-4 rounded-2xl glass text-foreground font-medium hover:bg-white/[0.06] transition-all duration-300 flex items-center gap-2"
          >
            See Features
            <ChevronRight size={16} className="text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all duration-300" />
          </a>
        </motion.div>

        <AppMockup />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1, delay: 3 }}
          className="mt-16"
        >
          <a href="#features" className="inline-block text-muted/30 hover:text-accent/50 transition-colors duration-500">
            <ArrowDown size={18} style={{ animation: "float 3s ease-in-out infinite" }} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
