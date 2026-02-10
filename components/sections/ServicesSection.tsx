const services = [
  "Strategy & Digital Transformation",
  "Application Services",
  "Cloud Services",
  "Data, Analytics & Artificial Intelligence",
  "Sustainability & Esg Technology"
];

export function ServicesSection() {
  return (
    <section className="section-padding">
      <div className="container-max space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
              Services
            </p>
            <h2 className="text-3xl font-display text-ink">Our Services</h2>
            <p className="max-w-2xl text-sm text-ink/70">
              Our offerings are designed to drive meaningful outcomes, enhance
              customer experiences, and revolutionize industries with efficiency
              and speed.
            </p>
          </div>
          <span className="text-xs uppercase tracking-[0.3em] text-ink/60">
            View all
          </span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-2xl border border-ink/10 bg-white/90 px-5 py-4 text-sm text-ink"
            >
              {service}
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
