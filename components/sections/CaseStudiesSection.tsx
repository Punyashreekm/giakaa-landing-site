const cases = [
  {
    name: "Blocktrack",
    summary:
      "Blocktrack scales global skill development to millions of learners through on-chain credentials and AI-driven educational pathways."
  },
  {
    name: "Giakaa Realty",
    summary:
      "Delivering comprehensive solutions tailored to India's smart cities, focusing on land advisory, financial services, and investment planning."
  },
  {
    name: "TokeX",
    summary:
      "TokeX is a pioneering real estate tokenization platform designed to provide a seamless and efficient process for digitizing property assets."
  }
];

export function CaseStudiesSection() {
  return (
    <section className="section-padding">
      <div className="container-max space-y-8">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
            Case Studies
          </p>
          <h2 className="text-3xl font-display text-ink">Case Studies</h2>
          <p className="max-w-2xl text-sm text-ink/70">
            Our offerings are designed to drive meaningful outcomes, enhance
            customer experiences, and revolutionize industries with efficiency
            and speed.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {cases.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-ink/10 bg-white/90 p-6"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-ink/50">
                {item.name}
              </p>
              <p className="mt-4 text-sm text-ink/70">{item.summary}</p>
              <span className="mt-6 inline-flex text-xs uppercase tracking-[0.3em] text-ink/60">
                View Case Study
              </span>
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
