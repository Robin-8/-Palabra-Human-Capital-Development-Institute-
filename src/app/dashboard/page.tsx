"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  LayoutDashboard,
  BookOpen,
  Download,
  Award,
  Settings,
  Sparkles,
  CheckCircle2,
  PlayCircle,
  FileDown,
  X,
} from "lucide-react";
import { COURSES, DIGITAL_PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

type TabKey = "overview" | "courses" | "downloads" | "certificates" | "settings";

const SIDEBAR_ITEMS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  {
    key: "overview",
    label: "Overview",
    icon: <LayoutDashboard className="w-4 h-4" />,
  },
  {
    key: "courses",
    label: "My Courses",
    icon: <BookOpen className="w-4 h-4" />,
  },
  {
    key: "downloads",
    label: "Digital Downloads",
    icon: <Download className="w-4 h-4" />,
  },
  {
    key: "certificates",
    label: "Certificates",
    icon: <Award className="w-4 h-4" />,
  },
  {
    key: "settings",
    label: "Account Settings",
    icon: <Settings className="w-4 h-4" />,
  },
];

export default function DashboardPage() {
  const { showToast } = useStore();
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [courseProgress, setCourseProgress] = useState<Record<string, number>>({
    "c-1": 65,
    "c-2": 100,
    "c-3": 35,
    "c-4": 15,
  });
  const [previewCert, setPreviewCert] = useState<string | null>(null);
  const [profileName, setProfileName] = useState("Jordan Ellis");
  const [profileEmail, setProfileEmail] = useState("jordan@example.com");

  const enrolledCourses = COURSES.slice(0, 4);
  const completedCount = Object.values(courseProgress).filter(
    (v) => v === 100
  ).length;

  const advanceCourse = (id: string, title: string) => {
    const current = courseProgress[id] ?? 0;
    const next = Math.min(100, current + 20);
    setCourseProgress((prev) => ({ ...prev, [id]: next }));
    showToast(
      next === 100
        ? `Completed "${title}"! Certificate unlocked.`
        : `Updated progress for "${title}" (${next}%)`
    );
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-10rem)] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-[#0B1F3A] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-medium text-[#0B1F3A]">Member Dashboard</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
            <div className="p-3.5 rounded-xl bg-[#0B1F3A] text-white space-y-1">
              <p className="text-[11px] uppercase tracking-wider text-sky-300 font-semibold flex items-center gap-1">
           
                All-Access Lifetime
              </p>
              <p className="font-bold text-sm">{profileName}</p>
              <p className="text-xs text-slate-300 truncate">{profileEmail}</p>
            </div>

            <nav className="space-y-1">
              {SIDEBAR_ITEMS.map((item) => {
                const active = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => setActiveTab(item.key)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-sky-50 text-[#23ACE0]"
                        : "text-slate-600 hover:bg-slate-50 hover:text-[#0B1F3A]"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <Link
                href="/admin"
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-[#23ACE0] transition-colors mt-2 border-t border-slate-100 pt-3"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Admin Console →</span>
              </Link>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-6">
            {activeTab === "overview" && (
              <>
                {/* KPI Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-white rounded-2xl border border-slate-200 p-5">
                    <p className="text-xs text-slate-500">Enrolled Courses</p>
                    <p className="text-2xl font-bold text-[#0B1F3A] mt-1">
                      {enrolledCourses.length}
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-200 p-5">
                    <p className="text-xs text-slate-500">Completed</p>
                    <p className="text-2xl font-bold text-[#23ACE0] mt-1">
                      {completedCount}
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-200 p-5">
                    <p className="text-xs text-slate-500">Digital Library</p>
                    <p className="text-2xl font-bold text-[#0B1F3A] mt-1">
                      750+
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-200 p-5">
                    <p className="text-xs text-slate-500">Certificates</p>
                    <p className="text-2xl font-bold text-[#0B1F3A] mt-1">
                      {completedCount}
                    </p>
                  </div>
                </div>

                {/* Recent Courses */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#0B1F3A]">
                      Continue Learning
                    </h2>
                    <button
                      onClick={() => setActiveTab("courses")}
                      className="text-xs font-semibold text-[#23ACE0] hover:underline cursor-pointer"
                    >
                      View All →
                    </button>
                  </div>

                  <div className="space-y-3">
                    {enrolledCourses.slice(0, 3).map((course) => {
                      const pct = courseProgress[course.id] ?? 0;
                      return (
                        <div
                          key={course.id}
                          className="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <Link
                                href={`/e-learning/${course.slug}`}
                                className="font-semibold text-sm text-[#0B1F3A] hover:text-[#23ACE0]"
                              >
                                {course.title}
                              </Link>
                              <span className="text-xs font-semibold text-[#23ACE0]">
                                {pct}%
                              </span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full bg-[#23ACE0] rounded-full transition-all duration-300"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                          <button
                            onClick={() => advanceCourse(course.id, course.title)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1F3A] hover:bg-[#23ACE0] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                          >
                            <PlayCircle className="w-3.5 h-3.5" />
                            {pct === 100 ? "Completed" : "Continue Lesson"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {activeTab === "courses" && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#0B1F3A]">
                  My Enrolled Courses
                </h2>
                <div className="space-y-3">
                  {enrolledCourses.map((course) => {
                    const pct = courseProgress[course.id] ?? 0;
                    return (
                      <div
                        key={course.id}
                        className="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center justify-between">
                            <Link
                              href={`/e-learning/${course.slug}`}
                              className="font-semibold text-sm text-[#0B1F3A] hover:text-[#23ACE0]"
                            >
                              {course.title}
                            </Link>
                            <span className="text-xs font-semibold text-[#23ACE0]">
                              {pct}%
                            </span>
                          </div>
                          <p className="text-xs text-slate-500">
                            {course.lessons} lessons · {course.duration}
                          </p>
                          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full bg-[#23ACE0] rounded-full transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                        <button
                          onClick={() => advanceCourse(course.id, course.title)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                        >
                          {pct === 100 ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Completed
                            </>
                          ) : (
                            <>
                              <PlayCircle className="w-3.5 h-3.5" />
                              +20% Progress
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === "downloads" && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#0B1F3A]">
                  Digital Store Downloads
                </h2>
                <div className="divide-y divide-slate-100">
                  {DIGITAL_PRODUCTS.slice(0, 6).map((item) => (
                    <div
                      key={item.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-semibold text-sm text-[#0B1F3A]">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.format} · {item.fileSize} ·{" "}
                          <span className="text-[#23ACE0] font-medium">
                            {item.license}
                          </span>
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          showToast(`Starting download: ${item.title}`)
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-[#23ACE0] hover:text-[#23ACE0] text-xs font-semibold text-[#0B1F3A] transition-colors self-start sm:self-auto cursor-pointer"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        Download Pack
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "certificates" && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#0B1F3A]">
                  Earned Certificates
                </h2>
                {completedCount === 0 ? (
                  <p className="text-sm text-slate-500 py-6">
                    Complete 100% of any course in &ldquo;My Courses&rdquo; to
                    unlock your Certificate of Completion.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {enrolledCourses
                      .filter((c) => courseProgress[c.id] === 100)
                      .map((course) => (
                        <div
                          key={course.id}
                          className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3"
                        >
                          <div className="flex items-center gap-2 text-[#23ACE0]">
                            <Award className="w-5 h-5" />
                            <span className="text-xs font-semibold uppercase tracking-wider">
                              Certificate of Completion
                            </span>
                          </div>
                          <h3 className="font-bold text-[#0B1F3A]">
                            {course.title}
                          </h3>
                          <p className="text-xs text-slate-500">
                            Awarded to {profileName} · Palabra HCDI
                          </p>
                          <button
                            onClick={() => setPreviewCert(course.title)}
                            className="px-3.5 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#23ACE0] transition-colors cursor-pointer"
                          >
                            Preview Certificate
                          </button>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "settings" && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                <h2 className="text-lg font-bold text-[#0B1F3A]">
                  Account Settings
                </h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    showToast("Account profile updated (prototype)!");
                  }}
                  className="space-y-4 max-w-md"
                >
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Display Name
                    </label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Certificate Preview Modal */}
      {previewCert && (
        <div className="fixed inset-0 bg-[#0B1F3A]/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-8 border-4 border-[#0B1F3A] text-center space-y-4 relative shadow-2xl">
            <button
              onClick={() => setPreviewCert(null)}
              aria-label="Close certificate preview"
              className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <Award className="w-10 h-10 text-[#23ACE0] mx-auto" />
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Palabra Human Capital Development Institute
            </p>
            <h3 className="text-2xl font-bold text-[#0B1F3A]">
              Certificate of Completion
            </h3>
            <p className="text-sm text-slate-600">
              This certifies that{" "}
              <strong className="text-[#0B1F3A]">{profileName}</strong> has
              successfully completed
            </p>
            <p className="text-lg font-bold text-[#23ACE0]">{previewCert}</p>
            <p className="text-xs text-slate-400 pt-2">
              Issued November 2026 · Verified Prototype Credential
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
