"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from "react";
import { COURSES, Course } from "@/data/catalog";

export interface CartItem {
  id: string;
  title: string;
  price: number;
  type: "Digital Product" | "e-Learning Course" | "Membership";
  meta: string;
  quantity: number;
}

interface StoreContextValue {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  wishlistIds: string[];
  toggleWishlist: (id: string, title?: string) => void;
  isInWishlist: (id: string) => boolean;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
  courses: Course[];
  addCourse: (course: Omit<Course, "id" | "slug" | "rating" | "studentsCount" | "instructor" | "modules" | "certificateIncluded">) => void;
  updateCourse: (id: string, updates: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "dp-1",
      title: "AI for Entrepreneurs",
      price: 4.95,
      type: "Digital Product",
      meta: "eBook · Resell Rights",
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>(["c-1", "dp-6"]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [courses, setCourses] = useState<Course[]>(COURSES);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, "quantity">) => {
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === item.id);
        if (existing) {
          return prev.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, { ...item, quantity: 1 }];
      });
      showToast(`Added "${item.title}" to your cart`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const toggleWishlist = useCallback(
    (id: string, title?: string) => {
      const exists = wishlistIds.includes(id);
      setWishlistIds((prev) =>
        exists ? prev.filter((item) => item !== id) : [...prev, id]
      );
      if (exists) {
        showToast(
          title ? `Removed "${title}" from wishlist` : "Removed from wishlist"
        );
      } else {
        showToast(
          title ? `Saved "${title}" to wishlist` : "Saved to wishlist"
        );
      }
    },
    [wishlistIds, showToast]
  );

  const isInWishlist = useCallback(
    (id: string) => wishlistIds.includes(id),
    [wishlistIds]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const addCourse = useCallback(
    (
      newCourse: Omit<
        Course,
        | "id"
        | "slug"
        | "rating"
        | "studentsCount"
        | "instructor"
        | "modules"
        | "certificateIncluded"
      >
    ) => {
      const id = `c-${Date.now()}`;
      const slug = newCourse.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const created: Course = {
        ...newCourse,
        id,
        slug: slug || id,
        rating: 5.0,
        studentsCount: 1,
        instructor: "Palabra HCDI Faculty",
        certificateIncluded: true,
        modules: [
          {
            title: "Module 1: Foundations & Setup",
            lessons: ["Introduction & Overview", "Core Implementation Steps"],
          },
        ],
      };
      setCourses((prev) => [created, ...prev]);
      showToast(`Added course "${created.title}"`);
    },
    [showToast]
  );

  const updateCourse = useCallback(
    (id: string, updates: Partial<Course>) => {
      setCourses((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
      );
      showToast("Course updated");
    },
    [showToast]
  );

  const deleteCourse = useCallback(
    (id: string) => {
      const target = courses.find((c) => c.id === id);
      setCourses((prev) => prev.filter((c) => c.id !== id));
      showToast(
        target ? `Deleted course "${target.title}"` : "Course deleted"
      );
    },
    [courses, showToast]
  );

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
        wishlistIds,
        toggleWishlist,
        isInWishlist,
        isSearchOpen,
        setIsSearchOpen,
        toastMessage,
        showToast,
        courses,
        addCourse,
        updateCourse,
        deleteCourse,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
