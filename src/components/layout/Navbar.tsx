"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  User,
  ArrowUpRight,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/digital-store", label: "Digital Store" },
  { href: "/e-learning", label: "e-Learning" },
  { href: "/membership", label: "Membership" },
  { href: "/affiliates", label: "Affiliates" },
  { href: "/free-academies", label: "FREE" },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, wishlistIds, setIsSearchOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0B1F3A] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-[#4F46E5] flex items-center justify-center shadow-sm group-hover:bg-[#4338CA] transition-colors shrink-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-5 h-5 text-white"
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
          <div className="flex flex-col">
            <span className="font-bold text-sm sm:text-base tracking-tight leading-tight whitespace-nowrap">
              Palabra <span className="text-indigo-300">HCDI</span>
            </span>
            <span className="text-[11px] text-slate-300 leading-tight whitespace-nowrap hidden sm:block">
              Human Capital Development Institute
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-2 xl:gap-3">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${isActive
                  ? "bg-white/15 text-white"
                  : "text-slate-300 hover:text-white hover:bg-white/8"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Utility Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search catalog"
            className="p-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative p-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
            {wishlistIds.length > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#4F46E5] text-[10px] font-semibold text-white flex items-center justify-center">
                {wishlistIds.length}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="View shopping cart"
            className="relative p-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#4F46E5] text-[10px] font-semibold text-white flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            href="/dashboard"
            className="hidden sm:inline-flex items-center gap-2 ml-1.5 px-4 py-2 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium whitespace-nowrap transition-colors shrink-0"
          >
            <User className="w-4 h-4 shrink-0" />
            <span>Account</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-white/10 bg-[#0B1F3A] overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                      ? "bg-white/12 text-white"
                      : "text-slate-300 hover:text-white hover:bg-white/6"
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-3 border-t border-white/10">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-[#4F46E5] text-white text-sm font-medium"
                >
                  <span className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Member Portal &amp; Dashboard
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
