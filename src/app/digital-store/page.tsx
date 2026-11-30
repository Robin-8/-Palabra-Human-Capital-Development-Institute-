"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Search,
  Package,
  DownloadCloud,
  ShieldCheck,
  SlidersHorizontal,
  X,
  Check,
  ShoppingBag,
  Mail,
  Sparkles,
} from "lucide-react";
import {
  DIGITAL_PRODUCTS,
  DigitalProduct,
  ProductCategory,
} from "@/data/catalog";
import { ProductCard } from "@/components/cards/ProductCard";
import { useStore } from "@/context/StoreContext";

const CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "eBooks",
  "Video Courses",
  "Web Design",
  "Audio Courses",
  "Music",
];

const LICENSES = [
  "All Licenses",
  "Resell Rights",
  "Personal Use",
  "Commercial Use",
] as const;

const CATALOG_BREAKDOWN: {
  label: string;
  count: string;
  category: ProductCategory;
}[] = [
  { label: "eBooks", count: "270 Items", category: "eBooks" },
  { label: "Video Courses", count: "330 Items", category: "Video Courses" },
  { label: "WP & HTML Kits", count: "129 Items", category: "Web Design" },
  { label: "Audio & Music", count: "21+ Packs", category: "Audio Courses" },
];

export default function DigitalStorePage() {
  const { addToCart, showToast } = useStore();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");
  const [selectedLicense, setSelectedLicense] =
    useState<(typeof LICENSES)[number]>("All Licenses");
  const [sortBy, setSortBy] = useState<
    "popular" | "price-asc" | "price-desc" | "rating"
  >("popular");
  const [quickViewProduct, setQuickViewProduct] =
    useState<DigitalProduct | null>(null);

  // Newsletter state
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = DIGITAL_PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesLicense =
        selectedLicense === "All Licenses" || item.license === selectedLicense;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesLicense && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return b.salesCount - a.salesCount;
    });
  }, [search, selectedCategory, selectedLicense, sortBy]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    showToast("Coupon WELCOME90 unlocked!");
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-5">
            <Link href="/" className="hover:text-[#0B1F3A] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-medium text-[#0B1F3A]">Digital Store</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                Marketplace for Creative &amp; Professional Assets
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Digital Store
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Download ready-to-use eBooks, video courses, WordPress themes,
                HTML templates, and audio packs — many with full Resell Rights.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200">
                <Package className="w-4 h-4 text-[#4F46E5]" />
                750+ Digital Products
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200">
                <DownloadCloud className="w-4 h-4 text-[#4F46E5]" />
                Instant Download
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200">
                <ShieldCheck className="w-4 h-4 text-[#4F46E5]" />
                30-Day Money Back
              </span>
            </div>
          </div>

          {/* Catalog Breakdown Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {CATALOG_BREAKDOWN.map((card) => (
              <button
                key={card.label}
                onClick={() => setSelectedCategory(card.category)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  selectedCategory === card.category
                    ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                    : "bg-white text-[#0B1F3A] border-slate-200 hover:border-indigo-200"
                }`}
              >
                <p
                  className={`text-xs font-medium ${
                    selectedCategory === card.category
                      ? "text-indigo-200"
                      : "text-slate-500"
                  }`}
                >
                  {card.count}
                </p>
                <p className="text-base font-bold mt-0.5">{card.label}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Search & Sort Bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search eBooks, themes, courses..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <SlidersHorizontal className="w-4 h-4" />
              <select
                value={selectedLicense}
                onChange={(e) =>
                  setSelectedLicense(
                    e.target.value as (typeof LICENSES)[number]
                  )
                }
                aria-label="Filter by license"
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-[#0B1F3A] focus:outline-none focus:border-[#4F46E5]"
              >
                {LICENSES.map((lic) => (
                  <option key={lic} value={lic}>
                    {lic}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as
                    | "popular"
                    | "price-asc"
                    | "price-desc"
                    | "rating"
                )
              }
              aria-label="Sort products"
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-[#0B1F3A] focus:outline-none focus:border-[#4F46E5]"
            >
              <option value="popular">Sort: Most Popular</option>
              <option value="rating">Sort: Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#4F46E5] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#0B1F3A]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <p className="font-semibold text-[#0B1F3A]">
              No digital products match your current filters
            </p>
            <p className="text-sm text-slate-500">
              Try clearing your search or selecting a different category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
                setSelectedLicense("All Licenses");
              }}
              className="mt-2 px-4 py-2 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="flex flex-col">
                <ProductCard product={product} />
                <button
                  onClick={() => setQuickViewProduct(product)}
                  className="mt-2 text-xs font-medium text-slate-500 hover:text-[#4F46E5] transition-colors self-end cursor-pointer"
                >
                  Quick View &amp; License Details →
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 90% Off Mailing List Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-[#0B1F3A] text-white rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-300">
              <Sparkles className="w-3.5 h-3.5" />
              First Order Offer
            </span>
            <h2 className="text-2xl font-bold">
              Get a 90% Off Coupon on Your First Order
            </h2>
            <p className="text-sm text-slate-300">
              Subscribe to the Palabra HCDI newsletter to unlock an instant
              discount code usable in your shopping cart.
            </p>
          </div>

          {subscribed ? (
            <div className="bg-white/10 border border-white/15 rounded-2xl px-6 py-4 space-y-1">
              <p className="text-xs text-indigo-200 font-medium">
                Your 90% Off Coupon Code:
              </p>
              <p className="text-xl font-mono font-bold tracking-wider text-white">
                WELCOME90
              </p>
              <Link
                href="/cart"
                className="inline-block text-xs text-indigo-300 hover:text-white underline mt-1"
              >
                Apply in Cart →
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
            >
              <div className="relative flex-1 sm:w-72">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-[#0B1F3A] text-sm focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                Get 90% Off Code
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="fixed inset-0 bg-[#0B1F3A]/45 backdrop-blur-xs z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 sm:p-8 z-50"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-block text-xs font-semibold text-[#4F46E5] bg-indigo-50 px-2.5 py-0.5 rounded-full mb-2">
                    {quickViewProduct.category} · {quickViewProduct.license}
                  </span>
                  <h3 className="text-xl font-bold text-[#0B1F3A]">
                    {quickViewProduct.title}
                  </h3>
                </div>
                <button
                  onClick={() => setQuickViewProduct(null)}
                  aria-label="Close quick view"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {quickViewProduct.shortDescription}
              </p>

              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs mb-5">
                <div>
                  <p className="text-slate-400">Format</p>
                  <p className="font-semibold text-[#0B1F3A] mt-0.5">
                    {quickViewProduct.format}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">Download Size</p>
                  <p className="font-semibold text-[#0B1F3A] mt-0.5">
                    {quickViewProduct.fileSize}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {quickViewProduct.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 text-sm text-slate-700"
                  >
                    <Check className="w-4 h-4 text-[#4F46E5] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div>
                  <span className="text-2xl font-bold text-[#0B1F3A]">
                    ${quickViewProduct.price.toFixed(2)}
                  </span>
                  {quickViewProduct.originalPrice && (
                    <span className="ml-2 text-sm text-slate-400 line-through">
                      ${quickViewProduct.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => {
                    addToCart({
                      id: quickViewProduct.id,
                      title: quickViewProduct.title,
                      price: quickViewProduct.price,
                      type: "Digital Product",
                      meta: `${quickViewProduct.category} · ${quickViewProduct.license}`,
                    });
                    setQuickViewProduct(null);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
