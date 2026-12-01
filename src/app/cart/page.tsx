"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Tag,
  ChevronRight,
  MapPin,
  Lock,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

type CartStep = "cart" | "billing" | "confirmed";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    showToast,
  } = useStore();

  const [step, setStep] = useState<CartStep>("cart");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  // User Billing / Address Details (shown after clicking Checkout)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateRegion, setStateRegion] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("United States");
  const [addressError, setAddressError] = useState<string | null>(null);

  const discountRate = appliedCoupon === "WELCOME90" ? 0.9 : 0;
  const discountAmount = cartTotal * discountRate;
  const finalTotal = Math.max(0, cartTotal - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (code === "WELCOME90") {
      setAppliedCoupon(code);
      showToast("Coupon WELCOME90 applied (90% off)!");
    } else {
      showToast("Try coupon code WELCOME90 for 90% off");
    }
  };

  const fillSampleAddress = () => {
    setFullName("Jordan Ellis");
    setEmail("jordan@example.com");
    setPhone("+1 (555) 234-8910");
    setStreetAddress("742 Evergreen Terrace, Suite 4B");
    setCity("Austin");
    setStateRegion("Texas");
    setPostalCode("78701");
    setCountry("United States");
    setAddressError(null);
    showToast("Sample billing address filled!");
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !email.trim() ||
      !streetAddress.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setAddressError(
        "Please fill in your name, email, street address, city, and postal code."
      );
      showToast("Please complete your billing address");
      return;
    }
    setAddressError(null);
    setStep("confirmed");
    clearCart();
    showToast("Order confirmed!");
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
          <span
            onClick={() => step === "billing" && setStep("cart")}
            className={
              step === "billing"
                ? "hover:text-[#0B1F3A] cursor-pointer"
                : "font-medium text-[#0B1F3A]"
            }
          >
            Shopping Cart
          </span>
          {step === "billing" && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-medium text-[#0B1F3A]">
                Billing Address
              </span>
            </>
          )}
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              {step === "billing"
                ? "Billing & Address Details"
                : step === "confirmed"
                ? "Order Confirmation"
                : "Shopping Cart"}
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              {step === "billing"
                ? "Enter your billing address to complete your purchase."
                : step === "confirmed"
                ? "Your digital assets and courses are ready."
                : "Review your digital products, courses, or membership before checkout."}
            </p>
          </div>
          {cartItems.length > 0 && step === "cart" && (
            <button
              onClick={() => {
                clearCart();
                showToast("Cart cleared");
              }}
              className="text-xs font-semibold text-slate-500 hover:text-red-600 transition-colors self-start sm:self-auto cursor-pointer"
            >
              Clear All Items
            </button>
          )}
        </div>

        {step === "confirmed" ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 sm:p-14 text-center max-w-2xl mx-auto space-y-5">
            <div className="w-16 h-16 rounded-full bg-sky-50 text-[#23ACE0] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-[#0B1F3A]">
                Order Confirmed
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-[#0B1F3A]">{fullName}</strong>
                ! A receipt has been sent to{" "}
                <strong className="text-[#0B1F3A]">{email}</strong>. Your
                instant download links and course enrollments are ready in your
                Member Dashboard.
              </p>
            </div>
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 text-left text-xs text-slate-600 max-w-md mx-auto space-y-1">
              <p className="font-semibold text-[#0B1F3A]">Billing Address</p>
              <p>{streetAddress}</p>
              <p>
                {city}
                {stateRegion ? `, ${stateRegion}` : ""} {postalCode}
              </p>
              <p>{country}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white text-sm font-semibold transition-colors"
              >
                Open Member Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/digital-store"
                onClick={() => setStep("cart")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-[#0B1F3A] text-sm font-semibold transition-colors"
              >
                Continue Browsing
              </Link>
            </div>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-2xl mx-auto space-y-5">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-[#0B1F3A]">
                Your cart is currently empty
              </h2>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Explore our 750+ digital products with Resell Rights, 250+
                e-Learning courses, or grab the $97 All-Access Lifetime Pass.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/digital-store"
                className="px-5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132d52] text-white text-sm font-semibold transition-colors"
              >
                Browse Digital Store
              </Link>
              <Link
                href="/e-learning"
                className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-[#0B1F3A] text-sm font-semibold transition-colors"
              >
                Explore e-Learning
              </Link>
              <Link
                href="/membership"
                className="px-5 py-2.5 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white text-sm font-semibold transition-colors"
              >
                View $97 Lifetime Pass
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left Column: Step 1 (Cart Items) OR Step 2 (Billing Address Form) */}
            <div className="lg:col-span-2 space-y-6">
              {step === "cart" ? (
                <>
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <span className="inline-block text-[11px] font-semibold text-[#23ACE0] bg-sky-50 px-2.5 py-0.5 rounded-full">
                            {item.type}
                          </span>
                          <h2 className="font-semibold text-base text-[#0B1F3A]">
                            {item.title}
                          </h2>
                          <p className="text-xs text-slate-500">{item.meta}</p>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-sm font-semibold text-[#0B1F3A] w-6 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                              className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-right min-w-[72px]">
                            <p className="text-base font-bold text-[#0B1F3A]">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              ${item.price.toFixed(2)} each
                            </p>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.title}`}
                            className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Membership Upsell */}
                  <div className="bg-[#0B1F3A] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-sm">
                        Get Everything for One Lifetime Price ($97)
                      </h3>
                      <p className="text-xs text-slate-300 mt-1">
                        Unlock all 750+ digital products and 250+ e-Learning
                        courses with one payment.
                      </p>
                    </div>
                    <Link
                      href="/membership"
                      className="px-4 py-2.5 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white text-xs font-semibold whitespace-nowrap transition-colors shrink-0 text-center"
                    >
                      View Membership
                    </Link>
                  </div>
                </>
              ) : (
                /* Step 2: Billing & Address Details Form */
                <form
                  id="billing-form"
                  onSubmit={handleConfirmOrder}
                  className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-[#23ACE0]" />
                      <h2 className="text-lg font-bold text-[#0B1F3A]">
                        Billing &amp; Address Information
                      </h2>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={fillSampleAddress}
                        className="text-xs font-semibold text-[#23ACE0] hover:underline cursor-pointer"
                      >
                        Fill Sample Address
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep("cart")}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0B1F3A] cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Back to Cart
                      </button>
                    </div>
                  </div>

                  {addressError && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                      {addressError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Jordan Ellis"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 234-8910"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Country *
                      </label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                      >
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Canada">Canada</option>
                        <option value="India">India</option>
                        <option value="Australia">Australia</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="Street address, apartment, suite, etc."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Austin"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        State / Province
                      </label>
                      <input
                        type="text"
                        value={stateRegion}
                        onChange={(e) => setStateRegion(e.target.value)}
                        placeholder="Texas"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        ZIP / Postal Code *
                      </label>
                      <input
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="78701"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                      />
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Right: Order Summary */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 sticky top-24">
              <h2 className="text-lg font-bold text-[#0B1F3A]">
                Order Summary
              </h2>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#23ACE0]" />
                  Promo / Coupon Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Try WELCOME90"
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#23ACE0]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B1F3A] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </form>

              <div className="space-y-3 pt-4 border-t border-slate-100 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#0B1F3A]">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount ({appliedCoupon})</span>
                    <span className="font-medium">
                      -${discountAmount.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Delivery</span>
                  <span className="font-medium text-[#0B1F3A]">
                    Instant Cloud Download
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-slate-100 text-base font-bold text-[#0B1F3A]">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {step === "cart" ? (
                <button
                  onClick={() => setStep("billing")}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Checkout
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  form="billing-form"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#23ACE0] hover:bg-[#1B93C2] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  Confirm &amp; Pay ${finalTotal.toFixed(2)}
                </button>
              )}

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-[#23ACE0]" />
                <span>30-Day Money-Back Guarantee</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
