"use client";

import { motion } from "framer-motion";
import { Play, Clock } from "lucide-react";

const videos = [
  {
    title: "Getting Started",
    desc: "Install, set up your first hotkey, and make your first transcription in under 2 minutes.",
    duration: "2:00",
    thumb: null,
  },
  {
    title: "AI Providers Setup",
    desc: "Connect OpenAI, Claude, or Gemini with your API keys and switch between them.",
    duration: "3:30",
    thumb: null,
  },
  {
    title: "Stealth Mode Deep Dive",
    desc: "How capture protection works, system tray access, and when to use it.",
    duration: "4:15",
    thumb: null,
  },
  {
    title: "Screenshot Analysis",
    desc: "Capture your screen, specific windows, or drag-and-drop images for AI analysis.",
    duration: "2:45",
    thumb: null,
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Learn in <span className="gradient-text">minutes</span>
          </h2>
          <p className="text-muted max-w-md mx-auto">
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
              className="group rounded-2xl overflow-hidden bg-card border border-border hover:border-accent/30 transition-all duration-300"
            >
              {/* Video placeholder */}
              <div className="relative aspect-video bg-zinc-900 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
                <div className="w-14 h-14 rounded-full glass flex items-center justify-center group-hover:bg-accent/20 transition-all group-hover:scale-110">
                  <Play size={22} className="text-accent ml-1" />
                </div>
                <div className="absolute bottom-3 right-3 flex items-center gap-1 text-xs text-muted bg-black/60 px-2 py-1 rounded-md">
                  <Clock size={12} />
                  {v.duration}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-semibold mb-1 group-hover:text-accent transition-colors">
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
