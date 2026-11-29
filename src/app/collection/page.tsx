import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { categories, resources } from "@/lib/content";

export const metadata: Metadata = { title: "Collection" };

export default async function CollectionPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const { q = "", category = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const known = categories.includes(category);
  const visible = resources.filter((item) => {
    const matchesCategory = !category || item.category === category;
    const matchesQuery = !query || item.title.toLowerCase().includes(query) || item.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-6xl px-5 pt-40 pb-20">
      <h1 className="text-6xl font-medium tracking-tight">Collection</h1>
      <p className="mt-3 text-neutral-600">{resources.length} resources in the Vault.</p>
      <form className="mt-8 flex flex-col gap-3 sm:flex-row" action="/collection">
        <input name="q" defaultValue={q} placeholder="Search resources" className="min-h-12 flex-1 rounded-full border bg-white px-4" />
        <button className="min-h-12 rounded-full bg-black px-5 text-sm font-semibold text-white" type="submit">Search</button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        <Chip href="/collection" current={!category}>All</Chip>
        {categories.map((item) => (
          <Chip key={item} href={`/collection?category=${encodeURIComponent(item)}`} current={category === item}>{item}</Chip>
        ))}
      </div>
      {category && !known ? <p className="mt-6 text-sm">That category is not in the Vault.</p> : null}
      {visible.length === 0 ? (
        <p className="mt-10 rounded-2xl bg-white p-6">Nothing matches {q || "that filter"}. Clear the search and try a category.</p>
      ) : (
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <li key={item.slug}>
              <Link href={`/resource/${item.slug}`} className="block h-full rounded-2xl bg-white p-5">
                <p className="text-xs tracking-[0.12em] uppercase text-neutral-500">{item.category}</p>
                <p className="mt-3 text-2xl font-medium tracking-tight">{item.title}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Chip({ href, current, children }: { href: string; current: boolean; children: ReactNode }) {
  return (
    <Link href={href} aria-current={current ? "page" : undefined} className="inline-flex min-h-9 items-center rounded-full bg-white px-3 text-xs aria-[current=page]:bg-black aria-[current=page]:text-white">
      {children}
    </Link>
  );
}
