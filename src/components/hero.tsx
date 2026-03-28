"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background orbs */}
      <div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-accent/20 blur-[120px]"
        style={{ animation: "pulse-slow 8s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-blue-500/15 blur-[100px]"
        style={{ animation: "pulse-slow 10s ease-in-out infinite 2s" }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs text-muted mb-8">
            <Sparkles size={14} className="text-accent" />
            AI-Powered Voice Assistant for Windows
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
        >
          Your voice,
          <br />
          <span className="gradient-text">amplified by AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10"
        >
          Speak naturally. Get instant transcription and AI-powered answers
          from OpenAI, Claude, or Gemini — all from a single hotkey. Invisible
          to screen capture when you need it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#pricing"
            className="px-8 py-3.5 rounded-xl bg-accent hover:bg-accent-light text-white font-medium transition-all glow hover:scale-[1.02]"
          >
            Start Free
          </a>
          <a
            href="#features"
            className="px-8 py-3.5 rounded-xl glass text-foreground font-medium hover:bg-card-hover transition-all"
          >
            See Features
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20"
        >
          <a href="#features" className="inline-block text-muted hover:text-foreground transition-colors">
            <ArrowDown size={20} style={{ animation: "float 3s ease-in-out infinite" }} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
