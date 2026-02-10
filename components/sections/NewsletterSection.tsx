import { Button } from "@/components/ui/button";

export function NewsletterSection() {
  return (
    <section className="section-padding">
      <div className="container-max">
        <div className="rounded-3xl border border-ink/10 bg-white/90 p-8">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
              Newsletter
            </p>
            <h2 className="text-2xl font-display text-ink">
              Subscribe here to stay up-to-date on the technologies defining
              today and shaping tomorrow
            </h2>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-[1fr_1fr_auto]">
            <input
              className="rounded-full border border-ink/15 bg-transparent px-4 py-3 text-sm"
              placeholder="Full name"
            />
            <input
              className="rounded-full border border-ink/15 bg-transparent px-4 py-3 text-sm"
              placeholder="Email"
            />
            <Button>Subscribe</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
