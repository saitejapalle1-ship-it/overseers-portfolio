import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Caveat, Inter_Tight } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CustomCursor } from "@/components/custom-cursor";
import { PageFade } from "@/components/page-fade";
import { EnquiryProvider } from "@/components/enquiry";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const sans = Inter_Tight({
  variable: "--font-sans-face",
  subsets: ["latin"],
});

const script = Caveat({
  variable: "--font-script-face",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Overseers — Dev toolkit built to flex",
    template: "%s — Overseers",
  },
  description:
    "Overseers is a platform of interface resources, icons, easings, and a page transition course for people who build websites.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${script.variable} h-full antialiased`}>
      <body className="min-h-full overflow-x-hidden bg-[var(--paper)] text-[var(--ink)]">
        <TooltipProvider>
          <EnquiryProvider>
            <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:bg-black focus:px-3 focus:py-2 focus:text-white">
              Skip to content
            </a>
            <CustomCursor />
            <SiteHeader />
            <PageFade>
              <main id="content">{children}</main>
            </PageFade>
            <SiteFooter />
          </EnquiryProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
