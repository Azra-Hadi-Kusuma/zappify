export interface Joined {
  email: string;
  position: number;
  code?: string;
}

export const STORAGE_KEY_JOINED = "zappify:waitlist:joined";
export const STORAGE_KEY_CODE = "zappify:waitlist:code";

// ---- External store over localStorage (hydration-safe, no sync setState) ----

let cachedJoined: Joined | null = null;
let cachedCode: string | null = null;
const joinedListeners = new Set<() => void>();
const codeListeners = new Set<() => void>();

function parseJoined(raw: string | null): Joined | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      typeof (parsed as Joined).email === "string" &&
      typeof (parsed as Joined).position === "number"
    ) {
      return parsed as Joined;
    }
  } catch {
    /* ignore corrupt value */
  }
  return null;
}

export function loadJoined(): Joined | null {
  if (typeof window === "undefined") return null;
  try {
    return parseJoined(window.localStorage.getItem(STORAGE_KEY_JOINED));
  } catch {
    return null;
  }
}

export function loadCode(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY_CODE);
  } catch {
    return null;
  }
}

function getJoinedSnapshot(): Joined | null {
  const parsed = loadJoined();
  if (
    parsed &&
    cachedJoined &&
    cachedJoined.email === parsed.email &&
    cachedJoined.position === parsed.position &&
    cachedJoined.code === parsed.code
  ) {
    return cachedJoined;
  }
  cachedJoined = parsed;
  return parsed;
}

function getCodeSnapshot(): string | null {
  const parsed = loadCode();
  if (parsed && cachedCode === parsed) return cachedCode;
  cachedCode = parsed;
  return parsed;
}

function subscribeJoined(cb: () => void): () => void {
  joinedListeners.add(cb);
  return () => {
    joinedListeners.delete(cb);
  };
}

function subscribeCode(cb: () => void): () => void {
  codeListeners.add(cb);
  return () => {
    codeListeners.delete(cb);
  };
}

export function notifyJoined() {
  cachedJoined = null;
  joinedListeners.forEach((cb) => cb());
}

export function notifyCode() {
  cachedCode = null;
  codeListeners.forEach((cb) => cb());
}

export { subscribeJoined, getJoinedSnapshot, subscribeCode, getCodeSnapshot };

export function persistJoined(joined: Joined) {
  try {
    window.localStorage.setItem(STORAGE_KEY_JOINED, JSON.stringify(joined));
  } catch {
    /* ignore */
  }
  if (joined.code) {
    try {
      window.localStorage.setItem(STORAGE_KEY_CODE, joined.code);
    } catch {
      /* ignore */
    }
  }
  notifyJoined();
  if (joined.code) notifyCode();
}

export function persistCode(code: string) {
  try {
    window.localStorage.setItem(STORAGE_KEY_CODE, code);
  } catch {
    /* ignore */
  }
  notifyCode();
}
