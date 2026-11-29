"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { EnquiryButton } from "@/components/enquiry";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const linkClass = "text-[12px] font-medium tracking-[0.16em] uppercase";

const work = [
  { href: "/showcase", label: "Showcase" },
  { href: "/collection", label: "Collection" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [workMenu, setWorkMenu] = useState(false);
  const hideWork = useRef<number | null>(null);
  const showWorkMenu = () => {
    if (hideWork.current) window.clearTimeout(hideWork.current);
    setWorkMenu(true);
  };
  const scheduleHideWork = () => {
    hideWork.current = window.setTimeout(() => setWorkMenu(false), 160);
  };
  const onDark = pathname.startsWith("/showcase");
  const ink = onDark ? "text-white" : "text-black";

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
      <div className="relative mx-auto flex h-[72px] max-w-[1440px] items-center px-5 md:px-8">
        <Link href="/" aria-label="Overseers home" className={`shrink-0 ${ink}`}>
          <BrandMark className="h-8 w-6" />
        </Link>

        <nav aria-label="Primary" className={`absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex ${ink}`}>
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={linkClass}>
            Home
          </Link>
          <DropdownMenu open={workMenu} onOpenChange={setWorkMenu}>
            <DropdownMenuTrigger
              onPointerEnter={showWorkMenu}
              onPointerLeave={scheduleHideWork}
              className={`group inline-flex items-center gap-1.5 ${linkClass}`}
            >
              Our work
              <ChevronDown className="size-3.5 transition-transform group-data-[state=open]:rotate-180" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              onPointerEnter={showWorkMenu}
              onPointerLeave={scheduleHideWork}
              className="z-[80] min-w-52 rounded-xl border border-black/20 bg-white p-1.5 text-black shadow-[0_16px_40px_rgba(0,0,0,0.22)]"
            >
              {work.map((item) => (
                <DropdownMenuItem
                  key={item.href}
                  asChild
                  className="px-3 py-2.5 text-[12px] font-medium tracking-[0.14em] !text-black uppercase focus:!bg-[#111] focus:!text-white data-[highlighted]:!bg-[#111] data-[highlighted]:!text-white"
                >
                  <Link href={item.href}>{item.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link href="/services" className={linkClass}>Our services</Link>
          <Link href="/campaigns" className={linkClass}>Our campaigns</Link>
          <Link href="/about" className={linkClass}>About us</Link>
        </nav>

        <EnquiryButton
          className={`ml-auto hidden min-h-10 items-center rounded-full border border-[#c6a15a] bg-transparent px-5 text-[12px] font-medium tracking-[0.16em] uppercase lg:inline-flex ${ink}`}
        >
          Get in touch
        </EnquiryButton>

        <button
          type="button"
          className={`ml-auto inline-flex size-11 items-center justify-center lg:hidden ${ink}`}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      {open ? (
        <div id="site-menu" className="bg-white/80 px-5 py-4 text-black backdrop-blur-md lg:hidden">
          <Link href="/" onClick={() => setOpen(false)} className={`block py-3 ${linkClass}`}>Home</Link>
          <button
            type="button"
            className={`flex w-full items-center justify-between py-3 ${linkClass}`}
            aria-expanded={workOpen}
            onClick={() => setWorkOpen((current) => !current)}
          >
            Our work
            <ChevronDown className={`size-3.5 transition-transform ${workOpen ? "rotate-180" : ""}`} />
          </button>
          {workOpen ? (
            <ul className="pb-2 pl-3">
              {work.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setOpen(false)} className={`block py-2 ${linkClass}`}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          <Link href="/services" onClick={() => setOpen(false)} className={`block py-3 ${linkClass}`}>Our services</Link>
          <Link href="/campaigns" onClick={() => setOpen(false)} className={`block py-3 ${linkClass}`}>Our campaigns</Link>
          <Link href="/about" onClick={() => setOpen(false)} className={`block py-3 ${linkClass}`}>About us</Link>
          <EnquiryButton
            onOpen={() => setOpen(false)}
            className="mt-3 inline-flex min-h-11 items-center rounded-full border border-[#c6a15a] px-5 text-[12px] font-medium tracking-[0.16em] text-black uppercase"
          >
            Get in touch
          </EnquiryButton>
        </div>
      ) : null}
    </header>
  );
}
