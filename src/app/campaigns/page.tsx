import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Our campaigns" };

const campaigns = [
  {
    href: "/services/business-performance-marketing",
    title: "Performance campaigns",
    body: "Paid search and paid social planned against enquiries, bookings, or sales, with the landing page written in the same line as the ad.",
  },
  {
    href: "/services/branding-and-creatives",
    title: "Brand campaigns",
    body: "One idea, a key visual, and the line that holds posters, films, and posts together.",
  },
  {
    href: "/services/social-media-management",
    title: "Social campaigns",
    body: "Launches and offers set on top of the regular calendar, written and designed in the brand’s voice.",
  },
];

export default function CampaignsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-36 pb-20">
      <h1 className="text-5xl font-medium tracking-tight md:text-6xl">Our campaigns</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed">
        Campaigns from the Bengaluru studio: the offer, the pictures, and the pages that carry them.
      </p>
      <ul className="mt-10 divide-y divide-black/10 border-y border-black/10">
        {campaigns.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="block py-6">
              <h2 className="text-2xl font-medium tracking-tight">{item.title}</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-700">{item.body}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
