"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const dropdowns = {
  services: {
    label: "Services",
    items: [
      {
        title: "Strategy & Visioning",
        description: "Brand workshops and experience roadmaps.",
      },
      {
        title: "Interior Design",
        description: "Concept to construction documentation.",
      },
      {
        title: "FF&E Curation",
        description: "Custom furniture, fixtures, and materials.",
      },
    ],
  },
  industries: {
    label: "Industries",
    items: [
      { title: "Hospitality", description: "Boutique hotels and resorts." },
      { title: "Workplace", description: "Office ecosystems and hubs." },
      { title: "Retail", description: "Flagships and experiential shops." },
    ],
  },
  about: {
    label: "About",
    items: [
      { title: "Studio", description: "Craft-led design collective." },
      { title: "Team", description: "Cross-disciplinary designers." },
      { title: "Careers", description: "Open roles and collaborations." },
    ],
  },
} as const;

export function Header() {
  const [openKey, setOpenKey] = useState<keyof typeof dropdowns | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenKey(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenKey(null);
      }
    }

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-ink/10 bg-sand/95 shadow-[0_12px_30px_rgba(15,17,21,0.06)] backdrop-blur">
      <div className="container-max flex items-center justify-between px-6 py-4 md:px-12">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-xs font-semibold uppercase tracking-[0.3em] text-sand">
            G
          </div>
          <div className="text-sm font-semibold uppercase tracking-[0.32em]">
            Giakaa
          </div>
          <span className="hidden text-xs uppercase tracking-[0.3em] text-ink/50 md:inline">
            Growth for all
          </span>
        </Link>

        <div ref={navRef} className="hidden items-center gap-6 text-sm md:flex">
          {(
            Object.entries(dropdowns) as Array<
              [
                keyof typeof dropdowns,
                (typeof dropdowns)[keyof typeof dropdowns],
              ]
            >
          ).map(([key, value]) => {
            const isOpen = openKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() =>
                  setOpenKey((current) => (current === key ? null : key))
                }
                className="group inline-flex items-center gap-2 text-ink/70 transition hover:text-ink"
              >
                {value.label}
                <ChevronDown
                  className={`h-4 w-4 transition ${
                    isOpen ? "rotate-180" : "group-hover:rotate-180"
                  }`}
                />
              </button>
            );
          })}

          <Link
            className="text-ink/70 transition hover:text-ink"
            href="#insights"
          >
            Insights
          </Link>
          <Link className="text-ink/70 transition hover:text-ink" href="/blog">
            Blog
          </Link>
          <Link
            className="text-ink/70 transition hover:text-ink"
            href="#contact"
          >
            Contact
          </Link>

          <div className="relative">
            {openKey && (
              <div className="absolute right-0 top-10 w-[520px] rounded-3xl border border-ink/10 bg-white/95 p-6 shadow-[0_25px_60px_rgba(15,17,21,0.12)]">
                <div className="flex items-center justify-between border-b border-ink/10 pb-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-ink/50">
                    {dropdowns[openKey].label}
                  </p>
                  <span className="text-xs uppercase tracking-[0.3em] text-ink/40">
                    Overview
                  </span>
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  {dropdowns[openKey].items.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-ink/10 bg-sand/60 p-4"
                    >
                      <p className="text-sm font-semibold text-ink">
                        {item.title}
                      </p>
                      <p className="mt-2 text-xs text-ink/60">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 text-xs uppercase tracking-[0.3em] text-ink/50">
                  View all {"->"}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button className="hidden md:inline-flex">Contact us</Button>
          <Button variant="ghost" className="md:hidden">
            Menu
          </Button>
        </div>
      </div>
    </header>
  );
}
