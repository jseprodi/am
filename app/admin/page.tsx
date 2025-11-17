"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ProductManagement from "@/components/admin/ProductManagement";
import BlogManagement from "@/components/admin/BlogManagement";
import EventManagement from "@/components/admin/EventManagement";

type AdminSection = "products" | "blog" | "events";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [activeSection, setActiveSection] = useState<AdminSection>("products");
  const router = useRouter();

  useEffect(() => {
    // Check if already authenticated (in a real app, use proper auth)
    const authStatus = sessionStorage.getItem("admin_authenticated");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password protection (in production, use proper authentication)
    if (password === "admin123") {
      setIsAuthenticated(true);
      sessionStorage.setItem("admin_authenticated", "true");
    } else {
      alert("Incorrect password. Default password is 'admin123'");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("admin_authenticated");
    setPassword("");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-vintage-cream px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-vintage-dark mb-6 text-center font-serif">
            Admin Login
          </h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-vintage-dark mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
                placeholder="Enter admin password"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-vintage-brown text-vintage-cream px-6 py-3 rounded-lg font-semibold hover:bg-vintage-brown/90 transition-colors"
            >
              Login
            </button>
          </form>
          <p className="text-sm text-vintage-dark/60 mt-4 text-center">
            Default password: admin123
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-vintage-cream">
      {/* Header */}
      <div className="bg-vintage-dark text-vintage-cream shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold font-serif">Admin Dashboard</h1>
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push("/")}
                className="text-vintage-cream hover:text-vintage-tan transition-colors"
              >
                View Site
              </button>
              <button
                onClick={handleLogout}
                className="bg-vintage-brown text-vintage-cream px-4 py-2 rounded-lg hover:bg-vintage-brown/90 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-vintage-tan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: "products" as AdminSection, label: "Products" },
              { id: "blog" as AdminSection, label: "Blog Posts" },
              { id: "events" as AdminSection, label: "Events" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`px-4 py-4 border-b-2 font-semibold transition-colors ${
                  activeSection === tab.id
                    ? "border-vintage-brown text-vintage-brown"
                    : "border-transparent text-vintage-dark/60 hover:text-vintage-dark hover:border-vintage-tan"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeSection === "products" && <ProductManagement />}
        {activeSection === "blog" && <BlogManagement />}
        {activeSection === "events" && <EventManagement />}
      </div>
    </div>
  );
}

