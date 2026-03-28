"use client";

import { motion } from "framer-motion";
import { Play, Clock, BookOpen, Settings, Shield, Image } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Video {
  title: string;
  desc: string;
  duration: string;
  icon: LucideIcon;
  gradient: string;
}

const videos: Video[] = [
  {
    title: "Getting Started",
    desc: "Install, set up your first hotkey, and make your first transcription in under 2 minutes.",
    duration: "2:00",
    icon: BookOpen,
    gradient: "from-violet-600/20 via-purple-600/10 to-transparent",
  },
  {
    title: "AI Providers Setup",
    desc: "Connect OpenAI, Claude, or Gemini with your API keys and switch between them.",
    duration: "3:30",
    icon: Settings,
    gradient: "from-blue-600/20 via-indigo-600/10 to-transparent",
  },
  {
    title: "Stealth Mode Deep Dive",
    desc: "How capture protection works, system tray access, and when to use it.",
    duration: "4:15",
    icon: Shield,
    gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
  },
  {
    title: "Screenshot Analysis",
    desc: "Capture your screen, specific windows, or drag-and-drop images for AI analysis.",
    duration: "2:45",
    icon: Image,
    gradient: "from-amber-600/20 via-orange-600/10 to-transparent",
  },
];

export default function Tutorials() {
  return (
    <section id="tutorials" className="relative py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Learn in <span className="gradient-text">minutes</span>
          </h2>
          <p className="text-muted max-w-md mx-auto text-lg">
            Short, focused guides to get the most out of ThinkWithMe.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {videos.map((v, i) => (
            <motion.a
              key={v.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-card border border-border hover:border-accent/30 transition-all duration-500"
            >
              <div className={`relative aspect-video flex items-center justify-center bg-gradient-to-br ${v.gradient}`}>
                <div className="absolute inset-0 dot-grid opacity-30" />

                <v.icon
                  size={48}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/[0.04]"
                  strokeWidth={1}
                />

                <div className="relative w-16 h-16 rounded-full glass flex items-center justify-center group-hover:scale-110 group-hover:bg-accent/20 transition-all duration-500">
                  <Play size={24} className="text-accent ml-1" />
                </div>

                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-xs text-muted glass px-2.5 py-1 rounded-lg">
                  <Clock size={11} />
                  {v.duration}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-semibold mb-1 group-hover:text-accent transition-colors duration-300">
                  {v.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
