"use client";

import { useState, useEffect } from "react";
import { getProducts, type Product } from "@/lib/data-store";

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<"all" | "coffee" | "tea" | "goods">("all");

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const categories = [
    { value: "all" as const, label: "All Products" },
    { value: "coffee" as const, label: "Coffee" },
    { value: "tea" as const, label: "Tea" },
    { value: "goods" as const, label: "Handmade Goods" },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-vintage-dark mb-4 font-serif">
          Our Shop
        </h1>
        <p className="text-center text-lg text-vintage-dark/70 mb-12 max-w-2xl mx-auto">
          Discover our handcrafted coffee, tea, and handmade goods. Each item is carefully
          selected or created with historical authenticity in mind.
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                selectedCategory === category.value
                  ? "bg-vintage-brown text-vintage-cream"
                  : "bg-vintage-tan text-vintage-dark hover:bg-vintage-brown/50"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="bg-vintage-cream p-8 text-center text-6xl">
                {product.image}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-vintage-dark mb-2 font-serif">
                  {product.name}
                </h3>
                <p className="text-vintage-dark/70 mb-4">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-vintage-brown">
                    {product.price}
                  </span>
                  <button className="bg-vintage-brown text-vintage-cream px-6 py-2 rounded-lg font-semibold hover:bg-vintage-brown/90 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-vintage-dark/70">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

