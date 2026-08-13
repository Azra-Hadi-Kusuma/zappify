"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import Eyebrow from "./Eyebrow";
import { EASE } from "@/lib/motion";

interface Slide {
  num: string;
  title: string;
  desc: string;
  url: string;
  screen: React.ReactNode;
}

function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_80px_-40px_rgba(15,23,42,0.5)]">
      <div className="flex items-center gap-3 border-b border-slate-100 bg-mist px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="flex flex-1 items-center gap-2 truncate rounded-md bg-white px-3 py-1 text-[11px] text-slate-500 ring-1 ring-slate-200">
          <span className="size-1.5 shrink-0 rounded-full bg-[#0088FF]" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function CommandCenter() {
  return (
    <div aria-hidden="true">
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { v: "$1.24M", l: "ARR in motion", tone: "bg-core-gradient" },
          { v: "92", l: "Health avg", tone: "bg-[#0088FF]" },
          { v: "3%", l: "At risk", tone: "bg-slate-900" },
        ].map((k) => (
          <div key={k.l} className="rounded-xl border border-slate-100 p-3">
            <p className={`${k.tone} mb-1 inline-block rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-white`}>
              {k.v}
            </p>
            <p className="text-[11px] text-slate-500">{k.l}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        {[
          { a: "Acme Core", s: "Expand · Booked 14-min call", d: "4h ago" },
          { a: "Northwind Labs", s: "Upsell · Trial ended strong", d: "6h ago" },
          { a: "Harbor & Co", s: "Rescue · Risk 3% · Play sent", d: "1d ago" },
        ].map((r) => (
          <div key={r.a} className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2">
            <div>
              <p className="text-xs font-semibold text-slate-900">{r.a}</p>
              <p className="text-[11px] text-slate-500">{r.s}</p>
            </div>
            <span className="text-[10px] font-mono text-slate-400">{r.d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChurnRadar() {
  return (
    <div aria-hidden="true">
      {[
        { a: "Blueridge AI", risk: 96, label: "High" },
        { a: "Peakline", risk: 71, label: "Medium" },
        { a: "Loopstack", risk: 22, label: "Safe" },
      ].map((r) => (
        <div key={r.a} className="mb-2.5 rounded-xl border border-slate-100 p-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-900">{r.a}</p>
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                r.risk > 90
                  ? "bg-[#ff7902]/15 text-[#FF7902]"
                  : r.risk > 50
                    ? "bg-amber-50 text-amber-600"
                    : "bg-emerald-50 text-emerald-600"
              }`}
            >
              {r.label}
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${
                r.risk > 90 ? "bg-core-gradient" : r.risk > 50 ? "bg-amber-400" : "bg-[#0088FF]"
              }`}
              style={{ width: `${r.risk}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function JourneyBuilder() {
  const nodes = [
    { t: "Signup", s: "trigger" },
    { t: "Activate", s: "delay 3d", active: true },
    { t: "Expand", s: "play" },
  ];
  return (
    <div className="mt-2 flex h-32 items-center" aria-hidden="true">
      {nodes.map((n, i) => (
        <div key={n.t} className="flex flex-1 items-center last:flex-none">
          <div
            className={`flex w-full flex-col items-center gap-1.5 rounded-xl border px-4 py-3 ${
              n.active
                ? "border-[#0088FF] bg-[#0088FF]/5"
                : "border-slate-200 bg-white"
            }`}
          >
            <span className="text-xs font-semibold text-slate-900">{n.t}</span>
            <span className="font-mono text-[10px] text-slate-400">{n.s}</span>
          </div>
          {i < nodes.length - 1 && (
            <div className="mx-2 flex flex-1 items-center">
              <div className="h-px w-full border-t-2 border-dashed border-slate-300" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function RevenueLedger() {
  const rows = [
    { a: "Acme Core", play: "Activation pack", val: "+$12,400", ok: true },
    { a: "Northwind Labs", play: "Seat expansion", val: "+$4,150", ok: true },
    { a: "Harbor & Co", play: "Rescue sequence", val: "+$1,920", ok: true },
  ];
  return (
    <div aria-hidden="true">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        <span>Account</span>
        <span>Play</span>
        <span>Value</span>
      </div>
      {rows.map((r) => (
        <div key={r.a} className="flex items-center justify-between border-b border-slate-100 py-2.5 text-xs">
          <span className="font-semibold text-slate-900">{r.a}</span>
          <span className="text-slate-500">{r.play}</span>
          <span className="font-mono font-semibold text-emerald-600">{r.val}</span>
        </div>
      ))}
    </div>
  );
}

const slides: Slide[] = [
  {
    num: "01",
    title: "Command center",
    desc: "One screen for every account that matters — health, usage, and the next best action.",
    url: "app.zappify.dev/command-center",
    screen: <CommandCenter />,
  },
  {
    num: "02",
    title: "Churn radar",
    desc: "Accounts warming up to leave, flagged days — not quarters — in advance.",
    url: "app.zappify.dev/churn-radar",
    screen: <ChurnRadar />,
  },
  {
    num: "03",
    title: "Journey builder",
    desc: "Drag lifecycle plays onto a canvas. Every touchpoint is tracked and iterated.",
    url: "app.zappify.dev/journey-builder",
    screen: <JourneyBuilder />,
  },
  {
    num: "04",
    title: "Revenue ledger",
    desc: "From first signup to upsell invoice, every dollar traced to the play that earned it.",
    url: "app.zappify.dev/revenue-ledger",
    screen: <RevenueLedger />,
  },
];

type EmblaApi = ReturnType<typeof useEmblaCarousel>[1];

function useCarouselState(emblaApi: EmblaApi) {
  const snapshot = useRef({ selectedIndex: 0, count: 0 });
  const listeners = useRef<Set<() => void>>(new Set());

  const getSnapshot = useCallback(() => snapshot.current, []);

  const subscribe = useCallback((cb: () => void) => {
    listeners.current.add(cb);
    return () => {
      listeners.current.delete(cb);
    };
  }, []);

  const notify = useCallback(() => {
    snapshot.current = {
      selectedIndex: emblaApi?.selectedScrollSnap() ?? 0,
      count: emblaApi?.scrollSnapList().length ?? 0,
    };
    listeners.current.forEach((cb) => cb());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    notify();
    emblaApi.on("select", notify);
    emblaApi.on("reInit", notify);
    return () => {
      emblaApi.off("select", notify);
      emblaApi.off("reInit", notify);
    };
  }, [emblaApi, notify]);

  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export default function InteractiveTour() {
  const reduceMotion = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: false,
    containScroll: "trimSnaps",
  });
  const { selectedIndex, count } = useCarouselState(emblaApi);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  return (
    <section id="tour" className="bg-mist scroll-mt-24 overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Tour</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.5rem,4vw,2.5rem)] font-semibold tracking-tight text-slate-900">
              A tour of your future control room.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Four screens. One job: turn warm accounts into paying ones.
              Drag through the product before it even ships.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 text-xs text-slate-400 sm:flex">
              <MoveHorizontal className="size-4" aria-hidden="true" />
              Drag to explore
            </span>
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous slide"
              className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#0088FF] hover:text-[#0088FF]"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next slide"
              className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#0088FF] hover:text-[#0088FF]"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: EASE }}
        className="mt-14"
      >
        <div ref={emblaRef} className="embla__viewport">
          <div className="flex touch-pan-y">
            {slides.map((slide, i) => {
              const active = i === selectedIndex;
              return (
                <div
                  key={slide.num}
                  className="min-w-0 flex-[0_0_100%] pl-4 sm:flex-[0_0_72%] lg:flex-[0_0_58%] lg:pl-6"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${slide.num} of ${String(slides.length).padStart(2, "0")}: ${slide.title}`}
                >
                  <div
                    className={`flex h-full flex-col transition-all duration-500 ${
                      active
                        ? "scale-100 opacity-100"
                        : "scale-[0.96] opacity-40"
                    }`}
                  >
                    <BrowserFrame url={slide.url}>{slide.screen}</BrowserFrame>
                    <div className="flex items-start gap-4 px-1 pb-2 pt-6">
                      <span className="font-mono text-sm font-bold text-[#0088FF]">
                        {slide.num}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold tracking-tight text-slate-900">
                          {slide.title}
                        </h3>
                        <p className="mt-1 max-w-md text-sm leading-relaxed text-slate-600">
                          {slide.desc}
                        </p>
                      </div>
                      <ArrowUpRight className="ml-auto mt-1 size-5 shrink-0 text-slate-300" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl items-center justify-center gap-2 px-4 sm:px-6 lg:px-8">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === selectedIndex ? "true" : undefined}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                i === selectedIndex
                  ? "w-8 bg-[#0088FF]"
                  : "w-2 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
