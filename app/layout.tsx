import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppLock from "@/components/app-lock";
import { FEATURES } from "@/lib/features";
import PolarBackground from "@/components/polar-background";
import AnimatedFavicon from "@/components/animated-favicon";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Polarbear Finance",
  description: "A calmer way to manage your personal finances.",
  appleWebApp: { capable: true, title: "Polarbear", statusBarStyle: "black" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      data-theme="dark"
      data-scroll-behavior="smooth"
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PolarBackground />
        <AnimatedFavicon />
        {FEATURES.appLock ? <AppLock>{children}</AppLock> : children}
      </body>
    </html>
  );
}
