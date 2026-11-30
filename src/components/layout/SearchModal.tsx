"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, BookOpen, Package, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { DIGITAL_PRODUCTS, COURSES } from "@/data/catalog";

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        products: DIGITAL_PRODUCTS.slice(0, 3),
        courses: COURSES.slice(0, 3),
      };
    }
    return {
      products: DIGITAL_PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      ).slice(0, 4),
      courses: COURSES.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.shortDescription.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [query]);

  const close = () => {
    setIsSearchOpen(false);
    setQuery("");
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 bg-[#0B1F3A]/45 backdrop-blur-xs z-50"
          />
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed top-16 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden"
          >
            {/* Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search eBooks, courses, WordPress themes, SEO..."
                className="w-full text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none"
              />
              <button
                onClick={close}
                aria-label="Close search"
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                  {query ? "Matching Digital Products" : "Popular Digital Products"}
                </p>
                {results.products.length === 0 ? (
                  <p className="text-sm text-slate-500 py-2">
                    No matching digital products found.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {results.products.map((product) => (
                      <Link
                        key={product.id}
                        href={`/digital-store?highlight=${product.slug}`}
                        onClick={close}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#4F46E5] flex items-center justify-center shrink-0">
                            <Package className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#0B1F3A] truncate">
                              {product.title}
                            </p>
                            <p className="text-xs text-slate-500">
                              {product.category} · {product.license}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-sm font-semibold text-[#0B1F3A]">
                            ${product.price.toFixed(2)}
                          </span>
                          <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#4F46E5] transition-colors" />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                  {query ? "Matching e-Learning Courses" : "Featured Courses"}
                </p>
                {results.courses.length === 0 ? (
                  <p className="text-sm text-slate-500 py-2">
                    No matching courses found.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {results.courses.map((course) => (
                      <Link
                        key={course.id}
                        href={`/e-learning/${course.slug}`}
                        onClick={close}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 text-[#0B1F3A] flex items-center justify-center shrink-0">
                            <BookOpen className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#0B1F3A] truncate">
                              {course.title}
                            </p>
                            <p className="text-xs text-slate-500">
                              {course.level} · {course.lessons} lessons ·{" "}
                              {course.duration}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-sm font-semibold text-[#0B1F3A]">
                            ${course.price.toFixed(2)}
                          </span>
                          <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#4F46E5] transition-colors" />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
