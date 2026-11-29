import type { Metadata } from "next";
import Link from "next/link";
import { partners } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-40 pb-20">
      <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-500">A platform by</p>
      <h1 className="mt-3 text-6xl font-medium tracking-tight">The partnership</h1>
      <p className="mt-6 text-lg leading-relaxed">
        Overseers is the interface toolkit from the Bengaluru partnership. The same studio that holds programmes on site now holds a library of interface techniques: components, motion, icons, and a page-transition course.
      </p>
      <ul className="mt-10 divide-y divide-black/10 border-y border-black/10">
        {partners.map((partner) => (
          <li key={partner.name} className="flex items-baseline justify-between py-5">
            <span className="text-3xl font-medium tracking-tight">{[partner.name, partner.last].filter(Boolean).join(" ")}</span>
            <span className="text-sm text-neutral-500">{partner.role}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-[24px] bg-[var(--violet)] p-6 text-white">
          <p className="text-5xl font-medium">2017</p>
          <p className="mt-2 text-sm">Partnership formed in Bengaluru.</p>
        </div>
        <div className="rounded-[24px] bg-black p-6 text-white">
          <p className="text-5xl font-medium">{`ISO`}</p>
          <p className="mt-2 text-sm">ISO 9001:2015 quality system on the consulting practice.</p>
        </div>
      </div>
      <Link href="/showcase" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-[var(--lime)] px-5 text-sm font-semibold">
        See the work
      </Link>
    </div>
  );
}
