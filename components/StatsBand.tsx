"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

interface Stat {
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  accent?: "tech" | "core";
}

const stats: Stat[] = [
  { value: 12400, suffix: "+", label: "revenue operators on the waitlist" },
  { value: 38, suffix: "%", label: "avg. expansion revenue lift", accent: "core" },
  { value: 3.1, decimals: 1, suffix: "×", label: "faster time-to-activation" },
  { value: 40, suffix: "+", label: "native integrations", accent: "tech" },
];

function Counter({ stat }: { stat: Stat }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [counted, setCounted] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    let raf = 0;
    const start = performance.now();
    const duration = 1400;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCounted(stat.value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduceMotion, stat.value]);

  const display = reduceMotion ? stat.value : counted;
  const formatted = display.toLocaleString("en-US", {
    maximumFractionDigits: stat.decimals ?? 0,
  });

  return (
    <span ref={ref}>
      {formatted}
      <span
        className={
          stat.accent === "core" ? "text-[#FF7902]" : "text-[#0088FF]"
        }
      >
        {stat.suffix}
      </span>
    </span>
  );
}

export default function StatsBand() {
  return (
    <section aria-label="Zappify by the numbers" className="border-b border-slate-100 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
              className="border-l-2 border-slate-100 pl-5"
            >
              <dd className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold tracking-tight text-slate-900">
                <Counter stat={stat} />
              </dd>
              <dt className="mt-2 text-sm leading-snug text-slate-500">
                {stat.label}
              </dt>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
