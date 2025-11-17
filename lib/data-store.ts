// Data store utilities for managing products, blog posts, and events
// Uses localStorage for persistence (can be replaced with API calls later)

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  category: "coffee" | "tea" | "goods";
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: "process" | "history" | "events";
  readTime: string;
  createdAt: string;
  updatedAt: string;
}

export interface Event {
  id: string;
  name: string;
  location: string;
  date: string;
  description: string;
  status: "upcoming" | "past";
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEYS = {
  products: "historical_shop_products",
  blogPosts: "historical_shop_blog_posts",
  events: "historical_shop_events",
};

// Initialize with default data if storage is empty
function initializeDefaultData() {
  if (typeof window === "undefined") return;

  // Initialize products
  if (!localStorage.getItem(STORAGE_KEYS.products)) {
    const defaultProducts: Product[] = [
      {
        id: "1",
        name: "Historical Blend Coffee",
        description: "A rich, full-bodied blend inspired by 18th-century coffee houses. Roasted to perfection using traditional methods.",
        price: "$24.99",
        category: "coffee",
        image: "☕",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "2",
        name: "Colonial Breakfast Tea",
        description: "A robust black tea blend that would have been served in colonial America. Perfect for morning or afternoon.",
        price: "$18.99",
        category: "tea",
        image: "🍵",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "3",
        name: "Victorian Earl Grey",
        description: "Elegant Earl Grey with bergamot, reminiscent of Victorian tea ceremonies. Delicate and refined.",
        price: "$22.99",
        category: "tea",
        image: "🍵",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "4",
        name: "Handwoven Tea Cozy",
        description: "Beautifully handwoven tea cozy made with traditional techniques. Keeps your tea warm while adding historical charm.",
        price: "$35.00",
        category: "goods",
        image: "🧶",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(defaultProducts));
  }

  // Initialize blog posts
  if (!localStorage.getItem(STORAGE_KEYS.blogPosts)) {
    const defaultPosts: BlogPost[] = [
      {
        id: "1",
        title: "The Art of Historical Coffee Roasting",
        excerpt: "Discover the traditional methods we use to roast coffee beans, inspired by 18th-century techniques. Learn how we achieve that perfect balance of flavor and authenticity.",
        content: `<p>Roasting coffee is both an art and a science, and when we approach it with historical methods in mind, it becomes a journey through time. Our process begins with carefully selected green coffee beans, sourced from regions that would have been accessible during the historical periods we represent.</p>
      
      <p>In the 18th century, coffee roasting was typically done in small batches using cast-iron pans over open fires or in specialized roasting drums. While we use modern equipment for safety and consistency, we honor these traditional methods by roasting in small batches and paying close attention to the beans' transformation.</p>
      
      <p>The key to historical coffee roasting lies in understanding the flavor profiles that would have been common during different eras. Colonial coffee, for example, was often roasted darker than modern preferences, creating a bold, robust flavor that could stand up to the less refined brewing methods of the time.</p>`,
        date: "2024-05-15",
        category: "process",
        readTime: "5 min read",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "2",
        title: "Tea in Colonial America: A Brief History",
        excerpt: "Explore the fascinating history of tea in colonial America, from its introduction to its role in the Boston Tea Party. Understanding history helps us appreciate our craft.",
        content: `<p>Tea arrived in the American colonies in the early 18th century, quickly becoming a symbol of refinement and social status. Initially, it was a luxury item imported from China and available primarily to the wealthy. However, as trade routes expanded and prices decreased, tea became increasingly accessible to the middle class.</p>
      
      <p>The British East India Company held a monopoly on tea imports to the colonies, which contributed to the high prices. This monopoly, combined with British taxation policies, would eventually play a significant role in the events leading to the American Revolution.</p>`,
        date: "2024-05-10",
        category: "history",
        readTime: "8 min read",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem(STORAGE_KEYS.blogPosts, JSON.stringify(defaultPosts));
  }

  // Initialize events
  if (!localStorage.getItem(STORAGE_KEYS.events)) {
    const defaultEvents: Event[] = [
      {
        id: "1",
        name: "Colonial Williamsburg Reenactment",
        location: "Williamsburg, VA",
        date: "2024-06-15",
        description: "Join us for a weekend of colonial history. We'll be serving traditional coffee and tea in our period-accurate tent.",
        status: "upcoming",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "2",
        name: "Medieval Faire",
        location: "Raleigh, NC",
        date: "2024-07-20",
        description: "Experience medieval life with our authentic tea blends and handcrafted goods. Perfect for history enthusiasts.",
        status: "upcoming",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(defaultEvents));
  }
}

// Products
export function getProducts(): Product[] {
  if (typeof window === "undefined") return [];
  initializeDefaultData();
  const data = localStorage.getItem(STORAGE_KEYS.products);
  return data ? JSON.parse(data) : [];
}

export function addProduct(product: Omit<Product, "id" | "createdAt" | "updatedAt">): Product {
  const products = getProducts();
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  products.push(newProduct);
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  return newProduct;
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const products = getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  products[index] = {
    ...products[index],
    ...updates,
    id,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  return products[index];
}

export function deleteProduct(id: string): boolean {
  const products = getProducts();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) return false;
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(filtered));
  return true;
}

// Blog Posts
export function getBlogPosts(): BlogPost[] {
  if (typeof window === "undefined") return [];
  initializeDefaultData();
  const data = localStorage.getItem(STORAGE_KEYS.blogPosts);
  return data ? JSON.parse(data) : [];
}

export function addBlogPost(post: Omit<BlogPost, "id" | "createdAt" | "updatedAt">): BlogPost {
  const posts = getBlogPosts();
  const newPost: BlogPost = {
    ...post,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  posts.push(newPost);
  localStorage.setItem(STORAGE_KEYS.blogPosts, JSON.stringify(posts));
  return newPost;
}

export function updateBlogPost(id: string, updates: Partial<BlogPost>): BlogPost | null {
  const posts = getBlogPosts();
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) return null;
  posts[index] = {
    ...posts[index],
    ...updates,
    id,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEYS.blogPosts, JSON.stringify(posts));
  return posts[index];
}

export function deleteBlogPost(id: string): boolean {
  const posts = getBlogPosts();
  const filtered = posts.filter((p) => p.id !== id);
  if (filtered.length === posts.length) return false;
  localStorage.setItem(STORAGE_KEYS.blogPosts, JSON.stringify(filtered));
  return true;
}

// Events
export function getEvents(): Event[] {
  if (typeof window === "undefined") return [];
  initializeDefaultData();
  const data = localStorage.getItem(STORAGE_KEYS.events);
  return data ? JSON.parse(data) : [];
}

export function addEvent(event: Omit<Event, "id" | "createdAt" | "updatedAt">): Event {
  const events = getEvents();
  const newEvent: Event = {
    ...event,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  events.push(newEvent);
  localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(events));
  return newEvent;
}

export function updateEvent(id: string, updates: Partial<Event>): Event | null {
  const events = getEvents();
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) return null;
  events[index] = {
    ...events[index],
    ...updates,
    id,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(events));
  return events[index];
}

export function deleteEvent(id: string): boolean {
  const events = getEvents();
  const filtered = events.filter((e) => e.id !== id);
  if (filtered.length === events.length) return false;
  localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(filtered));
  return true;
}

