"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Copy, Loader } from "lucide-react";
import {
  getJoinedSnapshot,
  persistJoined,
  subscribeJoined,
  type Joined,
} from "@/lib/waitlistStore";

type Size = "md" | "lg";

interface WaitlistFormProps {
  size?: Size;
  id: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function WaitlistForm({ size = "md", id }: WaitlistFormProps) {
  const reduceMotion = useReducedMotion();
  const inputId = useMemo(() => `${id}-email`, [id]);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const joined = useSyncExternalStore(subscribeJoined, getJoinedSnapshot, () => null);

  const lg = size === "lg";

  const copyCode = useCallback(async () => {
    if (!joined?.code) return;
    try {
      await navigator.clipboard.writeText(joined.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  }, [joined]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (submitting || joined) return;

      const value = email.trim();
      if (!EMAIL_RE.test(value)) {
        setError("That email doesn't look right — mind checking it?");
        return;
      }

      setError(null);
      setSubmitting(true);

      try {
        const ref = new URLSearchParams(window.location.search).get("ref");
        const res = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: value,
            referralCode: ref ? ref.toUpperCase() : undefined,
          }),
        });
        const data:
          | { success?: boolean; message?: string; email?: string; position?: number; code?: string }
          | null = await res.json().catch(() => null);

        if (!res.ok || !data?.success) {
          throw new Error(data?.message ?? "Request failed");
        }

        const next: Joined = {
          email: data.email ?? value,
          position: typeof data.position === "number" ? data.position : 0,
          code: data.code,
        };
        persistJoined(next);
        setEmail(next.email);
      } catch {
        setError("Couldn't reach the list right now — mind trying again in a moment?");
      } finally {
        setSubmitting(false);
      }
    },
    [email, joined, submitting]
  );

  return (
    <div className="w-full">
      <AnimatePresence mode="wait" initial={false}>
        {joined ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            role="status"
            className={`rounded-2xl border border-emerald-200 bg-emerald-50 px-5 text-left ${
              lg ? "py-5" : "py-4"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                <Check className="size-4" strokeWidth={3} aria-hidden="true" />
              </span>
              <div>
                <p className={`font-semibold text-emerald-900 ${lg ? "text-base" : "text-sm"}`}>
                  You&apos;re on the list
                </p>
                <p className={`text-emerald-700 ${lg ? "text-sm" : "text-xs"}`}>
                  {joined.position > 0
                    ? `#${joined.position.toLocaleString("en-US")} in line — invite sent to ${joined.email}`
                    : `Invite sent to ${joined.email}`}
                </p>
              </div>
            </div>

            {joined.code && (
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-emerald-200/70 pt-3">
                <span className="font-mono text-xs font-bold tracking-wide text-emerald-900">
                  {joined.code}
                </span>
                <button
                  type="button"
                  onClick={copyCode}
                  aria-label="Copy access code"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-emerald-200 bg-white px-2 py-1 text-[11px] font-medium text-emerald-700 transition-colors hover:border-emerald-400"
                >
                  {copied ? (
                    <>
                      <Check className="size-3" aria-hidden="true" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" aria-hidden="true" /> Copy
                    </>
                  )}
                </button>
                <Link
                  href="/early-access"
                  className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 underline-offset-4 hover:underline"
                >
                  Open your console
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={false}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            noValidate
            className="w-full"
          >
            <div
              className={`flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_10px_40px_-18px_rgba(15,23,42,0.25)] transition-shadow focus-within:border-[#0088FF] focus-within:shadow-[0_0_0_3px_rgba(0,136,255,0.15)] sm:flex-row sm:items-center ${
                lg ? "sm:p-2.5" : ""
              }`}
            >
              <label htmlFor={inputId} className="sr-only">
                Work email
              </label>
              <input
                id={inputId}
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                aria-label="Work email"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${inputId}-error` : undefined}
                disabled={submitting}
                className={`w-full flex-1 bg-transparent px-4 text-slate-900 outline-none placeholder:text-slate-400 disabled:opacity-60 ${
                  lg ? "py-3 text-base" : "py-2.5 text-sm"
                }`}
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                disabled={submitting}
                className={`bg-core-gradient inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 font-semibold text-white shadow-[0_12px_28px_-10px_rgba(255,120,0,0.55)] transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70 ${
                  lg ? "py-3.5 text-base" : "py-2.5 text-sm"
                }`}
              >
                {submitting ? (
                  <>
                    <Loader className="size-4 animate-spin" aria-hidden="true" />
                    Joining…
                  </>
                ) : (
                  <>
                    Join the waitlist
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </>
                )}
              </motion.button>
            </div>
            <p
              id={`${inputId}-error`}
              role="alert"
              className={`text-sm text-red-600 ${error ? "mt-2" : ""}`}
            >
              {error ?? ""}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
