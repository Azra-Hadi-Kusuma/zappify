"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ArrowRight, Check, Copy, Loader, MoveUpRight, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";
import {
  getCodeSnapshot,
  persistCode,
  subscribeCode,
} from "@/lib/waitlistStore";

interface StatusData {
  email: string;
  code: string;
  referrals: number;
  priority: number;
  joinedAt: string;
  position: number | null;
  total: number;
}

type Filter = "all" | "atRisk" | "healthy";

interface Account {
  name: string;
  plan: string;
  mrr: string;
  risk: number;
  tier: "At risk" | "Watching" | "Healthy";
  activity: string;
  play: string;
}

const ACCOUNTS: Account[] = [
  { name: "Acme Core", plan: "Scale", mrr: "$12,400", risk: 18, tier: "Healthy", activity: "Active today", play: "Cross-sell +$4k" },
  { name: "Blueridge AI", plan: "Growth", mrr: "$3,150", risk: 94, tier: "At risk", activity: "Dormant 20d", play: "Win-back offer" },
  { name: "Harbor & Co", plan: "Scale", mrr: "$9,200", risk: 41, tier: "Watching", activity: "Active 3d ago", play: "Upgrade nudge" },
  { name: "Loopstack", plan: "Start", mrr: "$890", risk: 24, tier: "Healthy", activity: "Active today", play: "Expand seats" },
  { name: "Northwind Labs", plan: "Growth", mrr: "$6,800", risk: 82, tier: "At risk", activity: "Dormant 12d", play: "Rescue sequence" },
  { name: "Peakline", plan: "Scale", mrr: "$18,300", risk: 12, tier: "Healthy", activity: "Active today", play: "Annual contract" },
];

function tierBadge(tier: Account["tier"]) {
  switch (tier) {
    case "At risk":
      return "bg-[#ff7902]/15 text-[#FF7902]";
    case "Watching":
      return "bg-amber-50 text-amber-600";
    default:
      return "bg-emerald-50 text-emerald-600";
  }
}

export default function EarlyAccess() {
  const storedCode = useSyncExternalStore(subscribeCode, getCodeSnapshot, () => null);

  const [code, setCode] = useState("");
  const [gateError, setGateError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [status, setStatus] = useState<StatusData | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);

  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Account | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [referEmail, setReferEmail] = useState("");
  const [referMsg, setReferMsg] = useState<string | null>(null);
  const [referSending, setReferSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeCode = storedCode ?? null;
  const loading = Boolean(activeCode) && !status && !statusError;

  const fetchStatus = useCallback(async (c: string) => {
    try {
      const res = await fetch(`/api/waitlist?code=${encodeURIComponent(c)}`);
      const data: { success?: boolean; message?: string; entry?: StatusData; position?: number | null; total?: number } =
        await res.json().catch(() => null);
      if (!res.ok || !data?.success || !data.entry) {
        setStatusError(data?.message ?? "That access code wasn't found.");
        setStatus(null);
        return;
      }
      setStatus({
        ...data.entry,
        position: data.position ?? null,
        total: data.total ?? 0,
      });
      setStatusError(null);
    } catch {
      setStatusError("Couldn't reach the server — try again in a moment.");
    }
  }, []);

  useEffect(() => {
    if (!activeCode) return;
    const timer = setTimeout(() => fetchStatus(activeCode), 0);
    return () => clearTimeout(timer);
  }, [activeCode, fetchStatus]);

  const unlock = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!code.trim() || checking) return;
      setChecking(true);
      setGateError(null);
      const res = await fetch(`/api/waitlist?code=${encodeURIComponent(code.trim().toUpperCase())}`)
        .then((r) => r.json())
        .catch(() => null);
      if (!res?.success || !res.entry) {
        setGateError(res?.message ?? "That access code wasn't found.");
        setChecking(false);
        return;
      }
      persistCode(code.trim().toUpperCase());
      setChecking(false);
    },
    [code, checking]
  );

  const shareLink = useMemo(
    () => (activeCode ? `${window.location.origin}/?ref=${activeCode}` : ""),
    [activeCode]
  );

  const copyShare = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  }, [shareLink]);

  const refer = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!activeCode || referSending) return;
      const value = referEmail.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setReferMsg("That email doesn't look right.");
        return;
      }
      setReferSending(true);
      setReferMsg(null);
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, referralCode: activeCode }),
      })
        .then((r) => r.json())
        .catch(() => null);
      if (!res?.success) {
        setReferMsg(res?.message ?? "Couldn't add your friend right now.");
        setReferSending(false);
        return;
      }
      setReferEmail("");
      setReferMsg(
        res.already
          ? "That email was already on the list."
          : "Friend added — you moved up the line. Keep going."
      );
      setReferSending(false);
      if (activeCode) await fetchStatus(activeCode);
    },
    [activeCode, referEmail, referSending, fetchStatus]
  );

  const filtered = useMemo(() => {
    switch (filter) {
      case "atRisk":
        return ACCOUNTS.filter((a) => a.tier === "At risk");
      case "healthy":
        return ACCOUNTS.filter((a) => a.tier === "Healthy");
      default:
        return ACCOUNTS;
    }
  }, [filter]);

  const runPlay = useCallback(
    (account: Account) => {
      setToast(`“${account.play}” queued for ${account.name} (demo)`);
      setTimeout(() => setToast(null), 2400);
    },
    []
  );

  if (!activeCode) {
    return (
      <main className="mx-auto flex min-h-[80vh] max-w-md flex-col items-center justify-center px-4 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full"
        >
          <span className="bg-core-gradient mx-auto flex size-12 items-center justify-center rounded-2xl text-white">
            <Zap className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900">
            Your early-access console
          </h1>
          <p className="mt-3 text-slate-600">
            Enter the access code you got when you joined the waitlist.
          </p>
          <form onSubmit={unlock} noValidate className="mt-8">
            <label htmlFor="access-code" className="sr-only">
              Access code
            </label>
            <input
              id="access-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="ZAP-XXXX-XXXX"
              autoComplete="off"
              spellCheck={false}
              aria-describedby={gateError ? "gate-error" : undefined}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center font-mono text-sm tracking-widest text-slate-900 shadow-sm outline-none transition-shadow placeholder:tracking-normal focus:border-[#0088FF] focus:shadow-[0_0_0_3px_rgba(0,136,255,0.15)]"
            />
            <button
              type="submit"
              disabled={checking}
              className="bg-core-gradient mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold text-white shadow-[0_12px_28px_-10px_rgba(255,120,0,0.55)] disabled:opacity-60"
            >
              {checking ? (
                <>
                  <Loader className="size-4 animate-spin" aria-hidden="true" /> Checking…
                </>
              ) : (
                <>
                  Unlock console <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </button>
            <p id="gate-error" role="alert" className={`text-sm text-red-600 ${gateError ? "mt-2" : ""}`}>
              {gateError ?? ""}
            </p>
          </form>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#0088FF]">
            Early access
          </p>
          <h1 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold tracking-tight text-slate-900">
            You&apos;re in, {status?.email?.split("@")[0] ?? "member"}.
          </h1>
          <p className="mt-3 max-w-xl text-slate-600">
            Here&apos;s your live standing, your invite code, and a taste of the
            Signal Console. Real data lands at launch — this is the demo.
          </p>

          {statusError && (
            <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {statusError}
              <button
                type="button"
                onClick={() => activeCode && fetchStatus(activeCode)}
                className="ml-2 cursor-pointer font-semibold underline underline-offset-2"
              >
                Retry
              </button>
            </div>
          )}

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">Your position</p>
              <p className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900">
                {loading ? "—" : status?.position ?? "…"}
                <span className="text-lg text-slate-400"> / {status?.total ?? "…"}</span>
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {status && status.priority > 0
                  ? `+${status.priority} from referrals`
                  : "Refer friends to move up"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">Invite code</p>
              <p className="mt-2 font-mono text-lg font-bold text-[#0088FF]">{status?.code ?? "…"}</p>
              <button
                type="button"
                onClick={copyShare}
                className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-slate-500 transition-colors hover:text-[#0088FF]"
              >
                <Copy className="size-3.5" aria-hidden="true" />
                {copied ? "Copied!" : "Copy share link"}
              </button>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">Referrals</p>
              <p className="mt-2 flex items-center gap-2 text-4xl font-extrabold tracking-tight text-slate-900">
                {status?.referrals ?? 0}
                <Users className="size-6 text-[#0088FF]" aria-hidden="true" />
              </p>
              <p className="mt-1 text-xs text-slate-500">Each friend = +1 up the line</p>
            </div>
          </div>

          <form
            onSubmit={refer}
            className="mt-4 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center"
          >
            <label htmlFor="refer-email" className="sr-only">
              Friend&apos;s email
            </label>
            <input
              id="refer-email"
              type="email"
              value={referEmail}
              onChange={(e) => setReferEmail(e.target.value)}
              placeholder="Refer a friend — friend@company.com"
              aria-label="Friend's email"
              className="w-full flex-1 bg-transparent px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={referSending}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0088FF] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {referSending ? (
                <Loader className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <>
                  Move me up <MoveUpRight className="size-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
          <p role="status" className={`text-sm ${referMsg?.includes("moved") ? "text-emerald-600" : "text-red-600"} mt-1`}>
            {referMsg ?? ""}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Share: <span className="font-mono text-slate-500">{shareLink}</span>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-1">
          <h2 className="font-semibold text-slate-900">What you get at launch</h2>
          <ul className="mt-4 space-y-3">
            {[
              "Full Signal Console access",
              "Churn radar with live health scores",
              "Journey builder (unlimited plays)",
              "Priority onboarding — skip the queue",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-xl bg-mist p-4 text-xs text-slate-500">
            Demo data shown below. Your real accounts appear the moment your
            workspace is activated.
          </div>
        </div>
      </div>

      <section className="mt-14" aria-label="Signal Console demo">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Signal Console <span className="text-xs font-medium text-slate-400">(demo)</span>
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Every account, ranked by activation health. Click a row.
            </p>
          </div>
          <div className="flex gap-1 rounded-xl border border-slate-200 bg-white p-1">
            {(
              [
                ["all", "All"],
                ["atRisk", "At risk"],
                ["healthy", "Healthy"],
              ] as [Filter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === key
                    ? "bg-slate-900 text-white"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {filtered.map((account) => (
                <li key={account.name}>
                  <button
                    type="button"
                    onClick={() => setSelected(account)}
                    aria-pressed={selected?.name === account.name}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-mist ${
                      selected?.name === account.name ? "bg-[#0088FF]/5" : ""
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-slate-900">
                        {account.name}
                      </span>
                      <span className="block text-xs text-slate-500">
                        {account.plan} · {account.mrr} · {account.activity}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${tierBadge(account.tier)}`}
                      >
                        {account.tier}
                      </span>
                      <span className="font-mono text-sm font-bold text-slate-900">
                        {account.risk}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            {selected ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">{selected.name}</h3>
                    <p className="text-xs text-slate-500">
                      {selected.plan} · {selected.mrr}
                    </p>
                  </div>
                  <span className={`rounded px-2 py-1 text-[10px] font-semibold ${tierBadge(selected.tier)}`}>
                    {selected.tier}
                  </span>
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Churn risk</span>
                    <span className="font-mono font-semibold text-slate-900">{selected.risk}/100</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${selected.risk}%` }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full ${
                        selected.risk > 75 ? "bg-core-gradient" : selected.risk > 40 ? "bg-amber-400" : "bg-[#0088FF]"
                      }`}
                    />
                  </div>
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  Last activity: <span className="text-slate-900">{selected.activity}</span>
                </p>
                <button
                  type="button"
                  onClick={() => runPlay(selected)}
                  className="bg-core-gradient mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(255,120,0,0.6)]"
                >
                  Run play <ArrowRight className="size-4" aria-hidden="true" />
                </button>
                <p className="mt-2 text-center text-[11px] text-slate-400">
                  {selected.play}
                </p>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-center text-sm text-slate-400">
                Select an account to inspect its signal.
              </div>
            )}
          </div>
        </div>
      </section>

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </main>
  );
}
