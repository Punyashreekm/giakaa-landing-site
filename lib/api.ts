const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5500";

export async function fetchHeroSlides() {
  const response = await fetch(`${API_URL}/api/hero`, {
    next: { revalidate: 60 },
  });
  if (!response.ok) {
    throw new Error("Failed to load hero slides");
  }
  return response.json();
}

export async function fetchBlogs() {
  const response = await fetch(`${API_URL}/api/blogs`, {
    next: { revalidate: 60 },
  });
  if (!response.ok) {
    throw new Error("Failed to load blogs");
  }
  return response.json();
}

export async function fetchBlogBySlug(slug: string) {
  const response = await fetch(`${API_URL}/api/blogs/${slug}`, {
    next: { revalidate: 60 },
  });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error("Failed to load blog");
  }
  return response.json();
}
