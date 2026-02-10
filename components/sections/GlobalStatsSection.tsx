const stats = [
  { value: "20+", label: "Countries", note: "+5 This Year" },
  { value: "24/7", label: "Global", note: "Always-on coverage" },
  { value: "240+", label: "Projects Delivered", note: "+20% Growth YoY" },
  { value: "40+", label: "Industries Expertise", note: "Deep domain teams" }
];

export function GlobalStatsSection() {
  return (
    <section className="section-padding">
      <div className="container-max space-y-10">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
            Global Impact
          </p>
          <h2 className="text-3xl font-display text-ink">
            Global Scale. Local Expertise. Proven Results.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-ink/10 bg-white/90 p-6"
            >
              <p className="text-3xl font-display text-ink">{stat.value}</p>
              <p className="mt-2 text-sm text-ink/70">{stat.label}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-ink/40">
                {stat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
