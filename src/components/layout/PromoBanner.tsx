"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, X, ArrowRight } from "lucide-react";

export function PromoBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-[#4F46E5] text-white text-xs sm:text-sm py-2 px-4 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 pr-6">
        <Sparkles className="w-3.5 h-3.5 shrink-0 text-indigo-200" />
        <p className="font-medium text-center leading-snug">
          <span className="font-semibold">All-Access Lifetime Pass:</span> 750+
          Digital Products &amp; 250+ Video Courses for{" "}
          <span className="underline decoration-indigo-200 underline-offset-2 font-semibold">
            $97 one-time
          </span>
        </p>
        <Link
          href="/membership"
          className="hidden sm:inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 text-white px-2.5 py-0.5 rounded-full text-xs font-semibold transition-colors"
        >
          View Offer
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
      <button
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-100 hover:text-white p-1 rounded transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
