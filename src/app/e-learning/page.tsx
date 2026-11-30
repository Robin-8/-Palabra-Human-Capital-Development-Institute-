"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Search,
  GraduationCap,
  Award,
  BookOpen,
  Users,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Course } from "@/data/catalog";
import { CourseCard } from "@/components/cards/CourseCard";
import { useStore } from "@/context/StoreContext";

const COURSE_CATEGORIES: ("All" | Course["category"])[] = [
  "All",
  "Social Media",
  "SEO & Traffic",
  "Email & Funnels",
  "Personal Growth",
];

const LEVELS: ("All Levels" | Course["level"])[] = [
  "All Levels",
  "Beginner",
  "Intermediate",
];

export default function ELearningPage() {
  const { showToast, courses } = useStore();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | Course["category"]
  >("All");
  const [selectedLevel, setSelectedLevel] = useState<
    "All Levels" | Course["level"]
  >("All Levels");
  const [instructorEmail, setInstructorEmail] = useState("");
  const [instructorApplied, setInstructorApplied] = useState(false);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCategory =
        selectedCategory === "All" || course.category === selectedCategory;
      const matchesLevel =
        selectedLevel === "All Levels" || course.level === selectedLevel;
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q);
      return matchesCategory && matchesLevel && matchesQuery;
    });
  }, [courses, search, selectedCategory, selectedLevel]);

  const handleInstructorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!instructorEmail.trim()) return;
    setInstructorApplied(true);
    showToast("Instructor application received (prototype)!");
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
            <span className="font-medium text-[#0B1F3A]">e-Learning</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#23ACE0]">
                Palabra HCDI Online Academy
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Choose to Learn a New Skill Today
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Build your business and your career from home with self-paced
                video courses, progress tracking, and verified certificates of
                completion.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200">
                <BookOpen className="w-4 h-4 text-[#23ACE0]" />
                250+ Video Courses
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200">
                <Award className="w-4 h-4 text-[#23ACE0]" />
                Certificates Included
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200">
                <Users className="w-4 h-4 text-[#23ACE0]" />
                2,800+ Lessons
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses (e.g., SEO, Facebook, Email)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
            />
          </div>

          <select
            value={selectedLevel}
            onChange={(e) =>
              setSelectedLevel(
                e.target.value as "All Levels" | Course["level"]
              )
            }
            aria-label="Filter by difficulty level"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0] self-start"
          >
            {LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {COURSE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#23ACE0] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#0B1F3A]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        {filteredCourses.length === 0 ? (
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <p className="font-semibold text-[#0B1F3A]">
              No courses match your filters
            </p>
            <p className="text-sm text-slate-500">
              Try clearing your search or selecting a different topic.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
                setSelectedLevel("All Levels");
              }}
              className="mt-2 px-4 py-2 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>

      {/* Become an Instructor Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-[#0B1F3A] text-white rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <GraduationCap className="w-4 h-4" />
              Teach With Palabra HCDI
            </span>
            <h2 className="text-2xl font-bold">
              Become One of Our Instructors
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Share your expertise with thousands of learners worldwide.
              Instructor registration is free and includes course hosting,
              student analytics, and certificate issuance.
            </p>
          </div>

          {instructorApplied ? (
            <div className="bg-white/10 border border-white/15 rounded-2xl px-6 py-4 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-sky-300 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Application Received
                </p>
                <p className="text-xs text-slate-300">
                  Our faculty onboarding team will contact {instructorEmail}.
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleInstructorSubmit}
              className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
            >
              <input
                type="email"
                required
                value={instructorEmail}
                onChange={(e) => setInstructorEmail(e.target.value)}
                placeholder="Your email to start teaching"
                className="flex-1 sm:w-72 px-4 py-3 rounded-xl bg-white text-[#0B1F3A] text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                Start Teaching Today
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
