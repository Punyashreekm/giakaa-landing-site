const steps = [
  { title: "The GIAKAA Approach", detail: "Strategic discovery and alignment" },
  { title: "ACTIVATE", detail: "Deployment & Sustained Success" }
];

export function ApproachSection() {
  return (
    <section className="section-padding bg-white/60">
      <div className="container-max space-y-8">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
            Approach
          </p>
          <h2 className="text-3xl font-display text-ink">Approach</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {steps.map((step) => (
            <div
              key={step.title}
              className="rounded-3xl border border-ink/10 bg-sand/80 p-6"
            >
              <h3 className="text-xl font-display text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
