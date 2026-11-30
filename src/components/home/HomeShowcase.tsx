"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Package,
  GraduationCap,
  ShieldCheck,
  DownloadCloud,
  Sparkles,
  Check,
  Quote,
} from "lucide-react";
import {
  DIGITAL_PRODUCTS,
  COURSES,
  MEMBERSHIP_TIERS,
  ProductCategory,
} from "@/data/catalog";
import { ProductCard } from "@/components/cards/ProductCard";
import { CourseCard } from "@/components/cards/CourseCard";

const PRODUCT_TABS: ProductCategory[] = [
  "eBooks",
  "Video Courses",
  "Web Design",
  "Audio Courses",
  "Music",
];

const TESTIMONIALS = [
  {
    name: "Angel Mark",
    initials: "AM",
    role: "Designer",
    quote:
      "Having instant access to ready-made templates, eBooks, and structured marketing courses saved our studio months of production time.",
  },
  {
    name: "Michel Dupont",
    initials: "MD",
    role: "Internet Marketer",
    quote:
      "The Resell Rights library alone paid for the lifetime membership in the very first week. Clean downloads and practical assets.",
  },
  {
    name: "Tomas Williams",
    initials: "TW",
    role: "Business Owner",
    quote:
      "Both the Digital Store and the e-Learning portal are straightforward to navigate. Our team uses the courses for weekly upskilling.",
  },
];

export function HomeShowcase() {
  const [activeTab, setActiveTab] = useState<ProductCategory>("eBooks");

  const filteredProducts = DIGITAL_PRODUCTS.filter(
    (p) => p.category === activeTab
  );

  return (
    <div className="bg-white">
      {/* 1. Full-Width Cover Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#0B1F3A] text-white border-b border-slate-200 min-h-[540px] sm:min-h-[600px] flex items-center">
        {/* Full-Bleed Background Cover Image */}
        <Image
          src="/images/hero-platform.jpg"
          alt="Palabra HCDI Digital Store and e-Learning Platform"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Clean Dark Navy Scrim for High-Contrast Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/92 via-[#0B1F3A]/78 to-[#0B1F3A]/40" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-2xl space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 border border-white/20 backdrop-blur-xs text-indigo-200 text-xs font-semibold tracking-wide"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
              PALABRA HCDI · GROWTH IS THE ONLY CONSTANT
            </motion.div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-white leading-[1.08]">
                <motion.span
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
                  className="block"
                >
                  Master New Skills.
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                  className="text-indigo-300 block"
                >
                  Launch Digital Assets.
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: "easeOut" }}
                className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-xl"
              >
                Explore 750+ ready-to-sell digital products and 250+ self-paced
                video courses—built for creators, entrepreneurs, and lifelong
                learners.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.38, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/digital-store"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold shadow-lg transition-colors"
              >
                <Package className="w-4 h-4" />
                Explore Digital Store
              </Link>
              <Link
                href="/e-learning"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 backdrop-blur-xs text-white text-sm font-semibold transition-colors"
              >
                <GraduationCap className="w-4 h-4" />
                Browse Courses
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.48 }}
              className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-200"
            >
              <Link
                href="/membership"
                className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-indigo-200 transition-colors"
              >
                Lifetime All-Access Pass ($97)
                <ArrowRight className="w-3.5 h-3.5 text-indigo-300" />
              </Link>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-indigo-300" />
                30-Day Money-Back Guarantee
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Trust & Stats Strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0B1F3A] flex items-center justify-center shrink-0">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <p className="text-base font-bold text-[#0B1F3A]">750+ Assets</p>
                <p className="text-xs text-slate-500">120 GB digital library</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0B1F3A] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-base font-bold text-[#0B1F3A]">250+ Courses</p>
                <p className="text-xs text-slate-500">2,800+ video lessons</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0B1F3A] flex items-center justify-center shrink-0">
                <DownloadCloud className="w-5 h-5" />
              </div>
              <div>
                <p className="text-base font-bold text-[#0B1F3A]">
                  Instant Access
                </p>
                <p className="text-xs text-slate-500">Direct cloud downloads</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0B1F3A] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-base font-bold text-[#0B1F3A]">
                  30-Day Guarantee
                </p>
                <p className="text-xs text-slate-500">Risk-free protection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.5 Who We Are Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4F46E5]">
              Who We Are
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Palabra Human Capital Development Institute
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Guided by our core philosophy—
              <strong className="text-[#0B1F3A]">
                &ldquo;Growth is the only constant&rdquo;
              </strong>
              —Palabra HCDI bridges practical skill development and digital
              entrepreneurship. We equip individuals, creators, and growing
              teams with structured e-Learning programs and ready-to-use digital
              assets under one accessible roof.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/membership"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA]"
              >
                Explore Our Memberships
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#4F46E5]"
              >
                Contact Our Team
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                01 · Human Capital
              </p>
              <h3 className="font-bold text-sm text-[#0B1F3A]">
                Continuous Upskilling
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                250+ self-paced courses and 6 Free Academies designed for
                real-world career and business growth.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                02 · Digital Commerce
              </p>
              <h3 className="font-bold text-sm text-[#0B1F3A]">
                Resell Rights Library
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                750+ downloadable eBooks, courses, and templates you can use or
                resell to build your own storefront.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                03 · Accessibility
              </p>
              <h3 className="font-bold text-sm text-[#0B1F3A]">
                No Recurring Subscriptions
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Simple one-time lifetime passes ($77 / $97) so learners keep
                permanent access without monthly fees.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0B1F3A] text-white space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                04 · Partnership
              </p>
              <h3 className="font-bold text-sm">
                50% Affiliate Program
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Empowering instructors and partners worldwide to share knowledge
                and earn 50% commissions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Digital Products Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4F46E5]">
              Digital Store
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Ready-to-Use Digital Assets
            </h2>
            <p className="text-sm text-slate-600">
              eBooks, video kits, templates, and audio packs with instant cloud
              download.
            </p>
          </div>
          <Link
            href="/digital-store"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA] shrink-0"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {PRODUCT_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0B1F3A] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#0B1F3A]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Filtered Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/digital-store"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 hover:border-[#0B1F3A] text-[#0B1F3A] text-sm font-semibold transition-colors"
          >
            Explore All 750+ Digital Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 4. e-Learning Courses Showcase */}
      <section className="bg-slate-50 border-y border-slate-200 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4F46E5]">
                e-Learning Academy
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Featured Self-Paced Courses
              </h2>
              <p className="text-sm text-slate-600">
                Practical video training with progress tracking and verified
                certificates.
              </p>
            </div>
            <Link
              href="/e-learning"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA] shrink-0"
            >
              View All Courses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSES.slice(0, 4).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/e-learning"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#132d52] text-white text-sm font-semibold transition-colors"
            >
              View All e-Learning Courses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Lifetime Membership Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="bg-[#0B1F3A] rounded-3xl p-8 sm:p-12 text-white">
          <div className="max-w-2xl mb-10 space-y-2">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-indigo-300">
              Lifetime Membership
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              One Payment. Lifetime Access.
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Unlock our entire Digital Store and e-Learning Academy without
              recurring subscriptions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MEMBERSHIP_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between border ${
                  tier.highlighted
                    ? "bg-white text-[#0B1F3A] border-indigo-300"
                    : "bg-white/6 text-white border-white/15"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg font-bold">{tier.name}</h3>
                    {tier.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#4F46E5] text-white">
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold">${tier.price}</span>
                    <span
                      className={`text-xs ${
                        tier.highlighted ? "text-slate-500" : "text-slate-300"
                      }`}
                    >
                      {tier.billing}
                    </span>
                  </div>
                  <p
                    className={`text-sm mb-6 ${
                      tier.highlighted ? "text-slate-600" : "text-slate-300"
                    }`}
                  >
                    {tier.description}
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {tier.features.slice(0, 4).map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            tier.highlighted
                              ? "text-[#4F46E5]"
                              : "text-indigo-300"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/membership"
                  className={`w-full py-3 px-4 rounded-xl text-center text-sm font-semibold transition-colors ${
                    tier.highlighted
                      ? "bg-[#4F46E5] hover:bg-[#4338CA] text-white"
                      : "bg-white text-[#0B1F3A] hover:bg-slate-100"
                  }`}
                >
                  {tier.ctaText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="border-t border-slate-200 bg-slate-50/70 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5] mb-1.5">
              Student &amp; Member Feedback
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Trusted by Creators &amp; Business Owners
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-6 h-6 text-indigo-200 mb-4" />
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#0B1F3A] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {item.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-[#0B1F3A]">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
