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

export default function Blog() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    // Sort by date, newest first
    const posts = getBlogPosts().sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
    setBlogPosts(posts);
  }, []);
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-vintage-dark mb-4 font-serif">
          Our Blog
        </h1>
        <p className="text-center text-lg text-vintage-dark/70 mb-12 max-w-2xl mx-auto">
          Stories about our process, historical details, and adventures at reenactment
          events. Join us on our journey through history.
        </p>

        <div className="space-y-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-8">
                <div className="flex items-center gap-4 mb-4">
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
                <h2 className="text-2xl font-bold text-vintage-dark mb-3 font-serif">
                  {post.title}
                </h2>
                <p className="text-vintage-dark/70 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.id}`}
                  className="inline-block text-vintage-brown font-semibold hover:text-vintage-dark transition-colors"
                >
                  Read more →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Categories Section */}
        <div className="mt-12 bg-vintage-cream rounded-lg p-8">
          <h2 className="text-2xl font-bold text-vintage-dark mb-6 font-serif text-center">
            Browse by Category
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="text-3xl mb-2">🔨</div>
              <h3 className="font-bold text-vintage-dark mb-2">Making Process</h3>
              <p className="text-sm text-vintage-dark/70">
                Learn how we create our products using traditional methods
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="text-3xl mb-2">📚</div>
              <h3 className="font-bold text-vintage-dark mb-2">Historical Details</h3>
              <p className="text-sm text-vintage-dark/70">
                Explore the history behind coffee, tea, and historical traditions
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="text-3xl mb-2">🎪</div>
              <h3 className="font-bold text-vintage-dark mb-2">Event Stories</h3>
              <p className="text-sm text-vintage-dark/70">
                Behind-the-scenes stories from our reenactment events
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

