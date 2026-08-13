import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import WaitlistForm from "./WaitlistForm";

export default function FrictionlessWaitlist() {
  return (
    <section
      id="waitlist"
      className="relative isolate scroll-mt-24 overflow-hidden bg-white"
      aria-label="Join the waitlist"
    >
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="bg-glow-tech absolute -bottom-48 left-1/2 -z-10 h-[640px] w-[900px] -translate-x-1/2"
        aria-hidden="true"
      />

      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6 lg:px-8">
        <Reveal>
          <Eyebrow>Early access</Eyebrow>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 className="text-balance mt-6 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.02] tracking-tighter text-slate-900">
            Be first in line<span className="text-[#0088FF]">.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            We&apos;re shipping invites in waves. Join now, skip the line, and
            lock in founder perks — extended trial, priority onboarding, and a
            say in what ships next.
          </p>
        </Reveal>

        <Reveal delay={0.18} className="mt-10 w-full max-w-xl">
          <WaitlistForm id="waitlist" size="lg" />
        </Reveal>

        <Reveal delay={0.24}>
          <p className="mt-6 text-sm text-slate-400">
            No spam. One email when your seat is ready.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
