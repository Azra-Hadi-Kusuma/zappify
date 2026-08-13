"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Blocks,
  ChartLine,
  Radar,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Eyebrow from "./Eyebrow";
import { EASE } from "@/lib/motion";

interface CardProps {
  icon: LucideIcon;
  title: string;
  body: string;
  className?: string;
  delay?: number;
  children?: React.ReactNode;
}

function Card({
  icon: Icon,
  title,
  body,
  className = "",
  delay = 0,
  children,
}: CardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      whileHover={{ y: reduceMotion ? 0 : -6 }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 transition-colors duration-300 hover:border-[#0088FF] ${className}`}
    >
      <span className="mb-5 inline-flex size-11 items-center justify-center rounded-xl bg-[#0088FF]/10 transition-transform duration-300 group-hover:-translate-y-1">
        <Icon className="size-5 text-[#0088FF]" aria-hidden="true" />
      </span>
      <h3 className="text-lg font-bold tracking-tight text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
      {children}
    </motion.div>
  );
}

const bars = [34, 58, 42, 76, 52, 88, 64, 96, 70, 100, 82, 60];

function SignalMock() {
  return (
    <div className="mt-6 flex-1" aria-hidden="true">
      <div className="flex h-36 items-end gap-1.5">
        {bars.map((h, i) => (
          <div
            key={i}
            className={`flex-1 rounded-t-md ${
              i === 7 ? "bg-core-gradient" : "bg-[#0088FF]/25"
            }`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className="mt-4 space-y-2">
        {[
          { name: "Acme Core", score: "98", tone: "text-slate-900" },
          { name: "Northwind Labs", score: "91", tone: "text-slate-900" },
          { name: "Harbor & Co", score: "87", tone: "text-slate-900" },
        ].map((row) => (
          <div
            key={row.name}
            className="flex items-center justify-between border-t border-slate-100 pt-2 text-xs"
          >
            <span className={`font-medium ${row.tone}`}>{row.name}</span>
            <span className="font-mono font-semibold text-[#0088FF]">
              {row.score}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChurnRing() {
  return (
    <div className="mt-6 flex items-center justify-center" aria-hidden="true">
      <div
        className="relative flex size-32 items-center justify-center rounded-full"
        style={{
          background:
            "conic-gradient(#0088FF 0deg 262deg, #ff7902 262deg 270deg, #e2e8f0 270deg 360deg)",
        }}
      >
        <div className="flex size-24 flex-col items-center justify-center rounded-full bg-white">
          <span className="font-mono text-xl font-bold text-slate-900">3%</span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
            at risk
          </span>
        </div>
      </div>
    </div>
  );
}

function JourneyMock() {
  const steps = ["Signup", "Activate", "Expand"];
  return (
    <div className="mt-6 flex items-center justify-between" aria-hidden="true">
      {steps.map((s, i) => (
        <div key={s} className="flex flex-1 items-center last:flex-none">
          <div className="flex flex-col items-center gap-1.5">
            <span className="flex size-9 items-center justify-center rounded-lg border border-[#0088FF]/30 bg-[#0088FF]/5 text-xs font-semibold text-[#0088FF]">
              {i + 1}
            </span>
            <span className="text-[11px] font-medium text-slate-500">{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div className="mx-2 mb-5 h-px flex-1 bg-slate-200" />
          )}
        </div>
      ))}
    </div>
  );
}

function RevenueLine() {
  return (
    <svg
      viewBox="0 0 200 64"
      className="mt-6 h-24 w-full"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="revArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0088FF" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0088FF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0,52 C20,50 30,42 45,44 C60,46 70,28 90,30 C110,32 120,18 140,20 C160,22 170,10 200,8 L200,64 L0,64 Z"
        fill="url(#revArea)"
      />
      <path
        d="M0,52 C20,50 30,42 45,44 C60,46 70,28 90,30 C110,32 120,18 140,20 C160,22 170,10 200,8"
        fill="none"
        stroke="#0088FF"
        strokeWidth="2.5"
      />
      <circle cx="170" cy="10" r="4" fill="#ff7902" />
    </svg>
  );
}

const integrations = ["Stripe", "Segment", "HubSpot", "Slack", "Snowflake"];

export default function BentoFeatures() {
  return (
    <section id="product" className="bg-mist scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Eyebrow>The platform</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.5rem,4vw,2.5rem)] font-semibold tracking-tight text-slate-900">
            Every account that matters, ranked in one place.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Zappify scores every customer on activation health and revenue
            potential — so your team works the accounts that actually move
            growth, not the ones that just log in.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card
            icon={Activity}
            title="Every signal, ranked"
            body="Product events, billing, and support feeds fuse into one priority queue. Your next 100 expansion opportunities are already scored."
            className="md:col-span-2 lg:col-span-2 lg:row-span-2"
            delay={0}
          >
            <SignalMock />
          </Card>

          <Card
            icon={Radar}
            title="Churn radar"
            body="At-risk accounts surface days — not quarters — in advance."
            delay={0.06}
          >
            <ChurnRing />
          </Card>

          <Card
            icon={Workflow}
            title="Lifecycle automation"
            body="Ship lifecycle journeys from a canvas. No engineering queue."
            delay={0.12}
          >
            <JourneyMock />
          </Card>

          <Card
            icon={ChartLine}
            title="Revenue intelligence"
            body="Every dollar attributed to the play that actually earned it."
            delay={0.18}
          >
            <RevenueLine />
          </Card>

          <Card
            icon={Blocks}
            title="Works where your stack lives"
            body="Drop Zappify next to the tools you already run."
            delay={0.24}
          >
            <div className="mt-6 flex flex-wrap gap-2" aria-hidden="true">
              {integrations.map((name) => (
                <span
                  key={name}
                  className="rounded-full border border-slate-200 bg-mist px-3 py-1 text-[11px] font-medium text-slate-600"
                >
                  {name}
                </span>
              ))}
            </div>
          </Card>

          <Card
            icon={ShieldCheck}
            title="Enterprise-grade by default"
            body="SSO/SAML, SOC 2 Type II, EU data residency, and role-based access — ready on day one."
            className="md:col-span-2 lg:col-span-2"
            delay={0.3}
          >
            <div className="mt-6 flex flex-wrap gap-2" aria-hidden="true">
              {["SSO / SAML", "SOC 2 Type II", "GDPR", "EU residency"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#0088FF]/25 bg-[#0088FF]/5 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0088FF]"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
