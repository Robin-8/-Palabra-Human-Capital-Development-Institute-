"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { DigitalProduct, ProductCategory } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const CATEGORY_COVER: Record<ProductCategory, string> = {
  eBooks: "/images/cover-ebooks.jpg",
  "Video Courses": "/images/cover-video-course.jpg",
  "Web Design": "/images/cover-web-design.jpg",
  "Audio Courses": "/images/cover-audio-music.jpg",
  Music: "/images/cover-audio-music.jpg",
};

export function ProductCard({ product }: { product: DigitalProduct }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-sky-200 hover:shadow-lg transition-all duration-200">
      <div>
        {/* Visual 16:9 Cover */}
        <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100">
          <Image
            src={CATEGORY_COVER[product.category]}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/45 via-transparent to-transparent" />

          {/* Top Floating Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#0B1F3A] shadow-xs backdrop-blur-xs">
              {product.category}
            </span>

            <div className="flex items-center gap-1.5">
              {product.badge && (
                <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#23ACE0] text-white shadow-xs">
                  {product.badge}
                </span>
              )}
              <button
                onClick={() => toggleWishlist(product.id, product.title)}
                aria-label={
                  wishlisted ? "Remove from wishlist" : "Save to wishlist"
                }
                className={`p-1.5 rounded-full backdrop-blur-xs transition-colors cursor-pointer ${
                  wishlisted
                    ? "bg-[#23ACE0] text-white"
                    : "bg-white/90 text-slate-600 hover:text-[#23ACE0]"
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${wishlisted ? "fill-current" : ""}`}
                />
              </button>
            </div>
          </div>

          {/* Bottom License Tag */}
          <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#0B1F3A]/85 text-sky-200 backdrop-blur-xs">
            {product.license}
          </span>
        </div>

        {/* Concise Content */}
        <div className="p-5">
          <h3 className="font-semibold text-[#0B1F3A] text-base leading-snug mb-1.5 group-hover:text-[#23ACE0] transition-colors line-clamp-1">
            {product.title}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-1 mb-1">
            {product.format} · {product.fileSize}
          </p>
        </div>
      </div>

      {/* Bottom Row: Rating, Price & Add to Cart */}
      <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-1 text-xs text-slate-500 mb-0.5">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="font-medium text-[#0B1F3A]">{product.rating}</span>
            <span>({product.salesCount})</span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-[#0B1F3A]">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => {
            addToCart({
              id: product.id,
              title: product.title,
              price: product.price,
              type: "Digital Product",
              meta: `${product.category} · ${product.license}`,
            });
            router.push("/cart");
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1F3A] hover:bg-[#23ACE0] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Buy Now
        </button>
      </div>
    </div>
  );
}
