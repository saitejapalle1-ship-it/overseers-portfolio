import type { Metadata } from "next";
import { PortfolioMedia } from "@/components/portfolio-media";
import { listPortfolio } from "@/lib/portfolio-store";

export const metadata: Metadata = { title: "Showcase" };
export const dynamic = "force-dynamic";

export default async function ShowcasePage() {
  const showcase = await listPortfolio();
  return (
    <div className="bg-[#111] px-5 pt-40 pb-20 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-6xl font-medium tracking-tight">Portfolio</h1>
        <p className="mt-3 max-w-xl text-white/70">Films and stills from the Bengaluru studio.</p>
        {showcase.length === 0 ? (
          <div className="mt-10 rounded-[28px] bg-white p-8 text-black">
            <p className="text-lg font-medium">Nothing is on the portfolio yet.</p>
          </div>
        ) : null}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {showcase.map((item) => (
            <article key={item.id} className="rounded-[28px] bg-[var(--lime)] p-2 text-black">
              <PortfolioMedia piece={item} controls className="aspect-[16/10] w-full rounded-[22px] bg-black object-cover" />
              <div className="px-3 py-4">
                <h2 className="text-2xl font-medium">{item.name}</h2>
                {item.client ? <p className="text-sm">{item.client}</p> : null}
                {item.note ? <p className="mt-1 text-sm">{item.note}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
