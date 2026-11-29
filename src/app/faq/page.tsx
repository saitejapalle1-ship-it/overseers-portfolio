import type { Metadata } from "next";
import { FaqList } from "@/components/faq-list";
import { getSiteCopy } from "@/lib/site-copy";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "FAQs" };

export default async function FaqPage() {
  const copy = await getSiteCopy();
  return <FaqList faqs={copy.faqs} />;
}
