"use client";

import { motion } from "framer-motion";
import {
  Mic,
  Brain,
  Eye,
  EyeOff,
  Camera,
  Keyboard,
  Monitor,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Mic,
    title: "Voice Transcription",
    desc: "Press a hotkey, speak, release. Your words are instantly transcribed using Whisper and pasted wherever your cursor is.",
  },
  {
    icon: Brain,
    title: "Multi-Provider AI",
    desc: "Get answers from OpenAI, Claude, or Gemini. Switch providers on the fly. Use your own API keys.",
  },
  {
    icon: EyeOff,
    title: "Stealth Mode",
    desc: "Completely invisible to screen capture and recording software. Hidden from the taskbar. Accessible only via system tray.",
  },
  {
    icon: Camera,
    title: "Screenshot Analysis",
    desc: "Capture your screen or any window and send it to AI for instant analysis. Drag and drop images too.",
  },
  {
    icon: Keyboard,
    title: "Hotkey Driven",
    desc: "Fully customizable hotkeys. Hold to record, release to transcribe. No clicking, no switching windows.",
  },
  {
    icon: Zap,
    title: "Auto-Send Mode",
    desc: "Transcriptions go straight to AI for instant answers. Or compose and edit before sending — your choice.",
  },
  {
    icon: Monitor,
    title: "Always On Top",
    desc: "Pin the window above everything. Adjustable opacity so it never blocks your work.",
  },
  {
    icon: Eye,
    title: "Modern Dashboard",
    desc: "Beautiful React-based interface with markdown rendering, chat history, and export to MD/JSON.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
};

export default function Features() {
  return (
    <section id="features" className="relative py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need,
            <span className="gradient-text"> nothing you don&apos;t</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            Designed for power users who value speed, privacy, and
            simplicity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="group rounded-2xl p-6 bg-card hover:bg-card-hover border border-border hover:border-accent/30 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <f.icon size={20} className="text-accent" />
              </div>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
