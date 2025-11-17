"use client";

import { useState, useEffect } from "react";
import {
  getBlogPosts,
  addBlogPost,
  updateBlogPost,
  deleteBlogPost,
  type BlogPost,
} from "@/lib/data-store";

export default function BlogManagement() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    date: new Date().toISOString().split("T")[0],
    category: "process" as "process" | "history" | "events",
    readTime: "5 min read",
  });

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = () => {
    setPosts(getBlogPosts());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && editingPost) {
      updateBlogPost(editingPost.id, formData);
    } else {
      addBlogPost(formData);
    }
    loadPosts();
    resetForm();
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      date: post.date,
      category: post.category,
      readTime: post.readTime,
    });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this blog post?")) {
      deleteBlogPost(id);
      loadPosts();
      if (editingPost?.id === id) {
        resetForm();
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      excerpt: "",
      content: "",
      date: new Date().toISOString().split("T")[0],
      category: "process",
      readTime: "5 min read",
    });
    setIsEditing(false);
    setEditingPost(null);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-vintage-dark mb-6 font-serif">
        Blog Post Management
      </h2>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h3 className="text-xl font-bold text-vintage-dark mb-4">
          {isEditing ? "Edit Blog Post" : "Create New Blog Post"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-vintage-dark mb-2">
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-vintage-dark mb-2">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value as "process" | "history" | "events",
                  })
                }
                className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
              >
                <option value="process">Making Process</option>
                <option value="history">Historical Details</option>
                <option value="events">Event Stories</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-vintage-dark mb-2">
                Date *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-vintage-dark mb-2">
                Read Time
              </label>
              <input
                type="text"
                value={formData.readTime}
                onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                placeholder="5 min read"
                className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-vintage-dark mb-2">
              Excerpt *
            </label>
            <textarea
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              rows={3}
              placeholder="A brief summary that appears on the blog listing page..."
              className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-vintage-dark mb-2">
              Content * (HTML supported)
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={12}
              placeholder="Enter the full blog post content. You can use HTML tags like &lt;p&gt;, &lt;strong&gt;, etc."
              className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown font-mono text-sm"
              required
            />
            <p className="text-sm text-vintage-dark/60 mt-2">
              Tip: Use &lt;p&gt; tags for paragraphs, &lt;strong&gt; for bold text, etc.
            </p>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-vintage-brown text-vintage-cream px-6 py-2 rounded-lg font-semibold hover:bg-vintage-brown/90 transition-colors"
            >
              {isEditing ? "Update Post" : "Create Post"}
            </button>
            {isEditing && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-vintage-tan text-vintage-dark px-6 py-2 rounded-lg font-semibold hover:bg-vintage-tan/80 transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Posts List */}
      <div>
        <h3 className="text-2xl font-bold text-vintage-dark mb-4">All Blog Posts</h3>
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        post.category === "process"
                          ? "bg-vintage-brown text-vintage-cream"
                          : post.category === "history"
                          ? "bg-vintage-dark text-vintage-cream"
                          : "bg-vintage-tan text-vintage-dark"
                      }`}
                    >
                      {post.category === "process"
                        ? "Making Process"
                        : post.category === "history"
                        ? "Historical Details"
                        : "Event Stories"}
                    </span>
                    <span className="text-sm text-vintage-dark/60">
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-vintage-dark mb-2 font-serif">
                    {post.title}
                  </h4>
                  <p className="text-vintage-dark/70 mb-2 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleEdit(post)}
                    className="bg-vintage-brown text-vintage-cream px-4 py-2 rounded-lg font-semibold hover:bg-vintage-brown/90 transition-colors text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {posts.length === 0 && (
          <p className="text-center text-vintage-dark/60 py-8">
            No blog posts yet. Create your first post above!
          </p>
        )}
      </div>
    </div>
  );
}

