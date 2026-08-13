# Zappify — Turn product signal into booked revenue

**Zappify** is a customer activation engine for modern SaaS teams. Signal in, revenue out — on autopilot.

Landing page, waitlist with access codes + referral queue, and a live Early Access console built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **Three.js**.

## Features

- **Signal Console** — every account ranked by activation health, with live churn-risk scores
- **Churn radar** — spot accounts about to leave before they go quiet
- **Journey builder** — run unlimited plays (win-back, cross-sell, upgrade nudges) on autopilot
- **Revenue ledger** — activation revenue tracked to the dollar
- **Waitlist + referral queue** — every subscriber gets a unique access code (`ZAP-XXXX-XXXX`); each referred friend bumps them up the line
- **Early Access console** — live queue position, invite code, and referral tracking
- **3D interactive hero** — WebGL scene rendered with Three.js via React Three Fiber

## Tech stack

| Layer     | Tech                                              |
| --------- | ------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack)                |
| UI        | React 19, Tailwind CSS v4, framer-motion          |
| 3D        | Three.js, React Three Fiber, drei                 |
| Data      | JSON file storage (dev) — swap for Postgres/Supabase in prod |
| Email     | Resend (transactional, optional via `RESEND_API_KEY`) |
| Validation| Zod                                                |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables (optional)

```bash
# Enable transactional email (confirmation with access code)
RESEND_API_KEY=re_xxx
RESEND_FROM=Zappify <waitlist@zappify.dev>
```

## Scripts

```bash
npm run dev     # development server
npm run build   # production build
npm run start   # start production server
npm run lint    # ESLint
```

## Deployed

Live at: [https://zappify.vercel.app](https://zappify.vercel.app)

## License

MIT — free to use, modify, and ship.