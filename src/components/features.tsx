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
    span: "sm:col-span-1",
  },
  {
    icon: EyeOff,
    title: "Stealth Mode",
    desc: "Invisible to screen capture and recording. Hidden from taskbar. Tray-only access.",
    span: "sm:col-span-1",
  },
  {
    icon: Camera,
    title: "Screenshot Analysis",
    desc: "Capture your screen or any window and send it to AI for instant analysis. Supports drag-and-drop images directly into the chat.",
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
    desc: "Transcriptions go straight to AI, or compose first.",
  },
  {
    icon: Monitor,
    title: "Always On Top",
    desc: "Pinned above everything with adjustable opacity.",
  },
  {
    icon: Eye,
    title: "Modern Dashboard",
    desc: "Markdown rendering, chat history, export to MD/JSON.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-32 px-6">
      <div className="absolute inset-0 dot-grid opacity-20" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Everything you need,
            <br />
            <span className="gradient-text">nothing you don&apos;t</span>
          </h2>
          <p className="text-muted max-w-lg mx-auto text-lg">
            Built for power users who value speed, privacy, and simplicity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`group relative rounded-2xl p-6 bg-card border border-border overflow-hidden
                hover:border-accent/40 transition-all duration-500 ${f.span || ""}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -bottom-16 -right-16 w-40 h-40 rounded-full bg-accent/[0.06] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10">
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                  <f.icon size={20} className="text-accent" />
                </div>
                <h3 className="font-semibold text-[15px] mb-2 group-hover:text-accent-light transition-colors duration-300">
                  {f.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
