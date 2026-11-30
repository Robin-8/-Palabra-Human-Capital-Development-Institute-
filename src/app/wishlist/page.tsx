"use client";

import Link from "next/link";
import { ChevronRight, Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { DIGITAL_PRODUCTS, COURSES } from "@/data/catalog";
import { ProductCard } from "@/components/cards/ProductCard";
import { CourseCard } from "@/components/cards/CourseCard";

export default function WishlistPage() {
  const { wishlistIds } = useStore();

  const savedProducts = DIGITAL_PRODUCTS.filter((p) =>
    wishlistIds.includes(p.id)
  );
  const savedCourses = COURSES.filter((c) => wishlistIds.includes(c.id));
  const totalSaved = savedProducts.length + savedCourses.length;

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-10rem)] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-[#0B1F3A] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-medium text-[#0B1F3A]">Wishlist</span>
        </nav>

        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
            Saved Wishlist ({totalSaved})
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Items you&apos;ve bookmarked across the Digital Store and e-Learning
            Academy.
          </p>
        </div>

        {totalSaved === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-xl mx-auto space-y-4">
            <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-[#0B1F3A]">
              Your wishlist is empty
            </h2>
            <p className="text-sm text-slate-500">
              Click the heart icon on any digital product or course to save it
              here for later.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <Link
                href="/digital-store"
                className="px-4 py-2.5 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#132d52] transition-colors"
              >
                Browse Digital Store
              </Link>
              <Link
                href="/e-learning"
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-[#0B1F3A] text-xs font-semibold hover:bg-slate-50 transition-colors"
              >
                Browse Courses
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {savedProducts.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-[#0B1F3A] mb-4">
                  Digital Products ({savedProducts.length})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}

            {savedCourses.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-[#0B1F3A] mb-4">
                  e-Learning Courses ({savedCourses.length})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {savedCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
