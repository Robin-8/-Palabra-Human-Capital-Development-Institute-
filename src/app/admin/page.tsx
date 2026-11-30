"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Package,
  DollarSign,
  TrendingUp,
  Plus,
  Pencil,
  Trash2,
  Search,
  Bell,
  ArrowLeft,
  Menu,
  X,
  ShieldAlert,
  ArrowUpRight,
} from "lucide-react";
import { Course, DIGITAL_PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { PalabraEmblem } from "@/components/ui/PalabraLogo";

type AdminTab = "overview" | "courses" | "orders" | "products";
type TimeRange = "30D" | "6M" | "1Y";

const COURSE_COVER: Record<Course["category"], string> = {
  "Social Media": "/images/cover-marketing.jpg",
  "SEO & Traffic": "/images/cover-web-design.jpg",
  "Email & Funnels": "/images/cover-video-course.jpg",
  "Personal Growth": "/images/cover-ebooks.jpg",
};

const REVENUE_SERIES: Record<
  TimeRange,
  { labels: string[]; values: number[]; total: string; delta: string }
> = {
  "30D": {
    labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4"],
    values: [2150, 2680, 2490, 3120],
    total: "$10,440",
    delta: "+14.2%",
  },
  "6M": {
    labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    values: [5400, 6850, 7200, 8900, 10450, 10120],
    total: "$48,920",
    delta: "+18.4%",
  },
  "1Y": {
    labels: ["Q1", "Q2", "Q3", "Q4"],
    values: [16200, 21400, 26800, 34900],
    total: "$99,300",
    delta: "+31.6%",
  },
};

const RECENT_ORDERS = [
  {
    id: "ORD-4821",
    student: "Elena Rostova",
    email: "elena.r@example.com",
    item: "Digital Store + e-Learning ($97 Lifetime)",
    amount: 97.0,
    date: "Today, 10:15 AM",
    status: "Completed",
  },
  {
    id: "ORD-4820",
    student: "Marcus Vance",
    email: "marcus.v@example.com",
    item: "SEO Marketing Hero",
    amount: 27.0,
    date: "Today, 09:42 AM",
    status: "Completed",
  },
  {
    id: "ORD-4819",
    student: "Priya Nair",
    email: "priya.n@example.com",
    item: "Digital Store Lifetime ($77)",
    amount: 77.0,
    date: "Yesterday",
    status: "Completed",
  },
  {
    id: "ORD-4818",
    student: "David Kim",
    email: "david.k@example.com",
    item: "AI for Entrepreneurs (eBook)",
    amount: 4.95,
    date: "Yesterday",
    status: "Completed",
  },
  {
    id: "ORD-4817",
    student: "Sofia Alvarez",
    email: "sofia.a@example.com",
    item: "Instagram Marketing Hero",
    amount: 7.0,
    date: "2 days ago",
    status: "Completed",
  },
];

function RevenueAreaChart({ range }: { range: TimeRange }) {
  const series = REVENUE_SERIES[range];
  const maxVal = Math.max(...series.values) * 1.15;
  const width = 560;
  const height = 190;
  const padX = 24;
  const padY = 18;
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;

  const points = series.values.map((v, i) => {
    const x =
      series.values.length === 1
        ? width / 2
        : padX + (i / (series.values.length - 1)) * usableW;
    const y = height - padY - (v / maxVal) * usableH;
    return { x, y, v, label: series.labels[i] };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${
    height - padY
  } L ${points[0].x} ${height - padY} Z`;

  return (
    <div className="space-y-3">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-48 overflow-visible"
      >
        <defs>
          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#23ACE0" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#23ACE0" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Subtle Horizontal Gridlines */}
        {[0.25, 0.5, 0.75, 1].map((t) => {
          const y = height - padY - t * usableH;
          return (
            <line
              key={t}
              x1={padX}
              y1={y}
              x2={width - padX}
              y2={y}
              stroke="#E2E8F0"
              strokeDasharray="4 4"
            />
          );
        })}

        <path d={areaPath} fill="url(#revGrad)" />
        <path
          d={linePath}
          fill="none"
          stroke="#23ACE0"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((p) => (
          <g key={p.label}>
            <circle
              cx={p.x}
              cy={p.y}
              r="5"
              fill="#FFFFFF"
              stroke="#23ACE0"
              strokeWidth="2.5"
            />
            <text
              x={p.x}
              y={p.y - 12}
              textAnchor="middle"
              className="fill-[#0B1F3A] text-[10px] font-semibold"
            >
              ${(p.v / 1000).toFixed(1)}k
            </text>
          </g>
        ))}
      </svg>

      <div className="flex items-center justify-between px-4 text-xs text-slate-500">
        {series.labels.map((lbl) => (
          <span key={lbl}>{lbl}</span>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { courses, addCourse, updateCourse, deleteCourse } = useStore();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [timeRange, setTimeRange] = useState<TimeRange>("6M");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Add / Edit Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Course["category"]>("Social Media");
  const [level, setLevel] = useState<Course["level"]>("Beginner");
  const [price, setPrice] = useState("27");
  const [lessons, setLessons] = useState("16");
  const [duration, setDuration] = useState("3h 00m");
  const [shortDescription, setShortDescription] = useState("");

  // Delete Confirmation Modal
  const [deleteTarget, setDeleteTarget] = useState<Course | null>(null);

  const totalStudents = useMemo(
    () => courses.reduce((sum, c) => sum + c.studentsCount, 0),
    [courses]
  );

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [courses, search]);

  const openAddModal = () => {
    setEditingCourse(null);
    setTitle("");
    setCategory("Social Media");
    setLevel("Beginner");
    setPrice("27");
    setLessons("16");
    setDuration("3h 00m");
    setShortDescription("");
    setModalOpen(true);
  };

  const openEditModal = (course: Course) => {
    setEditingCourse(course);
    setTitle(course.title);
    setCategory(course.category);
    setLevel(course.level);
    setPrice(String(course.price));
    setLessons(String(course.lessons));
    setDuration(course.duration);
    setShortDescription(course.shortDescription);
    setModalOpen(true);
  };

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const numericPrice = Math.max(0, Number(price) || 0);
    const numericLessons = Math.max(1, Number(lessons) || 1);

    if (editingCourse) {
      updateCourse(editingCourse.id, {
        title: title.trim(),
        category,
        level,
        price: numericPrice,
        lessons: numericLessons,
        duration: duration.trim() || "2h 30m",
        shortDescription:
          shortDescription.trim() || editingCourse.shortDescription,
      });
    } else {
      addCourse({
        title: title.trim(),
        category,
        level,
        price: numericPrice,
        lessons: numericLessons,
        duration: duration.trim() || "2h 30m",
        shortDescription:
          shortDescription.trim() ||
          "Self-paced training module created in the Palabra HCDI Admin Console.",
      });
    }
    setModalOpen(false);
  };

  const navItems: { key: AdminTab; label: string; icon: React.ReactNode }[] = [
    {
      key: "overview",
      label: "Analytics & Revenue",
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      key: "courses",
      label: `Courses (${courses.length})`,
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      key: "orders",
      label: "Students & Orders",
      icon: <Users className="w-4 h-4" />,
    },
    {
      key: "products",
      label: `Digital Store (${DIGITAL_PRODUCTS.length})`,
      icon: <Package className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-[#0B1F3A]/50 z-40 lg:hidden"
        />
      )}

      {/* Dedicated Dark Navy SaaS Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#0B1F3A] text-white flex flex-col justify-between border-r border-white/10 transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-5 space-y-8">
          {/* Brand */}
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <PalabraEmblem className="w-9 h-6 shrink-0" />
              <div>
                <p className="font-bold text-xs tracking-wider uppercase leading-tight">
                  Palabra HCDI
                </p>
                <p className="text-[10px] text-sky-300 uppercase tracking-widest">
                  Admin Console
                </p>
              </div>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1.5">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-2">
              Workspace
            </p>
            {navItems.map((item) => {
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setActiveTab(item.key);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#23ACE0] text-white shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-white/8"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Storefront Link */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/dashboard"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/6 hover:bg-white/12 text-xs font-medium text-slate-200 transition-colors"
          >
            <span>Student Portal View</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-sky-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Live Website
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top SaaS Utility Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin sidebar"
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-[#0B1F3A] truncate">
              {navItems.find((n) => n.key === activeTab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Quick search courses..."
                className="pl-9 pr-3 py-1.5 w-56 rounded-xl border border-slate-200 bg-slate-50 text-xs text-[#0B1F3A] focus:outline-none focus:bg-white focus:border-[#23ACE0]"
              />
            </div>

            <button
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Course</span>
            </button>

            <button
              aria-label="Notifications"
              className="relative p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-[#0B1F3A] cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#23ACE0]" />
            </button>

            <div className="w-8 h-8 rounded-full bg-[#0B1F3A] text-white text-xs font-bold flex items-center justify-center shrink-0">
              AD
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="p-4 sm:p-8 space-y-8 max-w-7xl w-full mx-auto">
          {/* KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Total Revenue ({timeRange})
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                  <TrendingUp className="w-3 h-3" />
                  {REVENUE_SERIES[timeRange].delta}
                </span>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-[#0B1F3A]">
                  {REVENUE_SERIES[timeRange].total}
                </p>
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#23ACE0] flex items-center justify-center">
                  <DollarSign className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Total Students Enrolled
                </span>
                <span className="px-2 py-0.5 rounded-full bg-sky-50 text-[#23ACE0] text-[11px] font-semibold">
                  +12.1%
                </span>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-[#0B1F3A]">
                  {totalStudents.toLocaleString()}
                </p>
                <div className="w-9 h-9 rounded-xl bg-[#0B1F3A] text-white flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Published Courses
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
                  Live CRUD
                </span>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-[#0B1F3A]">
                  {courses.length}
                </p>
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#23ACE0] flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Lifetime Memberships
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                  $77 &amp; $97
                </span>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-[#0B1F3A]">512</p>
                <div className="w-9 h-9 rounded-xl bg-slate-100 text-[#0B1F3A] flex items-center justify-center">
                  <Package className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Area Chart */}
                <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold text-[#0B1F3A]">
                        Revenue Analytics
                      </h2>
                      <p className="text-xs text-slate-500">
                        Gross sales across Digital Store, Courses, and Lifetime
                        Passes
                      </p>
                    </div>
                    <div className="flex rounded-xl bg-slate-100 p-1">
                      {(["30D", "6M", "1Y"] as TimeRange[]).map((r) => (
                        <button
                          key={r}
                          onClick={() => setTimeRange(r)}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            timeRange === r
                              ? "bg-white text-[#0B1F3A] shadow-xs"
                              : "text-slate-500 hover:text-[#0B1F3A]"
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                  <RevenueAreaChart range={timeRange} />
                </div>

                {/* Donut Ring Breakdown */}
                <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-6">
                  <div>
                    <h2 className="text-base font-bold text-[#0B1F3A]">
                      Revenue Mix
                    </h2>
                    <p className="text-xs text-slate-500">
                      Share by product line
                    </p>
                  </div>

                  {/* Clean SVG Ring */}
                  <div className="flex items-center justify-center py-2">
                    <div className="relative w-36 h-36">
                      <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                        <circle
                          cx="18"
                          cy="18"
                          r="15.5"
                          fill="none"
                          stroke="#E2E8F0"
                          strokeWidth="3.5"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="15.5"
                          fill="none"
                          stroke="#23ACE0"
                          strokeWidth="3.5"
                          strokeDasharray="58 100"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="15.5"
                          fill="none"
                          stroke="#0B1F3A"
                          strokeWidth="3.5"
                          strokeDasharray="26 100"
                          strokeDashoffset="-58"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-lg font-bold text-[#0B1F3A]">
                          58%
                        </span>
                        <span className="text-[10px] text-slate-500">
                          Memberships
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-600">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#23ACE0]" />
                        Lifetime Memberships
                      </span>
                      <span className="font-bold text-[#0B1F3A]">58%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-600">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#0B1F3A]" />
                        e-Learning Courses
                      </span>
                      <span className="font-bold text-[#0B1F3A]">26%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-600">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        Digital Store Singles
                      </span>
                      <span className="font-bold text-[#0B1F3A]">16%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Top Performing Courses Quick Table */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="text-base font-bold text-[#0B1F3A]">
                    Top Enrolled Courses
                  </h2>
                  <button
                    onClick={() => setActiveTab("courses")}
                    className="text-xs font-semibold text-[#23ACE0] hover:underline cursor-pointer"
                  >
                    Manage All Courses →
                  </button>
                </div>
                <div className="divide-y divide-slate-100">
                  {courses.slice(0, 4).map((course) => (
                    <div
                      key={course.id}
                      className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/70"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="relative w-14 h-10 rounded-lg overflow-hidden shrink-0 bg-slate-100">
                          <Image
                            src={COURSE_COVER[course.category]}
                            alt={course.title}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm text-[#0B1F3A] truncate">
                            {course.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            {course.category} · {course.lessons} lessons
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 shrink-0 text-sm">
                        <div className="text-right hidden sm:block">
                          <p className="font-bold text-[#0B1F3A]">
                            {course.studentsCount.toLocaleString()}
                          </p>
                          <p className="text-[11px] text-slate-400">students</p>
                        </div>
                        <span className="font-bold text-[#0B1F3A] min-w-[54px] text-right">
                          ${course.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* COURSES CRUD TAB */}
          {activeTab === "courses" && (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-[#0B1F3A]">
                    Course Catalog Management
                  </h2>
                  <p className="text-xs text-slate-500">
                    Add, edit, or delete courses — changes sync live with
                    /e-learning.
                  </p>
                </div>
                <button
                  onClick={openAddModal}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white text-xs font-semibold transition-colors cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  Add New Course
                </button>
              </div>

              {filteredCourses.length === 0 ? (
                <div className="p-12 text-center space-y-3">
                  <p className="font-semibold text-[#0B1F3A]">
                    No matching courses
                  </p>
                  <button
                    onClick={() => setSearch("")}
                    className="px-4 py-2 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold cursor-pointer"
                  >
                    Clear Search
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        <th className="px-6 py-3.5">Course</th>
                        <th className="px-6 py-3.5">Category</th>
                        <th className="px-6 py-3.5">Enrolled</th>
                        <th className="px-6 py-3.5">Price</th>
                        <th className="px-6 py-3.5">Status</th>
                        <th className="px-6 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredCourses.map((course) => (
                        <tr
                          key={course.id}
                          className="hover:bg-slate-50/70 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="relative w-12 h-9 rounded-lg overflow-hidden shrink-0 bg-slate-100">
                                <Image
                                  src={COURSE_COVER[course.category]}
                                  alt={course.title}
                                  fill
                                  sizes="48px"
                                  className="object-cover"
                                />
                              </div>
                              <div>
                                <p className="font-semibold text-[#0B1F3A]">
                                  {course.title}
                                </p>
                                <p className="text-xs text-slate-500">
                                  {course.lessons} lessons · {course.duration}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-sky-50 text-[#23ACE0]">
                              {course.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-medium text-[#0B1F3A]">
                            {course.studentsCount.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 font-bold text-[#0B1F3A]">
                            ${course.price.toFixed(2)}
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                              Published
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => openEditModal(course)}
                                aria-label={`Edit ${course.title}`}
                                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-[#23ACE0] hover:border-[#23ACE0] transition-colors cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => setDeleteTarget(course)}
                                aria-label={`Delete ${course.title}`}
                                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-200 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === "orders" && (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="text-base font-bold text-[#0B1F3A]">
                  Recent Student Enrollments &amp; Orders
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      <th className="px-6 py-3.5">Order ID</th>
                      <th className="px-6 py-3.5">Student</th>
                      <th className="px-6 py-3.5">Purchased Item</th>
                      <th className="px-6 py-3.5">Date</th>
                      <th className="px-6 py-3.5">Amount</th>
                      <th className="px-6 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {RECENT_ORDERS.map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50/70">
                        <td className="px-6 py-4 font-mono text-xs text-slate-500">
                          {order.id}
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-semibold text-[#0B1F3A]">
                            {order.student}
                          </p>
                          <p className="text-xs text-slate-400">{order.email}</p>
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          {order.item}
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-500">
                          {order.date}
                        </td>
                        <td className="px-6 py-4 font-bold text-[#0B1F3A]">
                          ${order.amount.toFixed(2)}
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* DIGITAL PRODUCTS TAB */}
          {activeTab === "products" && (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-bold text-[#0B1F3A]">
                  Digital Store Assets ({DIGITAL_PRODUCTS.length})
                </h2>
                <Link
                  href="/digital-store"
                  className="text-xs font-semibold text-[#23ACE0] hover:underline"
                >
                  View Storefront →
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      <th className="px-6 py-3.5">Asset Title</th>
                      <th className="px-6 py-3.5">Category</th>
                      <th className="px-6 py-3.5">License</th>
                      <th className="px-6 py-3.5">Sales</th>
                      <th className="px-6 py-3.5">Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {DIGITAL_PRODUCTS.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/70">
                        <td className="px-6 py-3.5 font-semibold text-[#0B1F3A]">
                          {p.title}
                        </td>
                        <td className="px-6 py-3.5 text-slate-600">
                          {p.category}
                        </td>
                        <td className="px-6 py-3.5">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-50 text-[#23ACE0]">
                            {p.license}
                          </span>
                        </td>
                        <td className="px-6 py-3.5 text-slate-600">
                          {p.salesCount}
                        </td>
                        <td className="px-6 py-3.5 font-bold text-[#0B1F3A]">
                          ${p.price.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Course Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-[#0B1F3A]/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-[#0B1F3A]">
                {editingCourse ? "Edit Course" : "Add New Course"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCourse} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Course Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., AI Content Marketing Hero"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as Course["category"])
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                  >
                    <option value="Social Media">Social Media</option>
                    <option value="SEO & Traffic">SEO &amp; Traffic</option>
                    <option value="Email & Funnels">Email &amp; Funnels</option>
                    <option value="Personal Growth">Personal Growth</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Level
                  </label>
                  <select
                    value={level}
                    onChange={(e) =>
                      setLevel(e.target.value as Course["level"])
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Lessons
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={lessons}
                    onChange={(e) => setLessons(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="3h 00m"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Brief overview of what students will learn..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {editingCourse ? "Save Changes" : "Create Course"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-[#0B1F3A]/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1F3A]">
                Delete Course?
              </h3>
            </div>
            <p className="text-sm text-slate-600">
              Are you sure you want to remove{" "}
              <strong className="text-[#0B1F3A]">{deleteTarget.title}</strong>{" "}
              from the catalog?
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteCourse(deleteTarget.id);
                  setDeleteTarget(null);
                }}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
              >
                Delete Course
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
