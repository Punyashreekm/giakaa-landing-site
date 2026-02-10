import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="section-padding">
      <div className="container-max">
        <div className="rounded-[36px] border border-ink/10 bg-ink p-10 text-sand md:p-14">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.4em] text-sand/60">
                CTA background
              </p>
              <h2 className="text-3xl font-display text-sand">
                At Giakaa, we help businesses thrive by upgrading their tech,
                simplifying workflows, and creating amazing experiences that
                keep them ahead of the curve.
              </h2>
              <p className="text-sm text-sand/70">Innovate with Giakaa</p>
            </div>
            <div className="flex flex-col gap-4">
              <Button className="bg-sand text-ink hover:bg-white">
                Innovate with Giakaa
              </Button>
              <Button variant="outline" className="border-sand/30 text-sand">
                Schedule an Intro Call
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
