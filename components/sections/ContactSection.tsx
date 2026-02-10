import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <section id="contact" className="section-padding bg-white/60">
      <div className="container-max space-y-8">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
            Schedule an Intro Call
          </p>
          <h2 className="text-3xl font-display text-ink">
            Get in touch to take the first step toward intelligent
            transformation with our experts.
          </h2>
        </div>
        <form className="grid gap-4 md:grid-cols-2">
          <input
            className="rounded-2xl border border-ink/15 bg-transparent px-4 py-3 text-sm"
            placeholder="Full Name"
          />
          <input
            className="rounded-2xl border border-ink/15 bg-transparent px-4 py-3 text-sm"
            placeholder="Email"
          />
          <input
            className="rounded-2xl border border-ink/15 bg-transparent px-4 py-3 text-sm"
            placeholder="Country"
          />
          <input
            className="rounded-2xl border border-ink/15 bg-transparent px-4 py-3 text-sm"
            placeholder="Phone Number"
          />
          <input
            className="rounded-2xl border border-ink/15 bg-transparent px-4 py-3 text-sm"
            placeholder="Company Name"
          />
          <input
            className="rounded-2xl border border-ink/15 bg-transparent px-4 py-3 text-sm"
            placeholder="Website URL (Optional)"
          />
          <textarea
            className="min-h-[120px] rounded-2xl border border-ink/15 bg-transparent px-4 py-3 text-sm md:col-span-2"
            placeholder="Message"
          />
          <p className="text-xs text-ink/60 md:col-span-2">
            By clicking submit, you are granting us permission to store and
            process the information provided in accordance with the terms of our
            Privacy Policy.
          </p>
          <Button className="w-fit">Contact us</Button>
        </form>
      </div>
    </section>
  );
}
