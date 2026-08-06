import type { Metadata, Viewport } from "next";
import { fraunces, manrope } from "./fonts";
import { LocaleProvider } from "@/context/LocaleContext";
import { ToastProvider } from "@/context/ToastContext";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://glamgo.app"),
  title: {
    default: "GLAMGO — Beauty, delivered to your door",
    template: "%s · GLAMGO",
  },
  description:
    "Book top-rated hair, nails, makeup, brows, lashes, massage and bridal professionals who come to you. Premium beauty, on your schedule.",
  keywords: [
    "mobile beauty services",
    "at home hair stylist",
    "at home makeup artist",
    "nail technician near me",
    "bridal beauty booking",
  ],
  openGraph: {
    title: "GLAMGO — Beauty, delivered to your door",
    description:
      "Book top-rated beauty professionals who travel to you. Premium service, transparent pricing, real-time tracking.",
    url: "https://glamgo.app",
    siteName: "GLAMGO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GLAMGO — Beauty, delivered to your door",
    description: "Book top-rated beauty professionals who travel to you.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="min-h-dvh bg-[var(--color-bg)] font-sans antialiased">
        <LocaleProvider>
          <AuthProvider>
            <ToastProvider>{children}</ToastProvider>
          </AuthProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
