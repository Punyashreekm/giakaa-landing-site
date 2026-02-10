"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, ArrowUpRight } from "lucide-react";

export type ExpandHeroPanel = {
  label: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  imageUrl?: string;
  bgColor?: string;
  bgClass?: string;
};

const fallbackPanels: ExpandHeroPanel[] = [
  {
    label: "Giakaa Overview",
    title: "AI-First. Results-Driven.",
    description:
      "We embed artificial intelligence at the core of every spatial solution we build.",
    cta: "Get Free AI Assessment",
    href: "/contact",
    bgClass: "bg-[linear-gradient(120deg,#0c1f2e,#183a4f,#2e566a)]",
  },
  {
    label: "Services",
    title: "Design Intelligence",
    description:
      "From strategy to execution, we orchestrate experiences that elevate your brand environments.",
    cta: "Explore Services",
    href: "/services",
    bgClass: "bg-[linear-gradient(140deg,#2b2f3a,#4a4340,#6e5442)]",
  },
  {
    label: "Industries",
    title: "Industry Partners",
    description:
      "Hospitality, workplace, and retail partners seeking experiential advantage at scale.",
    cta: "View Industries",
    href: "/industries",
    bgClass: "bg-[linear-gradient(135deg,#2c3b3e,#33484b,#3f5b5e)]",
  },
  {
    label: "Solutions",
    title: "End-to-End Solutions",
    description:
      "From concept to delivery, we power the full interior transformation journey.",
    cta: "Explore Solutions",
    href: "/solutions",
    bgClass: "bg-[linear-gradient(135deg,#1b1a1f,#2c2626,#5a4636)]",
  },
];

type HeroSliderProps = {
  panels?: ExpandHeroPanel[];
};

export function HeroSlider({ panels }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = panels && panels.length > 0 ? panels : fallbackPanels;

  return (
    <section className="mx-auto w-full max-w-full px-3 pt-10 md:max-w-[1298px] pb-4">
      <div className="flex h-full w-full flex-col gap-2 overflow-hidden rounded-2xl md:h-[620px] md:flex-row">
        {items.map((panel, index) => {
          const isActive = activeIndex === index;
          const labelText = isActive
            ? panel.label
            : panel.label.split(" ").slice(0, 1).join(" ");
          const inlineStyle =
            panel.imageUrl || panel.bgColor
              ? {
                  backgroundImage: panel.imageUrl
                    ? `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.65)), url(${panel.imageUrl})`
                    : panel.bgColor,
                }
              : undefined;

          return (
            <div
              key={panel.label}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              role="button"
              tabIndex={0}
              className={`group relative flex w-full cursor-pointer overflow-hidden rounded-2xl text-left transition-all duration-500 md:h-full ${
                isActive
                  ? "h-[420px] md:flex-[1.1_1_0%]"
                  : "h-24 md:flex-[0.22_1_0%]"
              } ${panel.bgClass || ""}`}
              style={inlineStyle}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.25),_transparent_55%)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-transparent" />

              <div className="relative flex h-full w-full flex-col justify-between p-6 md:p-10">
                <div
                  className={`flex ${isActive ? "justify-between" : "justify-center"} ${isActive ? "" : "pt-2"}`}
                >
                  <span
                    className={`rounded-full bg-black/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-white md:text-xs text-center ${
                      isActive ? "" : "md:rotate-90 md:origin-center"
                    }`}
                  >
                    {labelText}
                  </span>
                </div>

                <div
                  className={`space-y-5 transition-all duration-500 ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "pointer-events-none opacity-0 translate-y-6"
                  }`}
                >
                  <h1 className="text-3xl font-display text-white md:text-5xl">
                    {panel.title}
                  </h1>
                  <p className="max-w-md text-sm text-white/80 md:text-base">
                    {panel.description}
                  </p>
                  <Link
                    href={panel.href}
                    className="inline-flex items-center gap-3 rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-black"
                  >
                    {panel.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                {!isActive && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white">
                      <Plus className="h-4 w-4" />
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
