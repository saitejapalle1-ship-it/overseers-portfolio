import type { Metadata } from "next";
import Link from "next/link";
import { resources } from "@/lib/content";

export const metadata: Metadata = { title: "Updates" };

export default function UpdatesPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-40 pb-20">
      <h1 className="text-6xl font-medium tracking-tight">Services Provided by Overseers</h1>
      <ol className="mt-10 space-y-3">
        {resources.slice(0, 12).map((item) => (
          <li key={item.slug}>
            <Link href={`/resource/${item.slug}`} className="flex items-baseline justify-between gap-4 rounded-2xl bg-white px-4 py-4">
              <span className="text-lg font-medium">{item.title}</span>
              <span className="text-xs tracking-[0.12em] uppercase text-neutral-500">{item.age}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
