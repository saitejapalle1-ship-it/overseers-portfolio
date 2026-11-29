"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { brand } from "@/lib/content";

const slides = [
  { slug: "business-performance-marketing", title: "Business Performance Marketing" },
  { slug: "social-media-management", title: "Social Media Management" },
  { slug: "branding-and-creatives", title: "Branding & Creatives" },
  { slug: "web-design-development", title: "Web Design Development" },
];

const mosaics = [
  [
    { bg: "#111", fg: "#fff", label: "M" },
    { bg: "#f3f3f3", fg: "#111", label: "O" },
    { src: "/media/facade.jpg" },
    { src: "/media/plant.jpg" },
    { src: "/media/block.jpg" },
    { bg: "#d7e6f2", fg: "#1d4c7a", label: "✦" },
    { bg: "#111", fg: "#fff", label: "∿" },
    { src: "/media/office.jpg" },
  ],
  [
    { src: "/media/tower.jpg" },
    { bg: "#fff", fg: "#111", label: "%" },
    { bg: "#e23b2f", fg: "#fff", label: "▲" },
    { src: "/media/site.jpg" },
    { bg: "#111", fg: "#c8f54a", label: "✶" },
    { src: "/media/plans.jpg" },
    { bg: "#efe7ff", fg: "#6840ff", label: "▣" },
    { src: "/media/crane.jpg" },
  ],
  [
    { bg: "#111", fg: "#fff", label: "Aa" },
    { src: "/media/plant.jpg" },
    { bg: "#f4efe4", fg: "#111", label: "01" },
    { src: "/media/facade.jpg" },
    { src: "/media/block.jpg" },
    { bg: "#111", fg: "#fff", label: "⌘" },
    { bg: "#c8f54a", fg: "#111", label: "→" },
    { src: "/media/tower.jpg" },
  ],
  [
    { src: "/media/office.jpg" },
    { bg: "#fff", fg: "#111", label: "M" },
    { src: "/media/site.jpg" },
    { bg: "#1c1c1c", fg: "#fff", label: "O" },
    { bg: "#6d4dff", fg: "#fff", label: "✶" },
    { src: "/media/crane.jpg" },
    { bg: "#111", fg: "#fff", label: "%" },
    { src: "/media/plans.jpg" },
  ],
];

export function UpdatesDuo() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), 3400);
    return () => window.clearInterval(timer);
  }, [index]);

  const step = (direction: number) => setIndex((current) => (current + direction + slides.length) % slides.length);

  return (
    <article className="rounded-[28px] bg-[#141414] px-5 py-8 text-white md:px-10 md:py-10">
      <p className="text-sm leading-snug text-[var(--lime)]">Services Provided by {brand}</p>

      <Link key={slide.slug} href={`/services/${slide.slug}`} className="pop mt-8 grid overflow-hidden rounded-[20px] bg-[#c8f54a] text-black md:grid-cols-[1.05fr_0.95fr]">
        <div className="flex min-h-[200px] flex-col justify-end p-6 md:p-8">
          <p className="max-w-[18rem] text-[1.85rem] leading-[1.05] font-medium tracking-tight">{slide.title}</p>
          <p className="mt-4 text-sm font-medium">See what this covers</p>
        </div>
        <div aria-hidden="true" className="m-2 grid grid-cols-4 gap-1.5 rounded-[14px] bg-black p-2">
          {mosaics[index].map((tile, tileIndex) =>
            "src" in tile && tile.src ? (
              <Image key={`${tile.src}-${tileIndex}`} src={tile.src} alt="" width={120} height={90} className="aspect-[5/4] w-full rounded-[6px] object-cover" />
            ) : (
              <span key={`${"label" in tile ? tile.label : "tile"}-${tileIndex}`} className="grid aspect-[5/4] place-items-center rounded-[6px] text-sm font-medium" style={{ background: "bg" in tile ? tile.bg : "#111", color: "fg" in tile ? tile.fg : "#fff" }}>
                {"label" in tile && tile.label === "✶" ? <BrandMark className="h-4 w-3.5" /> : "label" in tile ? tile.label : ""}
              </span>
            ),
          )}
        </div>
      </Link>

      <div className="mt-6 flex items-center justify-between gap-4">
        <button type="button" aria-label="Previous update" onClick={() => step(-1)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-lg text-white">
          ↑
        </button>
        <div className="flex flex-1 flex-wrap items-center justify-center gap-2">
          {slides.map((item, itemIndex) => (
            <button
              key={item.slug}
              type="button"
              aria-label={`Show ${item.title}`}
              aria-current={itemIndex === index}
              onClick={() => setIndex(itemIndex)}
              className={`h-2 rounded-full transition-all ${itemIndex === index ? "w-8 bg-[var(--lime)]" : "w-2 bg-white/35"}`}
            />
          ))}
        </div>
        <button type="button" aria-label="Next update" onClick={() => step(1)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-lg text-white">
          ↓
        </button>
      </div>
    </article>
  );
}
