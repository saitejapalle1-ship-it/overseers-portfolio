import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry";

export const metadata: Metadata = { title: "Get in touch" };

export default function SupportPage() {
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-5 pt-36 pb-20 md:grid-cols-[minmax(0,1fr)_16rem] md:px-8">
      <div>
        <p className="text-[12px] font-medium tracking-[0.16em] text-[#8a7040] uppercase">Overseers</p>
        <h1 className="mt-2 text-5xl font-medium tracking-tight">Get in touch</h1>
        <p className="mt-4 max-w-xl leading-relaxed text-neutral-700">
          Send a clear brief. The form asks for the name, company, email, phone, city, service, budget, timing, and the work itself.
        </p>
        <div className="mt-8">
          <EnquiryForm idPrefix="page" />
        </div>
      </div>
      <aside className="h-fit rounded-2xl border border-black/10 bg-white p-5 text-sm leading-relaxed">
        <p className="text-[12px] font-medium tracking-[0.16em] text-neutral-500 uppercase">Studio</p>
        <p className="mt-3 font-medium text-black">Overseers</p>
        <p className="mt-1 text-neutral-700">No. 37, 10th Main, Ideal Homes, Rajarajeshwari Nagar, Bengaluru 560098.</p>
        <p className="mt-4 text-neutral-700">Partnership formed in 2017. A partner replies to the email and phone on the form.</p>
      </aside>
    </div>
  );
}
