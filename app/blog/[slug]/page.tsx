import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { fetchBlogBySlug, fetchBlogs } from "@/lib/api";
import { blogPosts, getPostBySlug } from "@/lib/blog-data";

export async function generateStaticParams() {
  try {
    const response = await fetchBlogs();
    const posts = response.data || [];
    if (posts.length > 0) {
      return posts.map((post: { slug: string }) => ({ slug: post.slug }));
    }
  } catch (error) {
    // fall back to static content
  }

  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  return {
    title: `${params.slug} | Giakaa Journal`,
    description: "Giakaa journal article.",
  };
}

type BlogDetail = {
  title: string;
  description?: string;
  metaDescription?: string;
  content: string;
  createdAt: string;
  author?: string;
  readTime?: string;
  category?: string;
};

export default async function BlogDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  let post: BlogDetail | null = null;
  try {
    post = (await fetchBlogBySlug(params.slug)) as BlogDetail | null;
  } catch (error) {
    post = null;
  }
  if (!post) {
    const fallback = getPostBySlug(params.slug);
    if (fallback) {
      post = {
        title: fallback.title,
        description: fallback.description,
        metaDescription: fallback.description,
        content: fallback.content.join("\n"),
        createdAt: fallback.date,
        author: fallback.author,
        readTime: fallback.readTime,
        category: fallback.category,
      };
    }
  }

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-sand">
      <main className="section-padding">
        <div className="container-max space-y-10">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
              {post.category || "Insights"}
            </p>
            <h1 className="text-4xl font-display text-ink">{post.title}</h1>
            <p className="max-w-2xl text-base text-ink/70">
              {post.metaDescription || post.description || ""}
            </p>
            <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.3em] text-ink/50">
              <span>{new Date(post.createdAt).toLocaleDateString()}</span>
              <span>{post.author || "Giakaa Studio"}</span>
              <span>{post.readTime || "5 min read"}</span>
            </div>
          </div>

          <div className="rounded-[32px] border border-ink/10 bg-white/90 p-10 shadow-[0_20px_50px_rgba(15,17,21,0.08)]">
            <p className="text-sm uppercase tracking-[0.3em] text-ink/40">
              Studio perspective
            </p>
            <p className="mt-4 text-2xl font-display text-ink">{post.title}</p>
            <div className="mt-8 space-y-6 text-base text-ink/75">
              {post.content.split("\n").map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
