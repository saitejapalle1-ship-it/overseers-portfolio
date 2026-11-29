import type { Metadata } from "next";
import { DeskConsole } from "@/components/desk-console";
import { DeskLogin } from "@/components/desk-login";
import { isDeskAuthed } from "@/lib/desk-auth";
import { listEnquiries } from "@/lib/enquiries";
import { listPortfolio } from "@/lib/portfolio-store";
import { getSiteCopy } from "@/lib/site-copy";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Desk" };

export default async function AdminPage() {
  if (!(await isDeskAuthed())) return <DeskLogin />;
  const [enquiries, copy, pieces] = await Promise.all([listEnquiries(), getSiteCopy(), listPortfolio()]);
  return <DeskConsole initialEnquiries={enquiries} initialCopy={copy} initialPieces={pieces} />;
}
