const steps = [
  {
    title: "Discover",
    copy: "Immersive brand workshops, spatial audits, and guest journey mapping."
  },
  {
    title: "Design",
    copy: "Material palettes, experiential storytelling, and iterative prototyping."
  },
  {
    title: "Deliver",
    copy: "Cross-discipline coordination, site stewardship, and handover."
  }
];

export function ProcessSection() {
  return (
    <section id="services" className="section-padding bg-white/60">
      <div className="container-max grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
            Services
          </p>
          <h2 className="text-3xl font-display text-ink">
            Full-spectrum interior design with a craft-first approach.
          </h2>
          <p className="text-sm text-ink/70">
            We collaborate with hospitality, workplace, and retail brands from
            concept through construction to deliver spaces that perform.
          </p>
          <div className="grid gap-4 rounded-3xl border border-ink/10 bg-sand/80 p-6">
            <p className="text-sm text-ink/70">
              Specialized capabilities: FF&E, spatial branding, experience
              design, and sustainable material sourcing.
            </p>
          </div>
        </div>
        <div className="grid gap-6">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-3xl border border-ink/10 bg-sand/70 p-6"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-ink/50">
                Step 0{index + 1}
              </p>
              <h3 className="mt-3 text-xl font-display text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-ink/70">{step.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
