import type { Metadata } from "next";
import Image from "next/image";
import { listPortfolio } from "@/lib/portfolio-store";

export const metadata: Metadata = { title: "Showcase" };
export const dynamic = "force-dynamic";

export default async function ShowcasePage() {
  const showcase = await listPortfolio();
  return (
    <div className="bg-[#111] px-5 pt-40 pb-20 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-6xl font-medium tracking-tight">Made with Overseers</h1>
        <p className="mt-3 max-w-xl text-white/70">Sites from the showcase use pieces from the Vault. Counts are illustrative.</p>
        {showcase.length === 0 ? (
          <div className="mt-10 rounded-[28px] bg-white p-8 text-black">
            <p className="text-lg font-medium">Nothing is on the showcase yet.</p>
          </div>
        ) : null}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {showcase.map((item) => (
            <article key={item.id} className="rounded-[28px] bg-[var(--lime)] p-2 text-black">
              <Image src={item.image} alt="" width={1200} height={760} className="aspect-[16/10] w-full rounded-[22px] object-cover" />
              <div className="flex items-center justify-between px-3 py-4">
                <div>
                  <h2 className="text-2xl font-medium">{item.name}</h2>
                  <p className="text-sm">{item.handle}</p>
                </div>
                <p className="text-sm font-semibold">{item.used} resources used</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
