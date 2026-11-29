import type { Metadata } from "next";
import { notFound } from "next/navigation";

const pages: Record<string, { title: string; body: string }> = {
  licensing: {
    title: "Licensing",
    body: "Work shown here is illustrative. Campaign and identity files are licensed per project. Do not republish them as a stock library.",
  },
  terms: {
    title: "Terms",
    body: "This website presents the Overseers studio.",
  },
  privacy: {
    title: "Privacy",
    body: "Forms on this demo do not leave the browser. There is no mailing list, analytics vendor, or account database connected.",
  },
  cookies: {
    title: "Cookies",
    body: "The site does not set tracking cookies.",
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: pages[slug]?.title ?? "Legal" };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return (
    <div className="mx-auto max-w-2xl px-5 pt-40 pb-20">
      <h1 className="text-5xl font-medium tracking-tight">{page.title}</h1>
      <p className="mt-6 leading-relaxed">{page.body}</p>
    </div>
  );
}
