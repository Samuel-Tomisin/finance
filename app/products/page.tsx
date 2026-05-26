"use client";

import { useState } from "react";
import { Heart, ShoppingCart, Star, Zap } from "lucide-react";

type Category = "All" | "Running" | "Hiking" | "Training";

interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  category: Exclude<Category, "All">;
  tag: string;
  tagColor: string;
  gradient: string;
  accentColor: string;
  imageEmoji: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "AirMax Pro 90",
    brand: "Keep Questing",
    price: 189,
    originalPrice: 240,
    rating: 4.8,
    reviews: 312,
    category: "Running",
    tag: "Bestseller",
    tagColor: "bg-orange-500",
    gradient: "from-slate-100 to-yellow-50",
    accentColor: "#f97316",
    imageEmoji: "👟",
  },
  {
    id: 2,
    name: "TrailBlazer X",
    brand: "Keep Questing",
    price: 210,
    originalPrice: 260,
    rating: 4.6,
    reviews: 198,
    category: "Hiking",
    tag: "New",
    tagColor: "bg-amber-600",
    gradient: "from-amber-50 to-stone-100",
    accentColor: "#b45309",
    imageEmoji: "🥾",
  },
  {
    id: 3,
    name: "Summit Dark",
    brand: "Keep Questing",
    price: 225,
    originalPrice: 280,
    rating: 4.9,
    reviews: 427,
    category: "Hiking",
    tag: "Top Rated",
    tagColor: "bg-blue-600",
    gradient: "from-slate-200 to-blue-50",
    accentColor: "#2563eb",
    imageEmoji: "⛰️",
  },
  {
    id: 4,
    name: "Response Elite",
    brand: "Keep Questing",
    price: 175,
    originalPrice: 220,
    rating: 4.7,
    reviews: 256,
    category: "Training",
    tag: "Sale",
    tagColor: "bg-teal-600",
    gradient: "from-teal-50 to-slate-100",
    accentColor: "#0d9488",
    imageEmoji: "⚡",
  },
];

const categories: Category[] = ["All", "Running", "Hiking", "Training"];

export default function ShoeProductGrid() {
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [addedToCart, setAddedToCart] = useState<Set<number>>(new Set());

  const toggleLike = (id: number) => {
    setLiked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleAddToCart = (id: number) => {
    setAddedToCart((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setAddedToCart((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 1500);
  };

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div
      className="min-h-screen bg-[#0f0f0f] px-4 py-10 sm:px-6 lg:px-10"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Bebas+Neue&display=swap');

        .card-hover {
          transition: transform 0.3s cubic-bezier(.22,.68,0,1.2), box-shadow 0.3s ease;
        }
        .card-hover:hover {
          transform: translateY(-6px) scale(1.01);
          box-shadow: 0 24px 48px rgba(0,0,0,0.5);
        }
        .shoe-img {
          transition: transform 0.4s cubic-bezier(.22,.68,0,1.2);
        }
        .card-hover:hover .shoe-img {
          transform: scale(1.12) rotate(-3deg);
        }
        .like-btn {
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .like-btn:active {
          transform: scale(1.35);
        }
        .cart-btn {
          transition: background 0.2s ease, transform 0.15s ease;
        }
        .cart-btn:active {
          transform: scale(0.96);
        }
        .tag-badge {
          animation: fadeSlideIn 0.4s ease both;
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .pill-btn {
          transition: background 0.2s ease, color 0.2s ease, transform 0.15s ease;
        }
        .pill-btn:active { transform: scale(0.95); }
      `}</style>

      {/* PAGE HEADER */}
      <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">
            Keep Questing
          </p>
          <h1
            className="text-5xl leading-none text-white sm:text-6xl lg:text-7xl"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.02em" }}
          >
            New Drops
          </h1>
        </div>
        <p className="text-sm text-gray-500">{filtered.length} styles available</p>
      </div>

      {/* CATEGORY FILTERS */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`pill-btn rounded-full px-5 py-2 text-sm font-semibold ${
              activeCategory === cat
                ? "bg-orange-500 text-white"
                : "bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isLiked={liked.has(product.id)}
            onToggleLike={() => toggleLike(product.id)}
            inCart={addedToCart.has(product.id)}
            onAddToCart={() => handleAddToCart(product.id)}
          />
        ))}
      </div>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  isLiked: boolean;
  onToggleLike: () => void;
  inCart: boolean;
  onAddToCart: () => void;
}

function ProductCard({ product, isLiked, onToggleLike, inCart, onAddToCart }: ProductCardProps) {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="card-hover group relative flex flex-col overflow-hidden rounded-3xl bg-[#1a1a1a] border border-white/5">

      {/* IMAGE AREA */}
      <div className={`relative flex items-center justify-center bg-gradient-to-br ${product.gradient} px-6 pt-8 pb-4`} style={{ minHeight: 200 }}>

        {/* TAG */}
        <span className={`tag-badge absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white ${product.tagColor}`}>
          {product.tag}
        </span>

        {/* LIKE */}
        <button
          onClick={onToggleLike}
          className="like-btn absolute right-3 top-3 rounded-full bg-white/80 p-2 backdrop-blur-sm"
          aria-label="Toggle like"
        >
          <Heart
            size={15}
            className={isLiked ? "fill-red-500 text-red-500" : "text-gray-400"}
          />
        </button>

        {/* DISCOUNT BADGE */}
        <span className="absolute bottom-3 right-3 rounded-lg bg-black/70 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
          -{discount}%
        </span>

        {/* SHOE ILLUSTRATION */}
        <div className="shoe-img text-8xl select-none" role="img" aria-label={product.name}>
          {product.imageEmoji}
        </div>
      </div>

      {/* INFO AREA */}
      <div className="flex flex-1 flex-col gap-3 p-4">

        {/* Brand + Category */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">
            {product.brand}
          </span>
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{ background: `${product.accentColor}22`, color: product.accentColor }}
          >
            {product.category}
          </span>
        </div>

        {/* Name */}
        <h3 className="text-base font-semibold leading-tight text-white">{product.name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={11}
                className={
                  i < Math.round(product.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "fill-gray-700 text-gray-700"
                }
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Price + CTA */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-col">
            <span className="text-xl font-bold text-white">${product.price}</span>
            <span className="text-xs text-gray-600 line-through">${product.originalPrice}</span>
          </div>

          <button
            onClick={onAddToCart}
            className={`cart-btn flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-bold text-white ${
              inCart ? "bg-green-600" : "bg-orange-500 hover:bg-orange-400"
            }`}
          >
            {inCart ? (
              <>✓ Added</>
            ) : (
              <>
                <ShoppingCart size={13} />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}