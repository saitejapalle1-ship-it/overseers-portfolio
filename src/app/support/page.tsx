import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Get in touch" };

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-xl px-5 pt-40 pb-20">
      <h1 className="text-5xl font-medium tracking-tight">Get in touch</h1>
      <p className="mt-4 leading-relaxed">Questions about a brand, a campaign, or the studio start in the FAQs. This page does not open a ticket desk.</p>
      <Link href="/faq" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-black px-5 text-sm text-white">Read the FAQs</Link>
    </div>
  );
}
