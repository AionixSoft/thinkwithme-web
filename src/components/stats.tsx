"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect } from "react";
import { Cpu, Clock, Lock, ShieldOff } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: LucideIcon;
}

const stats: Stat[] = [
  { value: 3, suffix: "", label: "AI Providers", icon: Cpu },
  { value: 50, suffix: "ms", label: "Avg Latency", icon: Clock },
  { value: 100, suffix: "%", label: "Private", icon: Lock },
  { value: 0, suffix: "", label: "Telemetry", icon: ShieldOff },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) => Math.round(v));

  useEffect(() => {
    if (inView) {
      animate(motionValue, value, { duration: 2, ease: [0.16, 1, 0.3, 1] });
    }
  }, [inView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${v}${suffix}`;
    });
    return unsubscribe;
  }, [rounded, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="relative py-16 px-6">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-2xl glass p-1 glow-subtle"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.05]">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="text-center py-8 px-4 group"
              >
                <s.icon size={18} className="mx-auto mb-3 text-accent/50 group-hover:text-accent transition-colors duration-500" />
                <div className="text-3xl md:text-4xl font-bold mb-1.5 gradient-text">
                  <AnimatedNumber value={s.value} suffix={s.suffix} />
                </div>
                <p className="text-xs md:text-sm text-muted">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
