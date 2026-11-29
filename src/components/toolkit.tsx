"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { products } from "@/lib/content";

const count = products.length;

function signedDelta(index: number, offset: number) {
  const raw = index - offset;
  return raw - Math.round(raw / count) * count;
}

function nearestOffset(current: number, index: number) {
  let best = index;
  let bestDistance = Infinity;
  for (const turn of [-1, 0, 1]) {
    const candidate = index + turn * count;
    const distance = Math.abs(candidate - current);
    if (distance < bestDistance) {
      best = candidate;
      bestDistance = distance;
    }
  }
  return best;
}

function CardArt({ slug }: { slug: string }) {
  if (slug === "vault") {
    return (
      <div className="mx-auto w-[86%] overflow-hidden rounded-2xl bg-black/80 p-3 text-[10px] text-white/70">
        <div className="mb-2 flex justify-between">
          <span>OVERSEERS</span>
          <span>The Vault</span>
        </div>
        <div className="grid grid-cols-[72px_1fr] gap-2">
          <div className="space-y-1">
            <p className="rounded bg-white/10 px-1 py-1 text-white">Hover</p>
            <p>Scroll</p>
            <p>Buttons</p>
          </div>
          <div className="grid grid-cols-2 gap-1">
            <span className="h-10 rounded bg-[#c8f54a]" />
            <span className="h-10 rounded bg-[#6d4dff]" />
            <span className="col-span-2 h-8 rounded bg-white/10" />
          </div>
        </div>
      </div>
    );
  }
  if (slug === "page-transition-course") {
    return (
      <div className="relative mx-auto h-28 w-40">
        <span className="absolute top-3 left-6 h-20 w-28 rotate-[-8deg] rounded-2xl bg-[#d9d4c8]" />
        <span className="absolute top-2 left-8 h-20 w-28 rotate-[6deg] rounded-2xl bg-[#efece4]" />
        <Image src="/media/crew.jpg" alt="" width={240} height={140} className="absolute top-0 left-4 h-20 w-28 rounded-2xl object-cover" />
      </div>
    );
  }
  if (slug === "button-pack") {
    const colors = ["#6d4dff", "#c8f54a", "#ff5a3c", "#ffffff", "#111111", "#b7a6ff", "#f4d35e", "#7dce82"];
    return (
      <div className="relative mx-auto h-36 w-36">
        {colors.map((color, index) => {
          const angle = (index / colors.length) * Math.PI * 2;
          const x = Math.cos(angle) * 48;
          const y = Math.sin(angle) * 26;
          return (
            <span
              key={color}
              className="absolute top-1/2 left-1/2 h-8 w-12 rounded-md shadow"
              style={{ background: color, transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${index * 16 - 20}deg)` }}
            />
          );
        })}
      </div>
    );
  }
  if (slug === "easings") {
    return (
      <div className="relative mx-auto grid h-36 place-items-center">
        <p className="text-5xl font-medium tracking-tight text-black/10">OVERSEERS</p>
        <span className="absolute grid size-12 place-items-center rounded-full bg-[var(--violet)] text-white">
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
            <path fill="currentColor" d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h1Zm2 0h6V8a3 3 0 0 0-6 0v2Z" />
          </svg>
        </span>
      </div>
    );
  }
  if (slug === "icons") {
    return (
      <div className="mx-auto grid w-44 grid-cols-3 gap-2 text-center text-[10px]">
        {["↑", "→", "mark", "▢", "○", "＋"].map((mark) => (
          <span key={mark} className="grid h-12 place-items-center rounded-xl bg-black/80 text-base text-white">
            {mark === "mark" ? <BrandMark className="h-5 w-4" /> : mark}
          </span>
        ))}
      </div>
    );
  }
  return (
    <div className="mx-auto flex justify-center -space-x-3">
      {["#ff5a3c", "#c8f54a", "#ffffff", "#6d4dff", "#111111"].map((color) => (
        <span key={color} className="size-12 rounded-full border-2 border-[#6d4dff]" style={{ background: color }} />
      ))}
    </div>
  );
}

export function Toolkit() {
  const stage = useRef<HTMLDivElement>(null);
  const origin = useRef(0);
  const pointerX = useRef<number | null>(null);
  const [offset, setOffset] = useState(0);
  const [spread, setSpread] = useState(420);
  const [dragging, setDragging] = useState(false);
  const active = ((Math.round(offset) % count) + count) % count;

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const measure = () => setSpread(Math.min(560, Math.max(280, node.clientWidth * 0.5)));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a")) return;
    pointerX.current = event.clientX;
    origin.current = offset;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (pointerX.current === null) return;
    setOffset(origin.current - (event.clientX - pointerX.current) / spread);
  }

  function finish() {
    if (pointerX.current === null) return;
    pointerX.current = null;
    setDragging(false);
    setOffset((current) => Math.round(current));
  }

  return (
    <section className="overflow-hidden px-5 py-20">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.95] font-medium tracking-tight">
          A growing toolkit for creative developers
        </h2>
        <p className="mt-4 text-sm">Identity, campaigns, and the craft behind the work:</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Toolkit">
          {products.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={index === active}
              onClick={() => setOffset((current) => nearestOffset(current, index))}
              className={`min-h-10 rounded-full px-4 text-sm ${index === active ? "bg-black text-white" : "bg-white"}`}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={stage}
        data-cursor="drag"
        data-drag-status={dragging ? "grabbing" : "grab"}
        data-cursor-zone="light"
        className="relative mx-auto mt-8 h-[560px] max-w-6xl touch-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finish}
        onPointerCancel={finish}
      >
        <div className="pointer-events-none absolute top-1/2 right-[-10%] left-[-10%] border-t border-dashed border-black/15" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-black/10" />
        {products.map((product, index) => {
          const delta = signedDelta(index, offset);
          const visible = Math.abs(delta) < 1.75;
          return (
            <article
              key={product.slug}
              data-dragging={dragging ? "true" : "false"}
              className={`deck-card absolute top-1/2 left-1/2 flex h-[500px] w-[min(340px,78vw)] flex-col rounded-[28px] px-7 pt-7 pb-6 text-center shadow-[0_24px_60px_rgba(0,0,0,0.16)] ${product.tone}`}
              style={{
                transform: `translate(-50%, -50%) translateX(${delta * spread}px) rotate(${delta * 18}deg) scale(${1 - Math.min(Math.abs(delta), 1.2) * 0.08})`,
                zIndex: 20 - Math.round(Math.abs(delta) * 8),
                opacity: visible ? 1 : 0,
                pointerEvents: "none",
              }}
            >
              <p className="text-[10px] tracking-[0.22em] uppercase opacity-60">{product.kicker}</p>
              <div className="mt-8">
                <BrandMark className="mx-auto h-9 w-7" />
                <h3 className="mt-3 text-[clamp(2.2rem,4vw,3.1rem)] leading-none font-medium tracking-tight">{product.title}</h3>
                <p className="mx-auto mt-3 max-w-[16rem] text-sm leading-snug opacity-80">{product.summary}</p>
              </div>
              <div className="mt-auto">
                <CardArt slug={product.slug} />
              </div>
              <Link
                href={`/product/${product.slug}`}
                className="mx-auto mt-4 inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-black"
                style={{ pointerEvents: Math.abs(delta) < 0.45 ? "auto" : "none" }}
                tabIndex={Math.abs(delta) < 0.45 ? 0 : -1}
              >
                Discover
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
