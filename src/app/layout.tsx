import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { clerkConfigured, clerkAppearance } from "@/config/auth";
import { AppProviders } from "@/components/layout/AppProviders";
import { img } from "@/config/site-images";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "@fontsource/anton/latin-400.css";
import "@fontsource/archivo/latin-400.css";
import "@fontsource/archivo/latin-500.css";
import "@fontsource/archivo/latin-600.css";
import "@fontsource/archivo/latin-700.css";
import "@fontsource/fraunces/latin-400-italic.css";
import "@fontsource/fraunces/latin-600-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Geaux337 — Your City. Your Plans. Your 337.",
    template: "%s | Geaux337",
  },
  description:
    "Discover live music, festivals, food and things to do across Lafayette and Acadiana.",
  icons: { icon: "/favicon.png" },
  openGraph: { type: "website", siteName: "Geaux337" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: ReactNode }) {
  const content = (
    <AppProviders>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-accent focus:p-2"
      >
        Skip to content
      </a>
      <SiteHeader logoSrc={img.logo} />
      <main id="main">{children}</main>
      <SiteFooter logoSrc={img.logo} />
    </AppProviders>
  );
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {clerkConfigured ? (
          <ClerkProvider
            appearance={clerkAppearance}
            signInUrl="/login"
            signUpUrl="/register"
          >
            {content}
          </ClerkProvider>
        ) : (
          content
        )}
      </body>
    </html>
  );
}
