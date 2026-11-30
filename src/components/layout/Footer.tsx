import Link from "next/link";
import { ShieldCheck, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0B1F3A] text-slate-300 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#4F46E5] flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-4 h-4 text-white"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="font-semibold text-white text-base">
                Palabra HCDI
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Palabra Human Capital Development Institute. Empowering creators,
              entrepreneurs, and lifelong learners with digital assets and
              practical courses.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-slate-300 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              <span>30-Day Money-Back Guarantee</span>
            </div>
          </div>

          {/* Marketplace */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Marketplace
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/digital-store"
                  className="hover:text-white transition-colors"
                >
                  Digital Store (750+ Items)
                </Link>
              </li>
              <li>
                <Link
                  href="/e-learning"
                  className="hover:text-white transition-colors"
                >
                  e-Learning Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/membership"
                  className="hover:text-white transition-colors"
                >
                  Lifetime Membership
                </Link>
              </li>
              <li>
                <Link
                  href="/free-academies"
                  className="hover:text-white transition-colors"
                >
                  6 Free Academies
                </Link>
              </li>
            </ul>
          </div>

          {/* Account & Partner */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Community &amp; Account
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/dashboard"
                  className="hover:text-white transition-colors"
                >
                  Member Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/wishlist"
                  className="hover:text-white transition-colors"
                >
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/affiliates"
                  className="hover:text-white transition-colors"
                >
                  Affiliate Program (50% Comm.)
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact &amp; FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Support
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href="mailto:support@palabrahcdi.com"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                support@palabrahcdi.com
              </a>
              <p className="text-xs text-slate-400 leading-relaxed">
                Secured digital checkout with instant cloud delivery and
                lifetime license records.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            Copyright &copy; 2026 Palabra Human Capital Development Institute.
            All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link
              href="/affiliates"
              className="hover:text-white transition-colors"
            >
              Affiliate Disclosure
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
