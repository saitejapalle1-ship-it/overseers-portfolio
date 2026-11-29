import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryButton } from "@/components/enquiry";
import { brand, services } from "@/lib/content";
import { getSiteCopy } from "@/lib/site-copy";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const copy = await getSiteCopy();
  return { title: copy.services.find((item) => item.slug === slug)?.title ?? "Service" };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const copy = await getSiteCopy();
  const service = copy.services.find((item) => item.slug === slug);
  const source = services.find((item) => item.slug === slug);
  if (!service || !source) notFound();
  const others = copy.services.filter((item) => item.slug !== service.slug);

  return (
    <article className="mx-auto max-w-5xl px-5 pt-36 pb-20">
      <Link href="/services" className="text-sm font-medium text-neutral-600">
        All services
      </Link>
      <div className="mt-6 rounded-[28px] bg-[#141414] px-5 py-8 text-white md:px-10 md:py-10">
        <p className="text-sm leading-snug text-[var(--lime)]">Services Provided by {brand}</p>
        <div className="mt-8 rounded-[20px] bg-[#c8f54a] p-6 text-black md:p-8">
          <h1 className="max-w-xl text-[clamp(2.2rem,5vw,3.4rem)] leading-[1.02] font-medium tracking-tight">{service.title}</h1>
          <p className="mt-4 max-w-xl text-lg leading-snug">{service.lead}</p>
        </div>
        <ol className="mt-6 divide-y divide-white/10">
          {service.offerings.map((offering, index) => (
            <li key={offering.title} className="grid gap-3 py-6 md:grid-cols-[7rem_1fr] md:gap-8">
              <p className="text-sm font-medium tracking-[0.14em] text-[var(--lime)] uppercase">{String(index + 1).padStart(2, "0")}</p>
              <div>
                <h2 className="text-2xl font-medium tracking-tight">{offering.title}</h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">{offering.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap gap-3">
          <EnquiryButton className="inline-flex min-h-11 items-center rounded-full bg-[var(--lime)] px-5 text-sm font-semibold text-black">
            Talk to the studio
          </EnquiryButton>
        </div>
      </div>

      <div className="mt-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-neutral-500 uppercase">The other services</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={`/services/${item.slug}`} className="relative flex min-h-40 flex-col justify-end overflow-hidden rounded-[20px] p-5 text-lg leading-tight font-medium tracking-tight text-white">
                <Image src={services.find((entry) => entry.slug === item.slug)?.image ?? ""} alt="" fill sizes="(min-width: 640px) 30vw, 100vw" className="object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15" />
                <span className="relative">{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
