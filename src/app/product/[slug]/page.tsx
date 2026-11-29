import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, resources } from "@/lib/content";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return { title: product?.title ?? "Product" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const related = slug === "vault" ? resources.slice(0, 6) : resources.filter((item) => item.category.toLowerCase().includes(product.title.split(" ")[0].toLowerCase())).slice(0, 4);

  return (
    <div className="mx-auto max-w-5xl px-5 pt-40 pb-20">
      <p className="text-xs tracking-[0.16em] uppercase text-neutral-500">{product.kicker}</p>
      <h1 className="mt-3 text-6xl font-medium tracking-tight">{product.title}</h1>
      <p className="mt-5 max-w-xl text-lg">{product.summary}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/collection" className="inline-flex min-h-11 items-center rounded-full bg-black px-5 text-sm font-semibold text-white">Browse the collection</Link>
        <Link href="/showcase" className="inline-flex min-h-11 items-center rounded-full bg-[var(--lime)] px-5 text-sm font-semibold">See the work</Link>
      </div>
      <div className="mt-12 grid gap-3 sm:grid-cols-2">
        {(related.length ? related : resources.slice(0, 4)).map((item) => (
          <Link key={item.slug} href={`/resource/${item.slug}`} className="rounded-2xl bg-white p-5">
            <p className="text-xs tracking-[0.14em] uppercase text-neutral-500">{item.category}</p>
            <p className="mt-2 text-2xl font-medium tracking-tight">{item.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
