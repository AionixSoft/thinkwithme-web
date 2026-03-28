"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect } from "react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { value: 3, suffix: "", label: "AI Providers" },
  { value: 50, suffix: "ms", label: "Avg Latency" },
  { value: 100, suffix: "%", label: "Private" },
  { value: 0, suffix: "", label: "Telemetry" },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) => Math.round(v));

  useEffect(() => {
    if (inView) {
      animate(motionValue, value, { duration: 1.5, ease: [0.25, 0.4, 0.25, 1] });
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
    <section className="relative py-20 px-6">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl glass p-1">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center py-8 px-4"
              >
                <div className="text-3xl md:text-4xl font-bold mb-1 gradient-text">
                  <AnimatedNumber value={s.value} suffix={s.suffix} />
                </div>
                <p className="text-xs md:text-sm text-muted">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
