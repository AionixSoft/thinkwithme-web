"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="section-divider mb-32" />

      <div className="absolute inset-0 dot-grid opacity-15" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-accent/12 blur-[200px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-blue-600/8 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-pink-600/5 blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-violet-700 flex items-center justify-center mx-auto mb-8 glow animate-pulse-glow"
        >
          <Download size={28} className="text-white" />
        </motion.div>

        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-7 tracking-tight">
          Ready to{" "}
          <span className="gradient-text">think faster</span>?
        </h2>
        <p className="text-muted text-lg max-w-xl mx-auto mb-12 leading-relaxed">
          Download ThinkWithMe and start using your voice to get AI-powered
          answers in seconds. Free to try, no account required.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className="group px-10 py-4 rounded-2xl bg-gradient-to-b from-accent to-violet-700 text-white font-semibold transition-all duration-300 glow hover:scale-[1.04] hover:shadow-[0_0_120px_-20px_rgba(124,58,237,0.5)] flex items-center gap-2"
          >
            Get Started Free
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <a
            href="https://github.com/AionixSoft/ThinkWithMe"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-10 py-4 rounded-2xl glass text-foreground font-medium hover:bg-white/[0.06] transition-all duration-300 flex items-center gap-2"
          >
            View on GitHub
            <ArrowRight size={16} className="text-muted group-hover:text-accent group-hover:translate-x-1 transition-all duration-300" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
