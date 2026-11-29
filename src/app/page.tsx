import Link from "next/link";
import { PortfolioMedia } from "@/components/portfolio-media";
import { EnquiryButton } from "@/components/enquiry";
import { Newsletter } from "@/components/newsletter";
import { OrbitScene, QuoteReel } from "@/components/stage";
import { Toolkit } from "@/components/toolkit";
import { UpdatesDuo } from "@/components/updates-duo";
import { benefits, brand, studios } from "@/lib/content";
import { getSiteCopy } from "@/lib/site-copy";
import { listPortfolio } from "@/lib/portfolio-store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [showcase, copy] = await Promise.all([listPortfolio(), getSiteCopy()]);
  return (
    <>
      <OrbitScene />

      <section id="services" className="mx-auto max-w-6xl px-5 pt-8 pb-20">
        <UpdatesDuo slides={copy.services.map((service) => ({ slug: service.slug, title: service.title }))} />
      </section>

      <Toolkit />

      <section className="mx-auto max-w-5xl px-5 py-10">
        <h2 className="max-w-3xl text-[clamp(2.4rem,5vw,4.2rem)] leading-[1] font-medium tracking-tight">
          Level up your game and join a community of creatives who love building great websites as much as you do.
        </h2>
        <p className="script mt-2 text-3xl text-[#ff5a3c]">Why {brand}?</p>
        <div className="mt-10 divide-y divide-black/10">
          {benefits.map((item) => (
            <div key={item.title} className="grid gap-3 py-6 md:grid-cols-2">
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-700">{item.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs tracking-[0.16em] uppercase text-neutral-500">Trusted by studios</p>
        <div data-cursor="drag" data-drag-status="grab" data-cursor-zone="light" className="mt-4 overflow-hidden">
          <div className="marquee flex w-max gap-12 text-3xl font-medium tracking-tight text-neutral-700">
            {[...studios, ...studios, ...studios, ...studios].map((studio, index) => <span key={`${studio}-${index}`}>{studio}</span>)}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-16 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="relative flex min-h-80 flex-col justify-between overflow-hidden rounded-[50%] bg-[#161616] p-10 text-white">
          <div className="spin-slow pointer-events-none absolute inset-8 rounded-full border border-dashed border-[var(--lime)]/50" />
          <p className="relative text-sm text-[var(--lime)]">Connect worldwide</p>
          <p className="script relative text-3xl text-[var(--lime)]">{brand}’s global community</p>
        </div>
        <QuoteReel />
      </section>

      <section className="bg-[#111] px-5 py-20 text-white">
        <h2 className="text-center text-[clamp(3rem,8vw,7rem)] font-medium tracking-tight">
          Made with {brand}
        </h2>
        <p className="script text-center text-3xl text-[var(--lime)]">These folks are talented</p>
        <div data-cursor="drag" data-drag-status="grab" data-cursor-zone="neutral-600" className="mx-auto mt-10 max-w-6xl overflow-hidden">
          <div className="marquee marquee-slow flex w-max gap-4">
            {showcase.length === 0 ? (
              <p className="text-sm text-white/70">The showcase is empty.</p>
            ) : null}
            {[...showcase, ...showcase].map((item, index) => (
              <Link key={`${item.id}-${index}`} href="/showcase" className="w-80 shrink-0 rounded-[24px] bg-[var(--lime)] p-2 text-black">
                <PortfolioMedia piece={item} className="aspect-[16/10] w-full rounded-[18px] object-cover" />
                <div className="flex items-center justify-between gap-3 px-2 py-3 text-sm font-medium">
                  <span>{item.name}</span>
                  <span>{item.client || item.note}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link href="/showcase" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-black">
            Explore showcase
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2">
        <div className="rounded-[28px] bg-[#161616] p-8 text-white">
          <p className="text-xs tracking-[0.16em] text-[var(--lime)] uppercase">{copy.newBusiness.kicker}</p>
          <h2 className="mt-3 text-4xl font-medium tracking-tight">{copy.newBusiness.title}</h2>
          <p className="mt-3 text-sm text-white/70">{copy.newBusiness.body}</p>
          <EnquiryButton className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--lime)] px-5 text-sm font-semibold text-black">
            Talk to the studio
          </EnquiryButton>
        </div>
        <div className="rounded-[28px] bg-white p-8">
          <Newsletter />
        </div>
      </section>
    </>
  );
}
