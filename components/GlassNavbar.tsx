"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Zap } from "lucide-react";
import { navLinks } from "@/lib/site";

export default function GlassNavbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 12);
  });

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Main"
          className={`mt-4 flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? "border border-slate-200/80 bg-white/80 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.25)] backdrop-blur-md"
              : "border border-transparent bg-transparent"
          }`}
        >
          <a
            href="#main"
            className="flex items-center gap-2.5"
            aria-label="Zappify home"
          >
            <span className="bg-core-gradient flex size-8 items-center justify-center rounded-lg text-white">
              <Zap className="size-4.5" strokeWidth={2.6} aria-hidden="true" />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              Zappify<span className="text-[#0088FF]">.</span>
            </span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100/80 hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
          </div>

          <motion.a
            href="#waitlist"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-core-gradient inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(255,120,0,0.6)]"
          >
            Join waitlist
          </motion.a>
        </nav>
      </div>
    </header>
  );
}
