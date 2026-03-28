"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-20" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-accent/15 blur-[180px] pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
          Ready to <span className="gradient-text">think faster</span>?
        </h2>
        <p className="text-muted text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Download ThinkWithMe and start using your voice to get AI-powered
          answers in seconds. Free to try, no account required.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className="group px-8 py-4 rounded-xl bg-accent hover:bg-accent-light text-white font-medium transition-all duration-300 glow hover:scale-[1.03] flex items-center gap-2"
          >
            Get Started Free
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://github.com/AionixSoft/ThinkWithMe"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-xl glass text-foreground font-medium hover:bg-card-hover transition-all duration-300"
          >
            View on GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}
