const partners = [
  "Blocktrack",
  "Giakaa Realty",
  "Invest Web3 Forum",
  "Giakaa Capital",
  "Token Raves",
  "Metamoon Media",
  "Invest Payment and Banking Forum",
  "Invest Digital Assets Forum",
  "Bitcoin 2140"
];

export function PartnersSection() {
  return (
    <section className="section-padding">
      <div className="container-max space-y-8">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
            Partners
          </p>
          <h2 className="text-3xl font-display text-ink">
            Our Partnerships Have Transformed How You Experience These Global
            Leaders
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {partners.map((partner) => (
            <div
              key={partner}
              className="rounded-2xl border border-ink/10 bg-white/90 px-5 py-4 text-sm text-ink"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
