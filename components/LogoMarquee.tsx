const brands = [
  "Nimbus",
  "Aptos",
  "Cadence",
  "Loomwave",
  "Fathom",
  "Meridian",
  "Structur",
  "Quantel",
  "Halcyon",
  "Vantage",
];

export default function LogoMarquee() {
  const track = [...brands, ...brands];

  return (
    <section aria-label="Trusted by teams" className="border-y border-slate-100 bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
          Revenue teams at fast-moving companies ship with Zappify
        </p>
        <div className="marquee-track mask-fade-x mt-7 overflow-hidden">
          <div className="animate-marquee flex w-max items-center gap-14">
            {track.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="whitespace-nowrap text-lg font-bold tracking-tight text-slate-300 transition-colors hover:text-slate-500"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
