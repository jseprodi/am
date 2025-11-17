"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getBlogPosts, type BlogPost } from "@/lib/data-store";

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    process: "Making Process",
    history: "Historical Details",
    events: "Event Stories",
  };
  return labels[category] || category;
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    process: "bg-vintage-brown",
    history: "bg-vintage-dark",
    events: "bg-vintage-tan text-vintage-dark",
  };
  return colors[category] || "bg-gray-500";
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const posts = getBlogPosts();
    const foundPost = posts.find((p) => p.id === params.id);
    setPost(foundPost || null);
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-vintage-dark/70">Loading...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-vintage-dark mb-4">Post Not Found</h1>
          <p className="text-vintage-dark/70 mb-8">
            The blog post you're looking for doesn't exist.
          </p>
          <Link
            href="/blog"
            className="inline-block bg-vintage-brown text-vintage-cream px-6 py-2 rounded-lg font-semibold hover:bg-vintage-brown/90 transition-colors"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/blog"
          className="inline-block text-vintage-brown hover:text-vintage-dark mb-8 font-semibold transition-colors"
        >
          ← Back to Blog
        </Link>

        <article className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold text-vintage-cream ${getCategoryColor(
                  post.category
                )}`}
              >
                {getCategoryLabel(post.category)}
              </span>
              <span className="text-vintage-dark/60 text-sm">
                {formatDate(post.date)}
              </span>
              <span className="text-vintage-dark/60 text-sm">•</span>
              <span className="text-vintage-dark/60 text-sm">{post.readTime}</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-vintage-dark mb-8 font-serif">
              {post.title}
            </h1>

            <div
              className="prose prose-lg max-w-none text-vintage-dark/80 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
              style={{
                lineHeight: "1.8",
              }}
            />
          </div>
        </article>

        <div className="mt-8 text-center">
          <Link
            href="/blog"
            className="inline-block bg-vintage-brown text-vintage-cream px-6 py-2 rounded-lg font-semibold hover:bg-vintage-brown/90 transition-colors"
          >
            View All Posts
          </Link>
        </div>
      </div>
    </div>
  );
}

