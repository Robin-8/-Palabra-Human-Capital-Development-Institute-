"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  ChevronDown,
  DollarSign,
  Share2,
  UserPlus,
  CheckCircle2,
  Mail,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

const AFFILIATE_FAQS = [
  {
    q: "How much commission do Palabra HCDI affiliates earn?",
    a: "Affiliates earn a generous 50% commission on qualifying Digital Store, e-Learning, and Lifetime Membership referrals.",
  },
  {
    q: "Is it free to join the Affiliate Program?",
    a: "Yes. Joining as a Palabra HCDI affiliate is 100% free with no minimum sales quota required to keep your account active.",
  },
  {
    q: "How are referrals tracked?",
    a: "Once approved, you receive a unique referral link and tracking dashboard showing clicks, conversions, and pending payouts.",
  },
  {
    q: "When and how do affiliates get paid?",
    a: "Payouts are processed after the 30-day refund window clears, ensuring reliable net commissions.",
  },
  {
    q: "Do I get promotional banners and email swipes?",
    a: "Yes, your affiliate portal includes ready-to-use banners, product links, and copy templates.",
  },
  {
    q: "Who can I contact for affiliate support?",
    a: "You can reach our affiliate support team anytime at support@palabrahcdi.com.",
  },
];

export default function AffiliatesPage() {
  const { showToast } = useStore();
  const [mode, setMode] = useState<"join" | "login">("join");
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [openFaq, setOpenFaq] = useState<number>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    showToast(
      mode === "join"
        ? "Affiliate application submitted (prototype)!"
        : "Signed in to Affiliate Portal (prototype)!"
    );
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-medium text-white">Affiliates</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4F46E5] text-white text-xs font-semibold">
                50% Commission Partner Program
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Earn 50% Commissions Referring Palabra HCDI
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Partner with Palabra Human Capital Development Institute and
                earn 50% on every qualifying Digital Store, Course, and
                Lifetime Membership referral.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-16/10 rounded-2xl overflow-hidden border border-white/15 shadow-xl">
                <Image
                  src="/images/cover-marketing.jpg"
                  alt="Palabra HCDI Affiliate Growth Program"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-xs rounded-xl p-3.5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0B1F3A]">
                    Partner Commission Rate
                  </span>
                  <span className="text-lg font-bold text-[#4F46E5]">
                    50% Per Sale
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Workflow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#4F46E5] text-white flex items-center justify-center">
              <UserPlus className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-[#0B1F3A]">1. Become an Affiliate</h2>
            <p className="text-sm text-slate-600">
              Register for free in under two minutes and get your unique
              partner tracking link.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-white flex items-center justify-center">
              <Share2 className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-[#0B1F3A]">2. Refer Customers</h2>
            <p className="text-sm text-slate-600">
              Share our 750+ digital products, 250+ courses, or \$97 Lifetime
              Pass with your audience.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#4F46E5] text-white flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-[#0B1F3A]">3. Get Paid 50%</h2>
            <p className="text-sm text-slate-600">
              Earn 50% commissions on every eligible sale tracked through your
              referral link.
            </p>
          </div>
        </div>

        {/* Join / Login + FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Interactive Join / Login Box */}
          <div className="lg:col-span-2 bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
            <div className="flex rounded-xl bg-slate-200/70 p-1">
              <button
                onClick={() => {
                  setMode("join");
                  setSubmitted(false);
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  mode === "join"
                    ? "bg-white text-[#0B1F3A] shadow-xs"
                    : "text-slate-600"
                }`}
              >
                Become an Affiliate
              </button>
              <button
                onClick={() => {
                  setMode("login");
                  setSubmitted(false);
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  mode === "login"
                    ? "bg-white text-[#0B1F3A] shadow-xs"
                    : "text-slate-600"
                }`}
              >
                Already an Affiliate?
              </button>
            </div>

            {submitted ? (
              <div className="p-5 rounded-xl bg-white border border-indigo-200 space-y-2 text-center">
                <CheckCircle2 className="w-7 h-7 text-[#4F46E5] mx-auto" />
                <p className="font-semibold text-sm text-[#0B1F3A]">
                  {mode === "join"
                    ? "Affiliate Application Received"
                    : "Partner Portal Ready (Prototype)"}
                </p>
                <p className="text-xs text-slate-500">
                  Confirmation sent to {email}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "join" && (
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Rivera"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B1F3A] focus:outline-none focus:border-[#4F46E5]"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B1F3A] focus:outline-none focus:border-[#4F46E5]"
                  />
                </div>
                {mode === "login" && (
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B1F3A] focus:outline-none focus:border-[#4F46E5]"
                    />
                  </div>
                )}
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {mode === "join"
                    ? "Apply for 50% Commissions"
                    : "Sign In to Affiliate Portal"}
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-500">
              <Mail className="w-4 h-4 text-[#4F46E5]" />
              <span>Affiliate support: support@palabrahcdi.com</span>
            </div>
          </div>

          {/* 6-Item FAQ */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xl font-bold text-[#0B1F3A] mb-4">
              Affiliate Program FAQ
            </h2>
            {AFFILIATE_FAQS.map((item, idx) => {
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
