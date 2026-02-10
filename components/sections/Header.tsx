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
  // useEffect(() => {
  //   function handleClick(event: MouseEvent) {
  //     if (!navRef.current?.contains(event.target as Node)) {
  //       setOpenKey(null);
  //     }
  //   }

  //   function handleEscape(event: KeyboardEvent) {
  //     if (event.key === "Escape") {
  //       setOpenKey(null);
  //     }
  //   }

  //   document.addEventListener("mousedown", handleClick);
  //   document.addEventListener("keydown", handleEscape);
  //   return () => {
  //     document.removeEventListener("mousedown", handleClick);
  //     document.removeEventListener("keydown", handleEscape);
  //   };
  // }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-ink/10 bg-sand/95 shadow-[0_12px_30px_rgba(15,17,21,0.06)] backdrop-blur">
      <div className="container-max flex items-center justify-between px-6 py-4 md:px-2">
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

        <div className="flex items-center gap-4">
          <Link
            className="text-ink/70 transition ml-auto hover:text-ink"
            href="/blog"
          >
            Blogs
          </Link>
          <Button className="hidden md:inline-flex">Contact us</Button>
          <Button variant="ghost" className="md:hidden">
            Menu
          </Button>
        </div>
      </div>
    </header>
  );
}
