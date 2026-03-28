"use client";

import { motion } from "framer-motion";

const releases = [
  {
    version: "1.2.0",
    date: "Mar 27, 2026",
    tag: "Latest",
    changes: [
      "Fixed stealth mode handle recreation bug — no more unnecessary window rebuilds",
      "Window always hidden from taskbar, accessible via system tray only",
      "Improved SetWindowDisplayAffinity handling for cleaner capture protection",
    ],
  },
  {
    version: "1.1.0",
    date: "Mar 25, 2026",
    tag: null,
    changes: [
      "Added responsive scroll layout with minimum height fallback",
      "Auto-growing compose textarea with improved UX",
      "Screenshot and window capture analysis with drag-and-drop support",
    ],
  },
  {
    version: "1.0.0",
    date: "Mar 20, 2026",
    tag: null,
    changes: [
      "Initial release with voice transcription and AI multi-provider support",
      "Stealth mode with screen capture protection",
      "Customizable hotkeys and always-on-top mode",
      "Markdown rendering and chat export (MD/JSON/TXT)",
    ],
  },
];

export default function Changelog() {
  return (
    <section id="changelog" className="relative py-32 px-6">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4 font-medium">Changelog</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-5 tracking-tight">
            What&apos;s <span className="gradient-text">new</span>
          </h2>
          <p className="text-muted max-w-md mx-auto text-lg leading-relaxed">
            We ship fast. Here&apos;s what changed recently.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-accent/40 via-accent/10 to-transparent" />

          <div className="space-y-14">
            {releases.map((r, i) => (
              <motion.div
                key={r.version}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative pl-12"
              >
                <div className="absolute left-2 top-1.5 w-3.5 h-3.5 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-accent" />
                </div>

                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="font-mono text-sm font-bold text-foreground">v{r.version}</span>
                  {r.tag && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/20">
                      {r.tag}
                    </span>
                  )}
                  <span className="text-xs text-muted/60">{r.date}</span>
                </div>

                <ul className="space-y-2.5">
                  {r.changes.map((c, j) => (
                    <li key={j} className="text-[13px] text-muted leading-relaxed flex gap-3">
                      <span className="text-accent/50 mt-px shrink-0">&bull;</span>
                      {c}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
