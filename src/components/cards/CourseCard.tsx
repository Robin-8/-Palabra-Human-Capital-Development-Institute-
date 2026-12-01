"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag, Star, BookOpen, Clock, Play } from "lucide-react";
import { Course } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const COURSE_COVER: Record<Course["category"], string> = {
  "Social Media": "/images/cover-marketing.jpg",
  "SEO & Traffic": "/images/cover-web-design.jpg",
  "Email & Funnels": "/images/cover-video-course.jpg",
  "Personal Growth": "/images/cover-ebooks.jpg",
};

export function CourseCard({ course }: { course: Course }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(course.id);

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-sky-200 hover:shadow-lg transition-all duration-200">
      <div>
        {/* Visual Course Thumbnail */}
        <Link
          href={`/e-learning/${course.slug}`}
          className="relative aspect-16/10 w-full block overflow-hidden bg-[#0B1F3A]"
        >
          <Image
            src={COURSE_COVER[course.category]}
            alt={course.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/65 via-[#0B1F3A]/15 to-transparent" />

          {/* Top Pills */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#0B1F3A] shadow-xs">
              {course.level}
            </span>
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleWishlist(course.id, course.title);
              }}
              aria-label={
                wishlisted ? "Remove from wishlist" : "Save to wishlist"
              }
              className={`p-1.5 rounded-full backdrop-blur-xs transition-colors cursor-pointer ${wishlisted
                  ? "bg-[#23ACE0] text-white"
                  : "bg-white/90 text-slate-600 hover:text-[#23ACE0]"
                }`}
            >
              <Heart
                className={`w-3.5 h-3.5 ${wishlisted ? "fill-current" : ""}`}
              />
            </button>
          </div>

          {/* Center Subtle Play Badge */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-11 h-11 rounded-full bg-white/95 text-[#23ACE0] flex items-center justify-center shadow-lg">
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </div>
          </div>

          <span className="absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-wider text-sky-200">
            {course.category}
          </span>
        </Link>

        {/* Concise Body */}
        <div className="p-5 space-y-2.5">
          <Link
            href={`/e-learning/${course.slug}`}
            className="block font-semibold text-base leading-snug text-[#0B1F3A] group-hover:text-[#23ACE0] transition-colors line-clamp-1"
          >
            {course.title}
          </Link>

          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-[#23ACE0]" />
              {course.lessons} lessons
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#23ACE0]" />
              {course.duration}
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-1 text-xs text-slate-500 mb-0.5">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="font-semibold text-[#0B1F3A]">{course.rating}</span>
            <span>({course.studentsCount})</span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-[#0B1F3A]">
              ${course.price.toFixed(2)}
            </span>
            {course.originalPrice && (
              <span className="text-xs text-slate-400 line-through">
                ${course.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => {
            addToCart({
              id: course.id,
              title: course.title,
              price: course.price,
              type: "e-Learning Course",
              meta: `${course.lessons} lessons · ${course.duration}`,
            });
            router.push("/cart");
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Enroll
        </button>
      </div>
    </div>
  );
}
