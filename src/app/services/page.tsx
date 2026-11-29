import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { brand, services } from "@/lib/content";
import { getSiteCopy } from "@/lib/site-copy";

export const metadata: Metadata = { title: "Our services" };

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const copy = await getSiteCopy();
  return (
    <div className="mx-auto max-w-5xl px-5 pt-36 pb-20">
      <p className="text-sm text-[var(--lime)]">Services Provided by {brand}</p>
      <h1 className="mt-3 text-5xl font-medium tracking-tight md:text-6xl">Our services</h1>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {copy.services.map((service) => (
          <li key={service.slug}>
            <Link href={`/services/${service.slug}`} className="relative flex min-h-52 flex-col justify-end overflow-hidden rounded-[20px] p-5 text-white">
              <Image src={services.find((item) => item.slug === service.slug)?.image ?? service.slug} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
              <span className="relative text-2xl font-medium tracking-tight">{service.title}</span>
              <span className="relative mt-2 max-w-md text-sm leading-relaxed text-white/80">{service.lead}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
