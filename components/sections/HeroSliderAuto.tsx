"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export type AutoHeroSlide = {
  tag: string;
  title: string;
  description: string;
  cta: string;
  imageUrl?: string;
  bgColor?: string;
};

type HeroSliderAutoProps = {
  slides?: AutoHeroSlide[];
};

const fallbackSlides: AutoHeroSlide[] = [
  {
    tag: "Hospitality",
    title: "Spatial narratives for modern hospitality brands.",
    description:
      "We build immersive interiors that balance calm rituals with bold materials.",
    cta: "Explore portfolios",
    imageUrl: "",
    bgColor: "linear-gradient(120deg,#f4f0e6,#e8ddd1,#f1e9df)"
  },
  {
    tag: "Workplace",
    title: "Workplaces tuned for focus, flow, and connection.",
    description:
      "Modular environments shaped around team rituals and biophilic warmth.",
    cta: "See workplace approach",
    imageUrl: "",
    bgColor: "linear-gradient(120deg,#ede4d7,#e1d2c0,#f4f0e6)"
  },
  {
    tag: "Retail",
    title: "Retail experiences that slow down time.",
    description:
      "Curated atmospheres, tactile storytelling, and seamless tech integration.",
    cta: "View retail concepts",
    imageUrl: "",
    bgColor: "linear-gradient(120deg,#e8ddd1,#d8c6b5,#f4f0e6)"
  }
];

export function HeroSliderAuto({ slides }: HeroSliderAutoProps) {
  const normalizedSlides = slides && slides.length > 0 ? slides : fallbackSlides;
  const [index, setIndex] = useState(0);
  const total = normalizedSlides.length;

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, 5200);

    return () => window.clearInterval(id);
  }, [total]);

  const active = useMemo(() => normalizedSlides[index], [index, normalizedSlides]);

  return (
    <section className="section-padding bg-grain">
      <div className="container-max grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-ink/20 bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.3em]">
            <span className="h-2 w-2 rounded-full bg-ember" />
            {active.tag}
          </div>

          <div className="min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <h1 className="text-4xl font-display leading-tight text-ink md:text-5xl">
                  {active.title}
                </h1>
                <p className="max-w-xl text-base text-ink/70 md:text-lg">
                  {active.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button size="lg">{active.cta}</Button>
            <Button variant="outline" size="lg">
              Book a design sprint
            </Button>
          </div>

          <div className="flex items-center gap-3">
            {normalizedSlides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === index ? "w-10 bg-ink" : "w-4 bg-ink/30"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 rounded-[32px] bg-moss/10" />
          <div
            className="relative overflow-hidden rounded-[32px] border border-ink/10 p-8 shadow-[0_25px_60px_rgba(15,17,21,0.12)]"
            style={{
              backgroundImage: active.imageUrl
                ? `linear-gradient(rgba(15,17,21,0.15), rgba(15,17,21,0.35)), url(${active.imageUrl})`
                : active.bgColor || "linear-gradient(120deg,#f4f0e6,#e8ddd1,#f1e9df)",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/80">
              <span>Studio Highlights</span>
              <span>2026</span>
            </div>
            <div className="mt-6 space-y-6">
              <div>
                <p className="text-3xl font-display text-white">38</p>
                <p className="text-sm text-white/75">Active global projects</p>
              </div>
              <div>
                <p className="text-3xl font-display text-white">12</p>
                <p className="text-sm text-white/75">Boutique hospitality launches</p>
              </div>
              <div>
                <p className="text-3xl font-display text-white">94%</p>
                <p className="text-sm text-white/75">Client retention since 2021</p>
              </div>
            </div>
            <div className="mt-8 rounded-2xl border border-white/20 bg-black/30 p-5 text-sm text-white/80">
              "Giakaa translated our story into spaces guests can feel."
              <span className="mt-2 block text-xs uppercase tracking-[0.2em] text-white/60">
                Atlas Hotels
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
