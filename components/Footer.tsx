import { Globe, Mail, X, Zap } from "lucide-react";
import { site } from "@/lib/site";

const columns = [
  {
    heading: "Product",
    links: ["Activation", "Churn radar", "Journeys", "Revenue ledger"],
  },
  {
    heading: "Company",
    links: ["About", "Careers", "Blog", "Press kit"],
  },
  {
    heading: "Legal",
    links: ["Privacy", "Terms", "Security", "Status"],
  },
];

const socials = [
  { label: "X (Twitter)", href: "https://twitter.com/zappifyhq", Icon: X },
  { label: `Email ${site.name}`, href: `mailto:${site.email}`, Icon: Mail },
  { label: "Website", href: site.url, Icon: Globe },
  { label: "Early access console", href: "/early-access", Icon: Zap },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a href="#main" className="text-2xl font-extrabold tracking-tight text-slate-900">
              Zappify<span className="text-[#0088FF]">.</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              The customer activation engine for modern SaaS. Signal in,
              revenue out — on autopilot.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noreferrer"}
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-[#0088FF] hover:text-[#0088FF]"
                >
                  <Icon className="size-4.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <div key={col.heading}>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#waitlist"
                        className="text-sm text-slate-600 transition-colors hover:text-[#0088FF]"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 sm:flex-row">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} {site.name} Labs. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">
            Built for teams who ship revenue, not tickets.
          </p>
        </div>
      </div>
    </footer>
  );
}
