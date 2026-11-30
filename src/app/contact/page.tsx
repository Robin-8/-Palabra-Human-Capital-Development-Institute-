"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronDown,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Send,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

const CONTACT_FAQS = [
  {
    q: "What is Palabra Human Capital Development Institute?",
    a: "Palabra HCDI is an online digital marketplace and e-Learning academy offering 750+ downloadable digital assets and 250+ self-paced courses.",
  },
  {
    q: "How does the Digital Store differ from e-Learning?",
    a: "The Digital Store provides downloadable files (eBooks, templates, video/audio packs) with Resell or Personal licenses, while e-Learning provides structured courses with progress tracking and certificates.",
  },
  {
    q: "What can I do with Resell Rights products?",
    a: "Products marked with Resell Rights can be rebranded, bundled, or sold directly to your own customers while keeping 100% of the revenue.",
  },
  {
    q: "Are there any recurring fees with Membership?",
    a: "No. Both the $77 Digital Store tier and $97 All-Access tier are one-time lifetime payments.",
  },
  {
    q: "How do I access my purchases after checkout?",
    a: "All digital downloads and enrolled courses appear immediately inside your Member Dashboard.",
  },
  {
    q: "How does the 30-day money-back guarantee work?",
    a: "If you are not satisfied within 30 days of purchase, contact support@palabrahcdi.com for a prompt refund.",
  },
  {
    q: "How can I become an instructor or affiliate?",
    a: "You can apply directly from the e-Learning page (for instructors) or the Affiliates page (for 50% commission partners).",
  },
];

export default function ContactPage() {
  const { showToast } = useStore();
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast("Message sent to Palabra HCDI support (prototype)!");
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-10rem)] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-[#0B1F3A] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-medium text-[#0B1F3A]">Contact Us</span>
        </nav>

        <div className="max-w-2xl mb-10 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
            Contact &amp; Help Center
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Browse quick answers below or send a message directly to our support
            team at{" "}
            <a
              href="mailto:support@palabrahcdi.com"
              className="text-[#4F46E5] font-medium hover:underline"
            >
              support@palabrahcdi.com
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: 7-Item FAQ */}
          <div className="lg:col-span-6 space-y-3">
            <h2 className="text-xl font-bold text-[#0B1F3A] mb-4">
              Frequently Asked Questions
            </h2>
            {CONTACT_FAQS.map((item, idx) => {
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

          {/* Right: Contact Form */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-indigo-50 text-[#4F46E5] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#0B1F3A]">
                  Message Received (Prototype)
                </h3>
                <p className="text-sm text-slate-600 max-w-sm mx-auto">
                  Thank you for reaching out. Our support team typically
                  responds within 24 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-bold text-[#0B1F3A]">
                    Send Us a Message
                  </h2>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Mail className="w-3.5 h-3.5 text-[#4F46E5]" />
                    24h response
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jordan"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#4F46E5]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ellis"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#4F46E5]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#4F46E5]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Question about Lifetime Membership"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#4F46E5]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Comment or Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="How can we help you?"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#4F46E5]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Submit Message
                </button>

                <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 pt-1">
                  <ShieldCheck className="w-4 h-4 text-[#4F46E5]" />
                  <span>30-Day Money-Back Guarantee Support</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
