export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  hero: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "crafting-tactile-hospitality",
    title: "Crafting Tactile Hospitality Spaces",
    description:
      "Material palettes, acoustic warmth, and lighting choreography for boutique hospitality brands.",
    date: "2026-02-02",
    readTime: "6 min read",
    author: "Giakaa Studio",
    category: "Hospitality",
    hero: "Layered natural textures meet modern hospitality rituals.",
    content: [
      "Hospitality interiors succeed when every surface invites touch. We start with tactile palettes: limewash walls, sanded timber, hand-forged metal, and woven textiles that soften acoustics.",
      "Lighting is choreographed like a score. Morning glow for coffee rituals, golden-hour warmth for social dining, and focused accents for moments of pause.",
      "Technology should disappear into the material story. Discreet sensors, hidden AV, and flexible service zones help teams move while guests stay immersed."
    ]
  },
  {
    slug: "workplace-as-a-garden",
    title: "The Workplace as a Garden",
    description:
      "Designing offices as biophilic ecosystems that evolve with teams and rituals.",
    date: "2026-01-18",
    readTime: "5 min read",
    author: "Giakaa Studio",
    category: "Workplace",
    hero: "A new office archetype rooted in nature and calm.",
    content: [
      "We imagine the workplace as a garden: a living system that adapts to daily rhythms. Zones are defined by planting, texture, and sound rather than walls.",
      "Furniture is modular and lightweight, encouraging teams to reconfigure for workshops, retreats, or solo focus.",
      "Sustainability is layered into the lifecycle — from reclaimed timber to adaptive lighting strategies that reduce energy without sacrificing comfort."
    ]
  },
  {
    slug: "retail-for-slow-luxury",
    title: "Retail for Slow Luxury",
    description:
      "Creating retail environments that slow the pace and invite story-driven discovery.",
    date: "2025-12-06",
    readTime: "7 min read",
    author: "Giakaa Studio",
    category: "Retail",
    hero: "Slow luxury is an atmosphere, not just a product.",
    content: [
      "In a fast world, slow luxury gives customers time. We use warm materials, curated sightlines, and spaces to pause to support a deliberate shopping journey.",
      "Product storytelling happens through layered vignettes: archival pieces, artisan notes, and soft lighting that draws attention without glare.",
      "Digital touchpoints are integrated subtly so the tactile experience stays primary while data and service stay close."
    ]
  }
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
