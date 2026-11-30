"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Gift,
  Clock,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { FREE_ACADEMIES } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const ACADEMY_COVERS = [
  "/images/cover-marketing.jpg",
  "/images/cover-video-course.jpg",
  "/images/cover-web-design.jpg",
  "/images/cover-ebooks.jpg",
  "/images/cover-audio-music.jpg",
  "/images/hero-platform.jpg",
];

export default function FreeAcademiesPage() {
  const { showToast } = useStore();
  const [enrolledIds, setEnrolledIds] = useState<string[]>([]);

  const handleEnrollAll = (id: string, title: string) => {
    if (!enrolledIds.includes(id)) {
      setEnrolledIds(FREE_ACADEMIES.map((a) => a.id));
      showToast(`Unlocked "${title}" + all 6 Free Academies!`);
    }
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-5">
            <Link href="/" className="hover:text-[#0B1F3A] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-medium text-[#0B1F3A]">Free Academies</span>
          </nav>

          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-[#4F46E5] text-xs font-semibold">
              <Gift className="w-3.5 h-3.5" />
              100% Free Training Access
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              6 Free Academies (7+ Hours Each)
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              All Academies are available under the same Member Dashboard. When
              you register for just one, you automatically unlock access to all
              six training tracks.
            </p>
          </div>
        </div>
      </section>

      {/* Academies Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {enrolledIds.length > 0 && (
          <div className="mb-8 p-5 rounded-2xl bg-indigo-50 border border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#4F46E5] shrink-0" />
              <div>
                <p className="text-sm font-bold text-[#0B1F3A]">
                  All 6 Free Academies Unlocked in Your Account
                </p>
                <p className="text-xs text-slate-600">
                  Your free training tracks are now ready in the Member
                  Dashboard.
                </p>
              </div>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4F46E5] text-white text-xs font-semibold whitespace-nowrap self-start sm:self-auto"
            >
              Open Dashboard
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FREE_ACADEMIES.map((academy, idx) => {
            const unlocked = enrolledIds.includes(academy.id);
            return (
              <div
                key={academy.id}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-indigo-200 hover:shadow-lg transition-all"
              >
                <div>
                  <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={ACADEMY_COVERS[idx % ACADEMY_COVERS.length]}
                      alt={academy.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/55 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#0B1F3A]">
                        {academy.topic}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-600 text-white">
                        FREE
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h2 className="text-lg font-bold text-[#0B1F3A] mb-2">
                      {academy.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">
                      {academy.description}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#4F46E5]" />
                        {academy.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-[#4F46E5]" />
                        {academy.lessons} lessons
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  {unlocked ? (
                    <Link
                      href="/dashboard"
                      className="w-full py-2.5 px-4 rounded-xl bg-indigo-50 text-[#4F46E5] border border-indigo-200 text-xs font-semibold flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Unlocked — Go to Dashboard
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleEnrollAll(academy.id, academy.title)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#0B1F3A] hover:bg-[#4F46E5] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      Register Free Access
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
