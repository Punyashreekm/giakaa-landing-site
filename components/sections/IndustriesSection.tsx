const industries = [
  "Aerospace",
  "Agriculture",
  "Automotive & Mobility",
  "Aviation",
  "Banking, Capital Markets & Finance",
  "Chemical Manufacturing",
  "Communication & Telecom",
  "Consumer Goods",
  "Dairy",
  "Defense"
];

export function IndustriesSection() {
  return (
    <section className="section-padding bg-white/60">
      <div className="container-max space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
              Industries
            </p>
            <h2 className="text-3xl font-display text-ink">Industries</h2>
            <p className="max-w-2xl text-sm text-ink/70">
              Our comprehensive experience across these sectors enables us to
              deliver tailored solutions that drive innovation and efficiency
              for our clients.
            </p>
          </div>
          <span className="text-xs uppercase tracking-[0.3em] text-ink/60">
            View all
          </span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {industries.map((industry) => (
            <div
              key={industry}
              className="rounded-2xl border border-ink/10 bg-sand/80 px-5 py-4 text-sm text-ink"
            >
              {industry}
            </div>
          ))}
        </div>
        <span className="text-xs uppercase tracking-[0.3em] text-ink/60">
          View More
        </span>
      </div>
    </section>
  );
}
