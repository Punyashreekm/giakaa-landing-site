import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const cards = [
  {
    title: "Boutique Hospitality",
    copy: "Immersive, human-first guest experiences with layered materials."
  },
  {
    title: "Workplace Futures",
    copy: "Flexible ecosystems shaped around focus, flow, and collaboration."
  },
  {
    title: "Retail Storytelling",
    copy: "Slow retail environments that invite tactile discovery."
  }
];

export function ContentShowcase() {
  return (
    <section id="work" className="section-padding">
      <div className="container-max space-y-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-3">
            <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
              Recent Work
            </p>
            <h2 className="text-3xl font-display text-ink">
              Spaces that translate brand rituals into tangible experiences.
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink/70">
            From boutique hotels to retail flagships, we craft interior systems
            that balance emotion, performance, and longevity.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Card key={card.title} className="bg-white/90">
              <CardHeader>
                <div className="mb-6 h-36 rounded-2xl bg-[linear-gradient(135deg,#f2e6d9,#e0c6b3,#f4f0e6)]" />
                <CardTitle>{card.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-ink/70">{card.copy}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
