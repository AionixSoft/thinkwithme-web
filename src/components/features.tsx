"use client";

import { motion } from "framer-motion";
import {
  Mic,
  Brain,
  EyeOff,
  Camera,
  Keyboard,
  Zap,
  Monitor,
  Eye,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
  span?: string;
  gradient: string;
}

const features: Feature[] = [
  {
    icon: Mic,
    title: "Voice Transcription",
    desc: "Press a hotkey, speak, release. Your words are instantly transcribed using Whisper and pasted wherever your cursor is.",
    span: "sm:col-span-2",
    gradient: "from-violet-500/20 to-transparent",
  },
  {
    icon: Brain,
    title: "Multi-Provider AI",
    desc: "OpenAI, Claude, or Gemini. Switch on the fly. Your keys, your choice.",
    gradient: "from-blue-500/20 to-transparent",
  },
  {
    icon: EyeOff,
    title: "Stealth Mode",
    desc: "Invisible to screen capture. Hidden from taskbar. Tray-only access.",
    gradient: "from-emerald-500/20 to-transparent",
  },
  {
    icon: Camera,
    title: "Screenshot Analysis",
    desc: "Capture any window and send it to AI for instant visual analysis. Supports drag-and-drop.",
    span: "sm:col-span-2",
    gradient: "from-amber-500/20 to-transparent",
  },
  {
    icon: Keyboard,
    title: "Hotkey Driven",
    desc: "Fully customizable. Hold to record, release to transcribe.",
    gradient: "from-pink-500/20 to-transparent",
  },
  {
    icon: Zap,
    title: "Auto-Send",
    desc: "Transcriptions go straight to AI, or compose first.",
    gradient: "from-cyan-500/20 to-transparent",
  },
  {
    icon: Monitor,
    title: "Always On Top",
    desc: "Pinned above everything with adjustable opacity.",
    gradient: "from-orange-500/20 to-transparent",
  },
  {
    icon: Eye,
    title: "Modern Dashboard",
    desc: "Markdown rendering, chat history, export to MD/JSON.",
    gradient: "from-rose-500/20 to-transparent",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-32 px-6">
      <div className="section-divider mb-32" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-5"
          >
            Features
          </motion.p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight leading-tight">
            Everything you need,
            <br />
            <span className="gradient-text">nothing you don&apos;t</span>
          </h2>
          <p className="text-muted max-w-lg mx-auto text-lg leading-relaxed">
            Built for power users who value speed, privacy, and simplicity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className={`group relative rounded-2xl p-6 bg-card border border-white/[0.05]
                overflow-hidden transition-all duration-500 hover:border-accent/30
                hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5 ${f.span || ""}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              <div className="absolute -bottom-20 -right-20 w-48 h-48 rounded-full bg-accent/[0.04] blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center mb-5 group-hover:bg-accent/15 group-hover:border-accent/25 group-hover:scale-110 transition-all duration-500">
                  <f.icon size={22} className="text-muted group-hover:text-accent-light transition-colors duration-500" />
                </div>
                <h3 className="font-semibold text-base mb-2 tracking-tight group-hover:text-white transition-colors duration-300">
                  {f.title}
                </h3>
                <p className="text-[13px] text-muted leading-relaxed group-hover:text-muted transition-colors duration-300">
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
