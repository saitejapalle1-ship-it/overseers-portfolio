import Link from "next/link";
import { EnquiryButton } from "@/components/enquiry";
import { partners, products } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-[#f2f2f2] text-[#141414]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-4 md:px-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-500">Product</p>
          <ul className="mt-4 space-y-2 text-sm">
            {products.map((product) => (
              <li key={product.slug}><Link href={`/product/${product.slug}`} className="hover:underline">{product.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-500">Community</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/showcase">Showcase</Link></li>
            <li><Link href="/about">About Overseers</Link></li>
            <li><Link href="/updates">Updates</Link></li>
            <li><Link href="/collection">Collection</Link></li>
            <li><Link href="/faq">FAQs</Link></li>
            <li><EnquiryButton className="hover:underline">Support</EnquiryButton></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-500">Account</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><EnquiryButton className="hover:underline">Talk to the studio</EnquiryButton></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-neutral-500">Created by</p>
          <ul className="mt-4 space-y-2 text-sm font-medium">
            {partners.map((partner) => (
              <li key={partner.name}>{[partner.name, partner.last].filter(Boolean).join(" ")}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-black/10 px-5 py-5 text-xs tracking-wide text-neutral-500 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>© {new Date().getFullYear()} Overseers</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/legal/licensing">Licensing</Link>
          <Link href="/legal/terms">T&Cs</Link>
          <Link href="/legal/privacy">Privacy</Link>
          <Link href="/legal/cookies">Cookies</Link>
        </div>
      </div>
    </footer>
  );
}
