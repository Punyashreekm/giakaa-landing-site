import Link from "next/link";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { fetchBlogs } from "@/lib/api";
import { blogPosts } from "@/lib/blog-data";

export const metadata = {
  title: "Giakaa Journal",
  description: "Studio insights on interiors, materials, and hospitality design."
};

type BlogListItem = {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  metaDescription?: string;
  status: string;
  createdAt: string;
  readTime?: string;
  category?: string;
};

export default async function BlogListingPage() {
  let posts: BlogListItem[] = [];
  try {
    const response = await fetchBlogs();
    posts = response.data || [];
  } catch (error) {
    posts = [];
  }

  if (!posts || posts.length === 0) {
    posts = blogPosts.map((post) => ({
      _id: post.slug,
      title: post.title,
      slug: post.slug,
      description: post.description,
      metaDescription: post.description,
      status: "published",
      createdAt: post.date,
      readTime: post.readTime,
      category: post.category
    }));
  }
  return (
    <div className="min-h-screen bg-sand">
      <Header />
      <main className="section-padding">
        <div className="container-max space-y-12">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
              Journal
            </p>
            <h1 className="text-4xl font-display text-ink">
              Giakaa Studio Journal
            </h1>
            <p className="max-w-2xl text-base text-ink/70">
              Notes from the studio on hospitality, workplace, and retail
              interiors.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="rounded-3xl border border-ink/10 bg-white/90 p-8"
              >
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-ink/50">
                  <span>{post.category || "Insights"}</span>
                  <span className="h-1 w-1 rounded-full bg-ink/30" />
                  <span>{post.readTime || "5 min read"}</span>
                </div>
                <h2 className="mt-4 text-2xl font-display text-ink">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm text-ink/70">
                  {post.metaDescription || post.description || ""}
                </p>
                <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-ink/50">
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  <Link className="text-ink" href={`/blog/${post.slug}`}>
                    Read article
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
