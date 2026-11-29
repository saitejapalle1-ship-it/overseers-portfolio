import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { resourceBySlug, resources } from "@/lib/content";

export function generateStaticParams() {
  return resources.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const resource = resourceBySlug(slug);
  return { title: resource?.title ?? "Resource" };
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = resourceBySlug(slug);
  if (!resource) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 pt-40 pb-20">
      <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-500">{resource.category} · {resource.age}</p>
      <h1 className="mt-3 text-5xl font-medium tracking-tight">{resource.title}</h1>
      <p className="mt-5 text-lg leading-relaxed">
        A studio note on {resource.title.toLowerCase()}. The frame below is the shape of the idea.
      </p>
      <div className="mt-8 flex h-64 items-center justify-center rounded-[28px] bg-[#111] text-white">
        <p className="text-center text-3xl font-medium tracking-tight">{resource.title}</p>
      </div>
      <div className="mt-6 flex gap-3">
        <Link href="/showcase" className="inline-flex min-h-11 items-center rounded-full bg-black px-5 text-sm text-white">See the work</Link>
        <Link href="/collection" className="inline-flex min-h-11 items-center rounded-full border px-5 text-sm">All resources</Link>
      </div>
    </article>
  );
}
