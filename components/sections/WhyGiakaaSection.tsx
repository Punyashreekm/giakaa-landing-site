const pillars = [
  {
    title: "Built for the AI Era",
    description:
      "Unlike legacy firms retrofitting AI into outdated methodologies, Giakaa was purpose-built with artificial intelligence at our core. Every solution leverages AI, machine learning, and intelligent automation to deliver adaptive systems that learn and improve over time."
  },
  {
    title: "Rapid, High-Impact Delivery",
    description:
      "We combine agile methodologies, pre-built AI accelerators, and modern engineering practices to deliver production-ready solutions 3-5x faster than traditional consultancies without compromising quality, security, or scalability."
  },
  {
    title: "ROI-Focused Results",
    description:
      "Every engagement is designed with clear KPIs and success metrics. We focus relentlessly on outcomes that matter: revenue growth, cost reduction, operational efficiency, customer satisfaction, and competitive differentiation."
  }
];

export function WhyGiakaaSection() {
  return (
    <section className="section-padding bg-white/60">
      <div className="container-max space-y-10">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
            Why Giakaa
          </p>
          <h2 className="text-3xl font-display text-ink">
            The intelligent partner for your digital transformation
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-3xl border border-ink/10 bg-sand/80 p-6"
            >
              <h3 className="text-xl font-display text-ink">{pillar.title}</h3>
              <p className="mt-4 text-sm text-ink/70">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
