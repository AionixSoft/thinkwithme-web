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
}

const features: Feature[] = [
  {
    icon: Mic,
    title: "Voice Transcription",
    desc: "Press a hotkey, speak, release. Your words are instantly transcribed using Whisper and pasted wherever your cursor is. Zero friction.",
    span: "sm:col-span-2",
  },
  {
    icon: Brain,
    title: "Multi-Provider AI",
    desc: "OpenAI, Claude, or Gemini. Switch on the fly. Your keys, your choice.",
  },
  {
    icon: EyeOff,
    title: "Stealth Mode",
    desc: "Invisible to screen capture. Hidden from taskbar. Tray-only access.",
  },
  {
    icon: Camera,
    title: "Screenshot Analysis",
    desc: "Capture your screen or any window and send it to AI for instant visual analysis. Drag-and-drop images too.",
    span: "sm:col-span-2",
  },
  {
    icon: Keyboard,
    title: "Hotkey Driven",
    desc: "Fully customizable. Hold to record, release to transcribe.",
  },
  {
    icon: Zap,
    title: "Auto-Send",
    desc: "Transcriptions go straight to AI, or compose and edit first.",
  },
  {
    icon: Monitor,
    title: "Always On Top",
    desc: "Pinned above everything with adjustable opacity.",
  },
  {
    icon: Eye,
    title: "Modern Dashboard",
    desc: "Markdown rendering, chat history, export to MD/JSON/TXT.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-32 px-6">
      <div className="absolute inset-0 dot-grid opacity-15" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4 font-medium">Features</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-5 tracking-tight">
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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`group relative rounded-2xl p-6 bg-card border border-white/[0.04]
                card-shine noise transition-all duration-500 hover:border-accent/20
                hover:translate-y-[-2px] ${f.span || ""}`}
            >
              <div className="absolute -bottom-20 -right-20 w-48 h-48 rounded-full bg-accent/[0.03] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10">
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center mb-5 group-hover:bg-accent/10 group-hover:border-accent/20 transition-all duration-500">
                  <f.icon size={20} className="text-muted group-hover:text-accent transition-colors duration-500" />
                </div>
                <h3 className="font-semibold text-[15px] mb-2 tracking-tight">{f.title}</h3>
                <p className="text-[13px] text-muted leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
