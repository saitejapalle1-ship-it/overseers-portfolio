"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DeskPortfolio } from "@/components/desk-portfolio";
import type { Enquiry } from "@/lib/enquiries";
import type { PortfolioPiece } from "@/lib/portfolio-media";
import type { SiteCopy } from "@/lib/site-copy";

const field = "min-h-11 w-full rounded-lg border border-black/20 bg-white px-3 text-sm outline-none focus:border-black";
const area = `${field} min-h-28 py-2`;

function when(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function DeskConsole({
  initialEnquiries,
  initialCopy,
  initialPieces,
}: {
  initialEnquiries: Enquiry[];
  initialCopy: SiteCopy;
  initialPieces: PortfolioPiece[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"enquiries" | "text" | "portfolio">("enquiries");
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [copy, setCopy] = useState(initialCopy);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const unread = enquiries.filter((item) => !item.read).length;

  async function logout() {
    await fetch("/api/desk/session", { method: "DELETE" });
    router.refresh();
  }

  async function mark(id: string, read: boolean) {
    const response = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, read }),
    });
    const payload = await response.json();
    if (response.ok) setEnquiries(payload.enquiries);
  }

  async function save() {
    setPending(true);
    setError("");
    setMessage("");
    const response = await fetch("/api/desk/copy", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ copy }),
    });
    const payload = await response.json().catch(() => ({}));
    setPending(false);
    if (!response.ok) {
      setError(payload.error || "The text could not be saved.");
      return;
    }
    setCopy(payload.copy);
    setMessage("Saved. The public site is using this text.");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-5xl px-5 pt-28 pb-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-medium tracking-[0.16em] text-[#8a7040] uppercase">Overseers desk</p>
          <h1 className="mt-2 text-4xl font-medium tracking-tight">Studio desk</h1>
        </div>
        <button type="button" onClick={logout} className="min-h-10 rounded-full border border-black/20 px-4 text-sm">
          Sign out
        </button>
      </div>
      <div className="mt-6 flex gap-2">
        <button type="button" onClick={() => setTab("enquiries")} className={`min-h-10 rounded-full px-4 text-sm ${tab === "enquiries" ? "bg-black text-white" : "bg-white"}`}>
          Enquiries{unread ? ` (${unread} new)` : ""}
        </button>
        <button type="button" onClick={() => setTab("text")} className={`min-h-10 rounded-full px-4 text-sm ${tab === "text" ? "bg-black text-white" : "bg-white"}`}>
          Website text
        </button>
        <button type="button" onClick={() => setTab("portfolio")} className={`min-h-10 rounded-full px-4 text-sm ${tab === "portfolio" ? "bg-black text-white" : "bg-white"}`}>
          Portfolio
        </button>
      </div>

      {tab === "portfolio" ? <DeskPortfolio initialPieces={initialPieces} /> : null}

      {tab === "enquiries" ? (
        <div className="mt-6 grid gap-4">
          {enquiries.length === 0 ? (
            <p className="rounded-2xl border border-black/10 bg-white p-6 text-sm text-neutral-600">No enquiries yet. They appear here when someone uses Get in touch.</p>
          ) : (
            enquiries.map((item) => (
              <article key={item.id} className="rounded-2xl border border-black/10 bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-medium">{item.name}</h2>
                    <p className="mt-1 text-sm text-neutral-500">{when(item.createdAt)} IST</p>
                  </div>
                  <button type="button" onClick={() => mark(item.id, !item.read)} className="min-h-9 rounded-full border border-black/15 px-3 text-xs font-medium uppercase tracking-[0.12em]">
                    {item.read ? "Mark as new" : "Mark as read"}
                  </button>
                </div>
                <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  <div><dt className="text-neutral-500">Email</dt><dd>{item.email}</dd></div>
                  <div><dt className="text-neutral-500">Phone</dt><dd>{item.phone}</dd></div>
                  <div><dt className="text-neutral-500">Company</dt><dd>{item.company || "Not given"}</dd></div>
                  <div><dt className="text-neutral-500">City</dt><dd>{item.city || "Not given"}</dd></div>
                  <div><dt className="text-neutral-500">Service</dt><dd>{item.service}</dd></div>
                  <div><dt className="text-neutral-500">Budget</dt><dd>{item.budget || "Not given"}</dd></div>
                  <div><dt className="text-neutral-500">Timing</dt><dd>{item.timing || "Not given"}</dd></div>
                  <div className="sm:col-span-2"><dt className="text-neutral-500">Brief</dt><dd className="whitespace-pre-wrap">{item.brief}</dd></div>
                </dl>
              </article>
            ))
          )}
        </div>
      ) : tab === "text" ? (
        <div className="mt-6 grid gap-8">
          <section className="grid gap-4 rounded-2xl border border-black/10 bg-white p-5">
            <h2 className="text-xl font-medium">Homepage note</h2>
            <label className="grid gap-1 text-sm font-medium">Label<input className={field} value={copy.newBusiness.kicker} onChange={(event) => setCopy({ ...copy, newBusiness: { ...copy.newBusiness, kicker: event.target.value } })} /></label>
            <label className="grid gap-1 text-sm font-medium">Title<input className={field} value={copy.newBusiness.title} onChange={(event) => setCopy({ ...copy, newBusiness: { ...copy.newBusiness, title: event.target.value } })} /></label>
            <label className="grid gap-1 text-sm font-medium">Paragraph<textarea className={area} value={copy.newBusiness.body} onChange={(event) => setCopy({ ...copy, newBusiness: { ...copy.newBusiness, body: event.target.value } })} /></label>
          </section>

          {copy.services.map((service, serviceIndex) => (
            <section key={service.slug} className="grid gap-4 rounded-2xl border border-black/10 bg-white p-5">
              <h2 className="text-xl font-medium">{service.title}</h2>
              <label className="grid gap-1 text-sm font-medium">Title<input className={field} value={service.title} onChange={(event) => {
                const services = copy.services.slice();
                services[serviceIndex] = { ...service, title: event.target.value };
                setCopy({ ...copy, services });
              }} /></label>
              <label className="grid gap-1 text-sm font-medium">Lead<textarea className={area} value={service.lead} onChange={(event) => {
                const services = copy.services.slice();
                services[serviceIndex] = { ...service, lead: event.target.value };
                setCopy({ ...copy, services });
              }} /></label>
              {service.offerings.map((offering, offeringIndex) => (
                <div key={`${service.slug}-${offeringIndex}`} className="grid gap-2 rounded-xl bg-[#f7f7f7] p-3">
                  <label className="grid gap-1 text-sm font-medium">Offering {offeringIndex + 1}<input className={field} value={offering.title} onChange={(event) => {
                    const offerings = service.offerings.slice();
                    offerings[offeringIndex] = { ...offering, title: event.target.value };
                    const services = copy.services.slice();
                    services[serviceIndex] = { ...service, offerings };
                    setCopy({ ...copy, services });
                  }} /></label>
                  <textarea className={area} value={offering.body} onChange={(event) => {
                    const offerings = service.offerings.slice();
                    offerings[offeringIndex] = { ...offering, body: event.target.value };
                    const services = copy.services.slice();
                    services[serviceIndex] = { ...service, offerings };
                    setCopy({ ...copy, services });
                  }} />
                </div>
              ))}
            </section>
          ))}

          <section className="grid gap-4 rounded-2xl border border-black/10 bg-white p-5">
            <h2 className="text-xl font-medium">Campaigns</h2>
            {copy.campaigns.map((campaign, index) => (
              <div key={campaign.href} className="grid gap-2">
                <label className="grid gap-1 text-sm font-medium">Title<input className={field} value={campaign.title} onChange={(event) => {
                  const campaigns = copy.campaigns.slice();
                  campaigns[index] = { ...campaign, title: event.target.value };
                  setCopy({ ...copy, campaigns });
                }} /></label>
                <textarea className={area} value={campaign.body} onChange={(event) => {
                  const campaigns = copy.campaigns.slice();
                  campaigns[index] = { ...campaign, body: event.target.value };
                  setCopy({ ...copy, campaigns });
                }} />
              </div>
            ))}
          </section>

          <section className="grid gap-4 rounded-2xl border border-black/10 bg-white p-5">
            <h2 className="text-xl font-medium">About</h2>
            {([
              ["kicker", "Small label"],
              ["title", "Title"],
              ["body", "Paragraph"],
              ["formed", "Year"],
              ["formedNote", "Year note"],
              ["mark", "Side mark"],
              ["markNote", "Side note"],
            ] as const).map(([key, label]) => (
              <label key={key} className="grid gap-1 text-sm font-medium">
                {label}
                {key === "body" || key.endsWith("Note") ? (
                  <textarea className={area} value={copy.about[key]} onChange={(event) => setCopy({ ...copy, about: { ...copy.about, [key]: event.target.value } })} />
                ) : (
                  <input className={field} value={copy.about[key]} onChange={(event) => setCopy({ ...copy, about: { ...copy.about, [key]: event.target.value } })} />
                )}
              </label>
            ))}
          </section>

          <section className="grid gap-4 rounded-2xl border border-black/10 bg-white p-5">
            <h2 className="text-xl font-medium">FAQs</h2>
            {copy.faqs.map((item, index) => (
              <div key={index} className="grid gap-2">
                <label className="grid gap-1 text-sm font-medium">Question<input className={field} value={item.q} onChange={(event) => {
                  const faqs = copy.faqs.slice();
                  faqs[index] = { ...item, q: event.target.value };
                  setCopy({ ...copy, faqs });
                }} /></label>
                <textarea className={area} value={item.a} onChange={(event) => {
                  const faqs = copy.faqs.slice();
                  faqs[index] = { ...item, a: event.target.value };
                  setCopy({ ...copy, faqs });
                }} />
              </div>
            ))}
          </section>

          {error ? <p className="text-sm text-[#9d2c2c]">{error}</p> : null}
          {message ? <p className="text-sm">{message}</p> : null}
          <button type="button" onClick={save} disabled={pending} className="min-h-11 w-fit rounded-full bg-black px-5 text-sm font-semibold text-white">
            {pending ? "Saving…" : "Save website text"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
