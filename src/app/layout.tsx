import { Suspense } from "react";
import type { Metadata } from "next";
import { Public_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { StorefrontShell } from "@/components/layout/StorefrontShell";
import { SearchModal } from "@/components/layout/SearchModal";
import { Toast } from "@/components/ui/Toast";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Palabra HCDI | Digital Store & e-Learning Marketplace",
  description:
    "Palabra Human Capital Development Institute — 750+ digital products with Resell Rights, 250+ e-Learning courses, and lifetime memberships.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${publicSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0B1F3A] font-light">
        <StoreProvider>
          <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <StorefrontShell>{children}</StorefrontShell>
          </Suspense>
          <SearchModal />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
