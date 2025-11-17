"use client";

import { useState, useEffect } from "react";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  type Product,
} from "@/lib/data-store";

export default function ProductManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "coffee" as "coffee" | "tea" | "goods",
    image: "☕",
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    setProducts(getProducts());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && editingProduct) {
      updateProduct(editingProduct.id, formData);
    } else {
      addProduct(formData);
    }
    loadProducts();
    resetForm();
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
    });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
      loadProducts();
      if (editingProduct?.id === id) {
        resetForm();
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "coffee",
      image: "☕",
    });
    setIsEditing(false);
    setEditingProduct(null);
  };

  const imageOptions = {
    coffee: ["☕", "☕️"],
    tea: ["🍵", "🫖"],
    goods: ["🧶", "⚙️", "🎨", "🖼️"],
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-vintage-dark mb-6 font-serif">
        Product Management
      </h2>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h3 className="text-xl font-bold text-vintage-dark mb-4">
          {isEditing ? "Edit Product" : "Add New Product"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-vintage-dark mb-2">
                Product Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-vintage-dark mb-2">
                Price *
              </label>
              <input
                type="text"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="$24.99"
                className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
                required
              />
            </div>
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
                  category: e.target.value as "coffee" | "tea" | "goods",
                })
              }
              className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
            >
              <option value="coffee">Coffee</option>
              <option value="tea">Tea</option>
              <option value="goods">Handmade Goods</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-vintage-dark mb-2">
              Image Emoji
            </label>
            <div className="flex gap-2 flex-wrap">
              {imageOptions[formData.category].map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setFormData({ ...formData, image: emoji })}
                  className={`text-2xl px-3 py-2 border-2 rounded-lg ${
                    formData.image === emoji
                      ? "border-vintage-brown bg-vintage-cream"
                      : "border-vintage-tan hover:border-vintage-brown"
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="Or enter custom emoji"
              className="w-full mt-2 px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-vintage-dark mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
              required
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-vintage-brown text-vintage-cream px-6 py-2 rounded-lg font-semibold hover:bg-vintage-brown/90 transition-colors"
            >
              {isEditing ? "Update Product" : "Add Product"}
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

      {/* Products List */}
      <div>
        <h3 className="text-2xl font-bold text-vintage-dark mb-4">All Products</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <div className="bg-vintage-cream p-8 text-center text-6xl">
                {product.image}
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-vintage-dark mb-2 font-serif">
                  {product.name}
                </h4>
                <p className="text-vintage-dark/70 mb-2 text-sm line-clamp-2">
                  {product.description}
                </p>
                <p className="text-vintage-brown font-bold mb-4">{product.price}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(product)}
                    className="flex-1 bg-vintage-brown text-vintage-cream px-4 py-2 rounded-lg font-semibold hover:bg-vintage-brown/90 transition-colors text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {products.length === 0 && (
          <p className="text-center text-vintage-dark/60 py-8">
            No products yet. Add your first product above!
          </p>
        )}
      </div>
    </div>
  );
}

