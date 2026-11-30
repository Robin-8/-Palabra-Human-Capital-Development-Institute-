"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    showToast,
  } = useStore();
  const [checkoutDone, setCheckoutDone] = useState(false);

  const handleCheckout = () => {
    setCheckoutDone(true);
    setTimeout(() => {
      clearCart();
      showToast("Prototype order confirmed!");
    }, 300);
  };

  const handleClose = () => {
    setIsCartOpen(false);
    setTimeout(() => setCheckoutDone(false), 300);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0B1F3A]/40 backdrop-blur-xs z-50"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#4F46E5]" />
                <h2 className="font-semibold text-[#0B1F3A] text-base">
                  Your Cart
                </h2>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close cart"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkoutDone ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-indigo-50 text-[#4F46E5] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-semibold text-[#0B1F3A]">
                      Order Confirmed (Prototype)
                    </h3>
                    <p className="text-sm text-slate-500 max-w-xs mx-auto">
                      In the live platform, instant download links and course
                      enrollment appear immediately in your Member Dashboard.
                    </p>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={handleClose}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium transition-colors"
                  >
                    Go to Member Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium text-[#0B1F3A]">
                      Your cart is empty
                    </p>
                    <p className="text-sm text-slate-500 max-w-xs">
                      Browse our 750+ digital products or 250+ e-learning
                      courses to get started.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    <Link
                      href="/digital-store"
                      onClick={handleClose}
                      className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-medium hover:bg-[#132d52] transition-colors"
                    >
                      Browse Digital Store
                    </Link>
                    <Link
                      href="/membership"
                      onClick={handleClose}
                      className="px-4 py-2 rounded-lg border border-slate-200 text-[#0B1F3A] text-xs font-medium hover:bg-slate-50 transition-colors"
                    >
                      View $97 All-Access
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <span className="inline-block text-[11px] font-medium text-[#4F46E5] bg-indigo-50 px-2 py-0.5 rounded-full">
                          {item.type}
                        </span>
                        <h3 className="font-medium text-sm text-[#0B1F3A] truncate">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-500">{item.meta}</p>
                        <div className="flex items-center gap-2 pt-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="w-6 h-6 rounded border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold text-[#0B1F3A] w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                            className="w-6 h-6 rounded border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between self-stretch">
                        <span className="font-semibold text-sm text-[#0B1F3A]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="text-slate-400 hover:text-red-500 p-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Subtle Membership Upsell */}
                  <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-700 leading-relaxed">
                      <span className="font-semibold text-[#0B1F3A]">
                        Save with Lifetime Access:
                      </span>{" "}
                      Unlock all 750+ digital products &amp; 250+ courses for
                      one $97 payment.{" "}
                      <Link
                        href="/membership"
                        onClick={handleClose}
                        className="text-[#4F46E5] font-semibold hover:underline"
                      >
                        Compare plans
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && !checkoutDone && (
              <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="text-lg font-bold text-[#0B1F3A]">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 px-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Complete Prototype Checkout
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-center text-slate-400">
                  30-day money-back guarantee · Instant digital delivery
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
