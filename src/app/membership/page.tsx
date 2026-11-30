"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronDown,
  Check,
  ShieldCheck,
  Sparkles,
  ShoppingBag,
  Award,
  HardDrive,
} from "lucide-react";
import { MEMBERSHIP_TIERS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const MEMBERSHIP_FAQS = [
  {
    q: "Is this really a one-time payment with no recurring fees?",
    a: "Yes. Both the $77 Digital Store Lifetime and $97 All-Access Lifetime memberships are single one-time payments with zero monthly or annual renewals.",
  },
  {
    q: "What can I do with Resell Rights products?",
    a: "eBooks, video courses, and audio courses in the Digital Store include Resell Rights, allowing you to package, sell, and keep 100% of the profits from your own storefront. WordPress themes and HTML templates are licensed for personal and client site use.",
  },
  {
    q: "Do I receive Certificates of Completion for e-Learning courses?",
    a: "Yes! The $97 Digital Store + e-Learning tier includes full access to 250+ courses (2,800+ lessons), interactive progress tracking, and downloadable Certificates of Completion.",
  },
  {
    q: "How do I download the 750+ digital products?",
    a: "Immediately after checkout, your Member Dashboard unlocks organized cloud download folders (~120 GB total) so you can download only the packs you need at any time.",
  },
  {
    q: "What if I'm not satisfied with my membership?",
    a: "Every membership is backed by our 30-day money-back guarantee. Simply reach out to support@palabrahcdi.com within 30 days for a full refund.",
  },
];

export default function MembershipPage() {
  const { addToCart } = useStore();
  const [openFaq, setOpenFaq] = useState<number>(0);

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
            <span className="font-medium text-[#0B1F3A]">Membership</span>
          </nav>

          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-[#4F46E5] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Lifetime Access · Zero Recurring Fees
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Choose Your Lifetime Membership
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Get instant, permanent access to our entire Digital Store library
              and e-Learning Academy for one transparent one-time price.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MEMBERSHIP_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-3xl p-8 flex flex-col justify-between border transition-shadow ${
                tier.highlighted
                  ? "bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-xl"
                  : "bg-white text-[#0B1F3A] border-slate-200 shadow-sm"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="text-xl font-bold">{tier.name}</h2>
                  {tier.badge && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#4F46E5] text-white">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-bold">${tier.price}</span>
                  <span
                    className={`text-xs ${
                      tier.highlighted ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {tier.billing}
                  </span>
                </div>

                <p
                  className={`text-sm leading-relaxed mb-8 ${
                    tier.highlighted ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {tier.description}
                </p>

                <ul className="space-y-3.5 mb-8">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.highlighted
                            ? "text-indigo-300"
                            : "text-[#4F46E5]"
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() =>
                  addToCart({
                    id: tier.id,
                    title: `${tier.name} Membership`,
                    price: tier.price,
                    type: "Membership",
                    meta: tier.billing,
                  })
                }
                className={`w-full py-3.5 px-5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  tier.highlighted
                    ? "bg-[#4F46E5] hover:bg-[#4338CA] text-white"
                    : "bg-[#0B1F3A] hover:bg-[#132d52] text-white"
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                {tier.ctaText}
              </button>
            </div>
          ))}
        </div>

        {/* Highlights Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
            <HardDrive className="w-5 h-5 text-[#4F46E5] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-[#0B1F3A]">
                120 GB Cloud Library
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Organized digital packs ready for instant download anytime.
              </p>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
            <Award className="w-5 h-5 text-[#4F46E5] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-[#0B1F3A]">
                Verified Certificates
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Track progress and earn certificates across 250+ courses.
              </p>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#4F46E5] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-[#0B1F3A]">
                30-Day Guarantee
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Full peace of mind with our 30-day refund policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Letter + FAQ */}
      <section className="bg-slate-50 border-t border-slate-200 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Welcome Letter */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              Welcome Note
            </p>
            <h3 className="text-xl font-bold text-[#0B1F3A]">
              A Note From Our Team
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              At Palabra Human Capital Development Institute, we believe that{" "}
              <em>growth is the only constant</em>. Whether you are launching
              your first digital storefront using our Resell Rights library or
              upskilling through our self-paced e-Learning academy, our mission
              is to make practical tools accessible without expensive
              subscriptions.
            </p>
            <p className="text-xs font-semibold text-[#0B1F3A] pt-2">
              — Team of Palabra Human Capital Development Institute
            </p>
          </div>

          {/* 5-Item FAQ */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xl font-bold text-[#0B1F3A] mb-4">
              Membership Frequently Asked Questions
            </h3>
            {MEMBERSHIP_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                  >
                    <span className="font-semibold text-sm text-[#0B1F3A]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
