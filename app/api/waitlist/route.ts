import { promises as fs } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

const waitlistSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(320),
  referralCode: z.string().trim().toUpperCase().regex(/^ZAP-[A-Z2-9]{4}-[A-Z2-9]{4}$/).optional(),
});

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "waitlist.json");

type Entry = {
  email: string;
  code: string;
  referrals: number;
  priority: number;
  referredBy?: string;
  createdAt: string;
};

// ---- Access code: ZAP-XXXX-XXXX, unambiguous alphabet ----
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeCode(): string {
  const bytes = randomBytes(8);
  let s = "";
  for (let i = 0; i < 8; i++) s += ALPHABET[bytes[i] % ALPHABET.length];
  return `ZAP-${s.slice(0, 4)}-${s.slice(4)}`;
}

// Backfill fields on legacy rows (added before codes/referrals existed).
function ensureFields(entries: Entry[]): boolean {
  let changed = false;
  for (const e of entries) {
    if (!e.code) {
      e.code = makeCode();
      changed = true;
    }
    if (typeof e.referrals !== "number") {
      e.referrals = 0;
      changed = true;
    }
    if (typeof e.priority !== "number") {
      e.priority = 0;
      changed = true;
    }
    if (!e.createdAt) {
      e.createdAt = new Date().toISOString();
      changed = true;
    }
  }
  return changed;
}

async function readEntries(): Promise<Entry[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && Array.isArray((parsed as { entries?: unknown }).entries)) {
      const entries = (parsed as { entries: Entry[] }).entries;
      if (ensureFields(entries)) await writeEntries(entries);
      return entries;
    }
    return [];
  } catch {
    return [];
  }
}

async function writeEntries(entries: Entry[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify({ entries }, null, 2), "utf-8");
}

function rank(entries: Entry[], email: string): number | null {
  const sorted = [...entries].sort(
    (a, b) => b.priority - a.priority || a.createdAt.localeCompare(b.createdAt)
  );
  const idx = sorted.findIndex((e) => e.email === email);
  return idx === -1 ? null : idx + 1;
}

// Naive in-memory per-IP rate limit (swap for Redis in production).
const hits = new Map<string, number[]>();

function rateLimited(ip: string, limit = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

async function sendConfirmation(email: string, code: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM ?? "Zappify <waitlist@zappify.dev>",
      to: [email],
      subject: "You're in — your Zappify access code",
      text: `Hi,\n\nYour seat is reserved. Here's your early-access code:\n\n${code}\n\nOpen your console at https://zappify.dev/early-access and refer friends to move up the line.\n\n— Zappify`,
    }),
  });
  if (!res.ok) throw new Error(`Resend error ${res.status}`);
}

function applyReferral(entries: Entry[], referralCode: string | undefined, selfEmail: string) {
  if (!referralCode) return;
  const referrer = entries.find((e) => e.code.toUpperCase() === referralCode);
  if (!referrer || referrer.email === selfEmail) return;
  referrer.referrals += 1;
  referrer.priority += 1;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { success: false, message: "Whoa — slow down a sec. Try again shortly." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "We couldn't read your request." },
      { status: 400 }
    );
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: "That email doesn't look right — mind checking it?" },
      { status: 422 }
    );
  }

  const { email, referralCode } = parsed.data;
  const entries = await readEntries();
  const existingIndex = entries.findIndex((e) => e.email === email);

  if (existingIndex !== -1) {
    const existing = entries[existingIndex];
    if (!existing.referredBy && referralCode) {
      applyReferral(entries, referralCode, email);
      existing.referredBy = referralCode;
      await writeEntries(entries);
    }
    return NextResponse.json(
      {
        success: true,
        already: true,
        position: rank(entries, email),
        email,
        code: existing.code,
        referrals: existing.referrals,
      },
      { status: 200 }
    );
  }

  const code = await (async () => {
    for (let attempt = 0; attempt < 10; attempt++) {
      const candidate = makeCode();
      if (!entries.some((e) => e.code.toUpperCase() === candidate)) return candidate;
    }
    throw new Error("Access code space exhausted");
  })();

  const entry: Entry = {
    email,
    code,
    referrals: 0,
    priority: 0,
    createdAt: new Date().toISOString(),
  };

  if (referralCode) {
    applyReferral(entries, referralCode, email);
    entry.referredBy = referralCode;
  }

  entries.push(entry);
  await writeEntries(entries);

  // Confirmation email only when RESEND_API_KEY is configured — never blocks.
  if (process.env.RESEND_API_KEY) {
    try {
      await sendConfirmation(email, code);
    } catch {
      /* non-blocking */
    }
  }

  return NextResponse.json(
    {
      success: true,
      already: false,
      position: rank(entries, email),
      email,
      code,
      referrals: 0,
    },
    { status: 201 }
  );
}

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams;
  const code = search.get("code")?.trim().toUpperCase();
  const email = search.get("email")?.trim().toLowerCase();

  const entries = await readEntries();
  const entry = code
    ? entries.find((e) => e.code.toUpperCase() === code)
    : email
      ? entries.find((e) => e.email === email)
      : undefined;

  if (!entry) {
    return NextResponse.json(
      { success: false, message: "That access code wasn't found." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    entry: {
      email: entry.email,
      code: entry.code,
      referrals: entry.referrals,
      priority: entry.priority,
      joinedAt: entry.createdAt,
    },
    position: rank(entries, entry.email),
    total: entries.length,
  });
}
