"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BrandMark } from "@/components/brand-mark";
import { quotes } from "@/lib/content";

type Kind = "count" | "timeline" | "grid" | "photo";

const orbit = [
  { title: "Number Odometer", kind: "count" as Kind, image: "" },
  { title: "Step-by-step Timeline", kind: "timeline" as Kind, image: "" },
  { title: "Animated Grid Overlay", kind: "grid" as Kind, image: "" },
  { title: "Product Hotspot Modal", kind: "photo" as Kind, image: "/media/crane.jpg" },
  { title: "Collage Focus Card", kind: "photo" as Kind, image: "/media/office.jpg" },
  { title: "Radial Cards Slider", kind: "photo" as Kind, image: "/media/tower.jpg" },
  { title: "Shutter Scroll Transition", kind: "photo" as Kind, image: "/media/facade.jpg" },
  { title: "Mega Navigation", kind: "photo" as Kind, image: "/media/site.jpg" },
];

function mix(start: number, end: number, t: number) {
  return start + (end - start) * t;
}

export function OrbitScene() {
  const scene = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const value = Math.round((Math.sin((now - start) / 650) * 0.5 + 0.5) * 999);
      if (count.current) count.current.textContent = `€${String(value).padStart(3, "0")}`;
      const node = scene.current;
      if (node) {
        const box = node.getBoundingClientRect();
        const total = node.offsetHeight - window.innerHeight;
        const seen = Math.min(Math.max(-box.top, 0), Math.max(total, 1));
        const next = seen / Math.max(total, 1);
        setProgress((current) => (Math.abs(current - next) > 0.01 ? next : current));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const fadeIn = Math.min(1, Math.max(0, (progress - 0.18) / 0.35));
  const headline = Math.max(0, 1 - progress * 1.8);

  return (
    <div ref={scene} className="relative h-[230vh]">
      <div data-cursor="drag" data-drag-status="grab" data-cursor-zone="light" className="sticky top-0 h-screen overflow-hidden">
        <div
          className="mx-auto max-w-6xl px-5 pt-36 text-center"
          style={{ opacity: headline, transform: `translateY(${-progress * 70}px)` }}
        >
          <h1 className="text-[clamp(2.5rem,5.1vw,5.15rem)] leading-none font-medium tracking-[-0.045em] md:whitespace-nowrap">
            Dev Toolkit <BrandMark className="mx-[0.12em] h-[0.72em] w-[0.58em] text-[var(--violet)]" /> Built to Flex
          </h1>
          <p className="mx-auto mt-7 text-sm leading-7 whitespace-nowrap text-neutral-800 md:text-[15px]">
            Studio for <span className="rounded-full bg-white px-2 py-0.5">branding</span> & <span className="rounded-full bg-white px-2 py-0.5">advertising</span>,{" "}
            <span className="rounded-full bg-white px-2 py-0.5">names</span>, <span className="rounded-full bg-white px-2 py-0.5">campaigns</span> and identities people{" "}
            <span className="rounded-full bg-white px-2 py-0.5">remember</span>
          </p>
        </div>

        <div className="pointer-events-none absolute inset-0" style={{ opacity: fadeIn, zIndex: 5 }}>
          <div className="absolute top-[30%] right-0 left-0 px-6 text-center">
            <p className="mx-auto max-w-3xl text-[clamp(1.55rem,2.5vw,2.35rem)] leading-snug font-medium tracking-tight">
              Overseers is an advertising and branding studio for companies that want to be remembered. We shape the names, campaigns, and identities behind work people notice.
            </p>
          </div>
          <div className="absolute top-[64%] left-1/2 w-[min(920px,100%)] -translate-x-1/2 -translate-y-1/2">
            <div className="flex items-center justify-center gap-6 text-[clamp(3rem,7vw,6rem)] font-medium tracking-tight text-black/[0.08]">
              <span>Play</span>
              <span className="w-64" />
              <span>Reel</span>
            </div>
            <div className="spin-slow pointer-events-none absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-black/15" />
            <Link href="/showcase" className="pointer-events-auto absolute top-1/2 left-1/2 w-72 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl bg-black text-white shadow-2xl">
              <Image src="/media/crew.jpg" alt="" width={640} height={360} className="h-36 w-full object-cover" />
              <span className="flex justify-between px-3 py-2 text-[11px]">
                <span>Overseers in use</span>
                <span>00:48</span>
              </span>
            </Link>
            <p className="script pointer-events-none absolute top-[78%] left-[62%] text-3xl text-[#ff5a3c]">See what it can do!</p>
          </div>
        </div>

        {orbit.map((card, index) => {
          const mid = (orbit.length - 1) / 2;
          const fromCenter = index - mid;
          const t = Math.min(1, Math.max(0, (progress - 0.02) / 0.72));
          const ease = t * t * (3 - 2 * t);
          const angle = (index / orbit.length) * Math.PI * 2 - Math.PI / 2 + progress * 0.9;
          const x = mix(fromCenter * 230, Math.cos(angle) * 700, ease);
          const y = mix(300 + Math.abs(fromCenter) * 16, Math.sin(angle) * 390, ease);
          const rot = mix(fromCenter * 9, Math.cos(angle) * 16, ease);
          return (
            <Link
              key={card.title}
              href="/collection"
              className="absolute top-1/2 left-1/2 z-[1] w-[270px] overflow-hidden rounded-[18px] bg-[#141414] text-white shadow-[0_20px_50px_rgba(0,0,0,0.18)]"
              style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rot}deg)` }}
            >
              <div className="relative h-[168px] overflow-hidden bg-[#111]">
                {card.kind === "count" ? (
                  <div className="grid h-full place-items-center">
                    <span ref={count} className="text-5xl font-medium tracking-tight">€000</span>
                  </div>
                ) : null}
                {card.kind === "timeline" ? (
                  <div className="h-full bg-[#f3efe4] px-5 py-4 text-[#141414]">
                    <div className="ml-2 h-full border-l border-black/20 pl-4 text-xs leading-6">
                      <p>Strategy</p>
                      <p>Design</p>
                      <p>Build</p>
                      <p>Ship</p>
                    </div>
                  </div>
                ) : null}
                {card.kind === "grid" ? <div className="scan grid h-full place-items-end p-4 text-4xl font-medium">The Grid</div> : null}
                {card.kind === "photo" ? <Image src={card.image} alt="" width={540} height={340} className="h-full w-full object-cover" /> : null}
              </div>
              <p className="px-3 py-2 text-[11px]">{card.title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function QuoteReel() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % quotes.length), 3200);
    return () => window.clearInterval(timer);
  }, []);
  const item = quotes[index];
  return (
    <div data-vertical-slider="" data-cursor-zone="violet" className="relative rounded-[28px] bg-[#ececec] p-3">
      <button type="button" data-cursor="prev" aria-label="Previous quote" onClick={() => setIndex((current) => (current - 1 + quotes.length) % quotes.length)} className="absolute inset-x-3 top-3 z-10 h-[46%] rounded-[24px]" />
      <button type="button" data-cursor="next" aria-label="Next quote" onClick={() => setIndex((current) => (current + 1) % quotes.length)} className="absolute inset-x-3 bottom-12 z-10 h-[40%] rounded-[24px]" />
      <blockquote key={item.name} className="pop pointer-events-none min-h-64 rounded-[24px] bg-[var(--violet)] p-8 text-white">
        <p className="text-[clamp(1.6rem,2.4vw,2.2rem)] leading-snug font-medium tracking-tight">{item.quote}</p>
        <footer className="mt-6 text-sm">
          <span className="script text-3xl">{item.name}</span>
          <span className="mt-2 block text-[11px] tracking-[0.14em] uppercase">{item.role}</span>
        </footer>
      </blockquote>
      <div className="relative z-20 mt-3 flex justify-end gap-2 px-2">
        {quotes.map((quote, quoteIndex) => (
          <button key={quote.name} type="button" aria-label={`Show quote from ${quote.name}`} onClick={() => setIndex(quoteIndex)} className={`h-2.5 rounded-full ${quoteIndex === index ? "w-8 bg-[var(--violet)]" : "w-2.5 bg-black/20"}`} />
        ))}
      </div>
    </div>
  );
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setShown(true);
    }, { threshold: 0.18 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`${className} ${shown ? "rise" : "rise-wait"}`}>{children}</div>;
}
