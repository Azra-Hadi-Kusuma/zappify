"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, TrendingDown, TrendingUp, Blocks } from "lucide-react";
import Eyebrow from "./Eyebrow";
import WaitlistForm from "./WaitlistForm";
import { EASE } from "@/lib/motion";

const Hero3DScene = dynamic(() => import("./three/Hero3DScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" aria-hidden="true" />,
});

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

const trust = [
  { label: "SOC 2 Type II", Icon: ShieldCheck },
  { label: "40+ integrations", Icon: Blocks },
];

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  const floatChip = (y: number) => ({
    y: reduceMotion ? 0 : [0, y, 0],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const },
  });

  return (
    <section
      className="relative isolate overflow-hidden bg-white"
      aria-label="Zappify hero"
    >
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="bg-glow-tech absolute -top-40 right-[-10%] -z-10 h-[560px] w-[560px]"
        aria-hidden="true"
      />

      <div className="mx-auto grid min-h-[90vh] max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-20 pt-32 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-36">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 max-w-xl"
        >
          <motion.div variants={item}>
            <Eyebrow>Customer activation engine</Eyebrow>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-balance mt-6 text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[0.98] tracking-tighter text-slate-900"
          >
            Signal in.
            <br />
            <span className="text-[#0088FF]">Revenue</span> out.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-lg leading-relaxed text-slate-600"
          >
            Zappify fuses product usage, billing, and support signals into one
            activation engine — then runs the lifecycle plays that turn warm
            accounts into paying ones. No SQL. No guessing.
          </motion.p>

          <motion.div variants={item} className="mt-8 max-w-md">
            <WaitlistForm id="hero" size="md" />
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-2.5" aria-hidden="true">
              {["AK", "RS", "JM", "TL"].map((ini, i) => (
                <span
                  key={ini}
                  className={`flex size-9 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white ${
                    i % 2 === 0 ? "bg-core-gradient" : "bg-[#0088FF]"
                  }`}
                >
                  {ini}
                </span>
              ))}
            </div>
            <p className="text-sm text-slate-500">
              Join <span className="font-semibold text-slate-900">12,400+</span>{" "}
              revenue operators
            </p>
          </motion.div>

          <motion.ul variants={item} className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {trust.map(({ label, Icon }) => (
              <li
                key={label}
                className="flex items-center gap-1.5 text-xs font-medium text-slate-500"
              >
                <Icon className="size-3.5 text-[#0088FF]" aria-hidden="true" />
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="relative h-[400px] sm:h-[480px] lg:h-[600px]"
          aria-hidden="true"
        >
          <div className="absolute inset-0">
            <Hero3DScene />
          </div>

          <motion.div
            animate={floatChip(-10)}
            className="absolute left-2 top-8 flex items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white/85 px-3.5 py-2.5 shadow-[0_16px_40px_-20px_rgba(15,23,42,0.4)] backdrop-blur-md lg:left-0"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <TrendingDown className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-slate-900">Churn risk</p>
              <p className="text-[11px] text-emerald-600">↓ 22% this quarter</p>
            </div>
          </motion.div>

          <motion.div
            animate={floatChip(12)}
            className="absolute bottom-10 right-2 flex items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white/85 px-3.5 py-2.5 shadow-[0_16px_40px_-20px_rgba(15,23,42,0.4)] backdrop-blur-md lg:right-0"
          >
            <span className="bg-core-gradient flex size-8 items-center justify-center rounded-lg text-white">
              <TrendingUp className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-slate-900">Expansion MRR</p>
              <p className="text-[11px] text-[#FF7902]">+38% on autopilot</p>
            </div>
          </motion.div>

          <motion.div
            animate={floatChip(-8)}
            className="absolute right-8 top-1/3 hidden rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-2.5 shadow-[0_16px_40px_-20px_rgba(15,23,42,0.4)] backdrop-blur-md sm:block lg:right-4"
          >
            <p className="font-mono text-lg font-bold text-[#0088FF]">92</p>
            <p className="text-[11px] font-medium text-slate-500">
              Avg. activation score
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
