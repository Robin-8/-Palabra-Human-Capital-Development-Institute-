"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronRight,
  ChevronDown,
  BookOpen,
  Clock,
  Award,
  Star,
  Users,
  ShoppingBag,
  Heart,
  PlayCircle,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Course } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const COURSE_COVER: Record<Course["category"], string> = {
  "Social Media": "/images/cover-marketing.jpg",
  "SEO & Traffic": "/images/cover-web-design.jpg",
  "Email & Funnels": "/images/cover-video-course.jpg",
  "Personal Growth": "/images/cover-ebooks.jpg",
};

export function CourseDetailClient({ course }: { course: Course }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [openModuleIndex, setOpenModuleIndex] = useState<number>(0);

  const wishlisted = isInWishlist(course.id);

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-10rem)]">
      {/* Dark Navy Course Header */}
      <section className="bg-[#0B1F3A] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link
              href="/e-learning"
              className="hover:text-white transition-colors"
            >
              e-Learning
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white font-medium truncate">
              {course.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#23ACE0] text-white">
                  {course.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-slate-200">
                  {course.level}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                {course.title}
              </h1>

              <p className="text-slate-300 text-base leading-relaxed">
                {course.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <strong className="text-white">{course.rating}</strong> rating
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-sky-300" />
                  {course.studentsCount.toLocaleString()} students
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-sky-300" />
                  {course.lessons} lessons
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-sky-300" />
                  {course.duration}
                </span>
              </div>

              <p className="text-xs text-slate-400 pt-1">
                Instructor:{" "}
                <span className="text-slate-200 font-medium">
                  {course.instructor}
                </span>
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-16/10 rounded-2xl overflow-hidden border border-white/15 shadow-xl">
                <Image
                  src={COURSE_COVER[course.category]}
                  alt={course.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[#0B1F3A]/35 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/95 text-[#23ACE0] flex items-center justify-center shadow-lg">
                    <PlayCircle className="w-7 h-7" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enrollment Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left: Curriculum & Highlights */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#0B1F3A] mb-4">
                What You&apos;ll Learn
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#23ACE0] shrink-0 mt-0.5" />
                  <span>Step-by-step practical implementation frameworks</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#23ACE0] shrink-0 mt-0.5" />
                  <span>Self-paced HD video lessons with lifetime access</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#23ACE0] shrink-0 mt-0.5" />
                  <span>Progress tracking inside your Member Dashboard</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#23ACE0] shrink-0 mt-0.5" />
                  <span>Verified Certificate of Completion</span>
                </div>
              </div>
            </div>

            {/* Curriculum Accordion */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#0B1F3A] mb-5">
                Course Curriculum
              </h2>
              <div className="space-y-3">
                {course.modules.map((mod, idx) => {
                  const isOpen = openModuleIndex === idx;
                  return (
                    <div
                      key={mod.title}
                      className="rounded-xl border border-slate-200 overflow-hidden"
                    >
                      <button
                        onClick={() =>
                          setOpenModuleIndex(isOpen ? -1 : idx)
                        }
                        className="w-full px-5 py-4 bg-slate-50 hover:bg-slate-100 flex items-center justify-between text-left transition-colors cursor-pointer"
                      >
                        <span className="font-semibold text-sm text-[#0B1F3A]">
                          {mod.title}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""
                            }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 py-3 bg-white divide-y divide-slate-100">
                          {mod.lessons.map((lesson) => (
                            <div
                              key={lesson}
                              className="py-2.5 flex items-center gap-3 text-sm text-slate-600"
                            >
                              <PlayCircle className="w-4 h-4 text-[#23ACE0] shrink-0" />
                              <span>{lesson}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Enrollment Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 sticky top-24">
            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl font-bold text-[#0B1F3A]">
                ${course.price.toFixed(2)}
              </span>
              {course.originalPrice && (
                <span className="text-sm text-slate-400 line-through">
                  ${course.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <div className="space-y-2.5">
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
                className="w-full py-3 px-4 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Enroll Now — Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(course.id, course.title)}
                className={`w-full py-2.5 px-4 rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${wishlisted
                  ? "border-sky-200 bg-sky-50 text-[#23ACE0]"
                  : "border-slate-200 hover:bg-slate-50 text-[#0B1F3A]"
                  }`}
              >
                <Heart
                  className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`}
                />
                {wishlisted ? "Saved in Wishlist" : "Save to Wishlist"}
              </button>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#23ACE0]" />
                <span>{course.lessons} on-demand video lessons</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#23ACE0]" />
                <span>{course.duration} total runtime</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#23ACE0]" />
                <span>Certificate of Completion included</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-100 space-y-1.5">
              <p className="text-xs font-semibold text-[#0B1F3A] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#23ACE0]" />
                Included in All-Access Lifetime
              </p>
              <p className="text-xs text-slate-600">
                Get this course + 249 more + 750 digital products for \$97
                one-time.
              </p>
              <Link
                href="/membership"
                className="inline-block text-xs font-semibold text-[#23ACE0] hover:underline pt-1"
              >
                View Membership Levels →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
