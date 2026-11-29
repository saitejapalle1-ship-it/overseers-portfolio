"use client";

import { FormEvent, ReactNode, createContext, useContext, useEffect, useState } from "react";
import { services } from "@/lib/content";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const openEnquiryContext = createContext<() => void>(() => {});

const serviceChoices = [...services.map((service) => service.title), "A full campaign", "Not sure yet"];

const budgetChoices = [
  "Under ₹1 lakh",
  "₹1 lakh to ₹5 lakh",
  "₹5 lakh to ₹15 lakh",
  "Above ₹15 lakh",
  "Not decided",
];

const timingChoices = ["This month", "Next month", "This quarter", "Just exploring"];

type Enquiry = {
  name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  service: string;
  budget: string;
  timing: string;
  brief: string;
};

const emptyEnquiry: Enquiry = {
  name: "",
  company: "",
  email: "",
  phone: "",
  city: "",
  service: "",
  budget: "",
  timing: "",
  brief: "",
};

const inputClass =
  "min-h-11 w-full rounded-lg border border-black/20 bg-white px-3 text-sm text-black outline-none placeholder:text-neutral-400 focus:border-black";

function digits(value: string) {
  return value.replace(/\D/g, "");
}

function validate(enquiry: Enquiry, choices: string[]) {
  const errors: Partial<Record<keyof Enquiry, string>> = {};
  if (enquiry.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email.trim())) errors.email = "Enter a full email address.";
  const phone = digits(enquiry.phone);
  if (phone.length < 10 || phone.length > 15) errors.phone = "Enter a phone number with the country code.";
  if (!choices.includes(enquiry.service)) errors.service = "Choose the service you want.";
  if (enquiry.brief.trim().length < 20) errors.brief = "Write at least a sentence about the work.";
  return errors;
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-[13px] font-medium text-black">
        {label}
        {required ? <span className="text-[#9d2c2c]"> *</span> : <span className="font-normal text-neutral-500"> (optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-[#9d2c2c]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function EnquiryForm({ idPrefix }: { idPrefix: string }) {
  const [enquiry, setEnquiry] = useState<Enquiry>(emptyEnquiry);
  const [errors, setErrors] = useState<Partial<Record<keyof Enquiry, string>>>({});
  const [sent, setSent] = useState<Enquiry | null>(null);
  const [choices, setChoices] = useState(serviceChoices);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/site-services")
      .then((response) => response.json())
      .then((payload: { services?: string[] }) => {
        if (active && Array.isArray(payload.services) && payload.services.length) setChoices(payload.services);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  function set<K extends keyof Enquiry>(key: K, value: Enquiry[K]) {
    setEnquiry((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next = validate(enquiry, choices);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSending(true);
    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(enquiry),
    });
    const payload = await response.json().catch(() => ({}));
    setSending(false);
    if (!response.ok) {
      setErrors({ brief: payload.error || "The enquiry could not be saved." });
      return;
    }
    setSent({
      ...enquiry,
      name: enquiry.name.trim(),
      company: enquiry.company.trim(),
      email: enquiry.email.trim(),
      phone: enquiry.phone.trim(),
      city: enquiry.city.trim(),
      brief: enquiry.brief.trim(),
    });
  }

  if (sent) {
    const rows = [
      ["Name", sent.name],
      ["Company", sent.company || "Not given"],
      ["Email", sent.email],
      ["Phone", sent.phone],
      ["City", sent.city || "Not given"],
      ["Service", sent.service],
      ["Budget", sent.budget || "Not given"],
      ["Timing", sent.timing || "Not given"],
    ];
    return (
      <div role="status" className="grid gap-4">
        <p className="text-lg font-medium tracking-tight text-black">Enquiry received, {sent.name}.</p>
        <p className="text-sm leading-relaxed text-neutral-600">
          These are the details the studio will use. A partner replies to {sent.email} and {sent.phone}.
        </p>
        <dl className="grid gap-3 rounded-xl border border-black/10 bg-[#f7f7f7] p-4 text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="grid gap-0.5 sm:grid-cols-[8rem_1fr]">
              <dt className="font-medium text-neutral-500">{label}</dt>
              <dd className="text-black">{value}</dd>
            </div>
          ))}
          <div className="grid gap-0.5 sm:grid-cols-[8rem_1fr]">
            <dt className="font-medium text-neutral-500">Brief</dt>
            <dd className="whitespace-pre-wrap text-black">{sent.brief}</dd>
          </div>
        </dl>
      </div>
    );
  }

  const missing = Object.values(errors);
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      <p className="text-sm text-neutral-600">Fields marked * are required.</p>
      {missing.length > 0 ? (
        <div role="alert" className="rounded-lg border border-[#9d2c2c]/30 bg-[#fff4f4] px-3 py-2 text-sm text-[#9d2c2c]">
          {missing[0]}
        </div>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${idPrefix}-name`} label="Full name" required error={errors.name}>
          <input
            id={`${idPrefix}-name`}
            name="name"
            autoComplete="name"
            value={enquiry.name}
            onChange={(event) => set("name", event.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
          />
        </Field>
        <Field id={`${idPrefix}-company`} label="Company" error={errors.company}>
          <input
            id={`${idPrefix}-company`}
            name="organization"
            autoComplete="organization"
            value={enquiry.company}
            onChange={(event) => set("company", event.target.value)}
            className={inputClass}
          />
        </Field>
        <Field id={`${idPrefix}-email`} label="Email" required error={errors.email}>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={enquiry.email}
            onChange={(event) => set("email", event.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
          />
        </Field>
        <Field id={`${idPrefix}-phone`} label="Phone" required error={errors.phone}>
          <input
            id={`${idPrefix}-phone`}
            name="tel"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 98765 43210"
            value={enquiry.phone}
            onChange={(event) => set("phone", event.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${idPrefix}-phone-error` : undefined}
          />
        </Field>
        <Field id={`${idPrefix}-city`} label="City" error={errors.city}>
          <input
            id={`${idPrefix}-city`}
            name="city"
            autoComplete="address-level2"
            value={enquiry.city}
            onChange={(event) => set("city", event.target.value)}
            className={inputClass}
          />
        </Field>
        <Field id={`${idPrefix}-service`} label="Service" required error={errors.service}>
          <select
            id={`${idPrefix}-service`}
            name="service"
            value={enquiry.service}
            onChange={(event) => set("service", event.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? `${idPrefix}-service-error` : undefined}
          >
            <option value="">Choose a service</option>
            {choices.map((choice) => (
              <option key={choice} value={choice}>
                {choice}
              </option>
            ))}
          </select>
        </Field>
        <Field id={`${idPrefix}-budget`} label="Budget" error={errors.budget}>
          <select
            id={`${idPrefix}-budget`}
            name="budget"
            value={enquiry.budget}
            onChange={(event) => set("budget", event.target.value)}
            className={inputClass}
          >
            <option value="">Choose a range</option>
            {budgetChoices.map((choice) => (
              <option key={choice} value={choice}>
                {choice}
              </option>
            ))}
          </select>
        </Field>
        <Field id={`${idPrefix}-timing`} label="When should the work start" error={errors.timing}>
          <select
            id={`${idPrefix}-timing`}
            name="timing"
            value={enquiry.timing}
            onChange={(event) => set("timing", event.target.value)}
            className={inputClass}
          >
            <option value="">Choose a time</option>
            {timingChoices.map((choice) => (
              <option key={choice} value={choice}>
                {choice}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field id={`${idPrefix}-brief`} label="What should the studio do" required error={errors.brief}>
        <textarea
          id={`${idPrefix}-brief`}
          name="brief"
          rows={5}
          value={enquiry.brief}
          onChange={(event) => set("brief", event.target.value)}
          placeholder="The company, the offer, and what a finished campaign needs to do."
          className={`${inputClass} min-h-32 py-2`}
          aria-invalid={Boolean(errors.brief)}
          aria-describedby={errors.brief ? `${idPrefix}-brief-error` : undefined}
        />
      </Field>
      <button type="submit" disabled={sending} className="min-h-11 w-full rounded-full bg-black px-5 text-sm font-semibold text-white sm:w-fit">
        {sending ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <openEnquiryContext.Provider value={() => setOpen(true)}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          overlayClassName="z-[90] bg-black/55"
          className="z-[90] max-h-[min(92vh,880px)] overflow-y-auto bg-white p-0 text-black sm:max-w-2xl"
        >
          <div className="border-b border-black/10 px-5 pt-6 pb-4 sm:px-6">
            <DialogHeader>
              <p className="text-[12px] font-medium tracking-[0.16em] text-[#8a7040] uppercase">Overseers</p>
              <DialogTitle className="text-3xl font-medium tracking-tight text-black">Get in touch</DialogTitle>
              <DialogDescription className="text-sm leading-relaxed text-neutral-600">
                Send a clear brief to the Bengaluru studio. A partner replies to the email and phone you enter.
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="px-5 pt-4 pb-6 sm:px-6">
            {open ? <EnquiryForm idPrefix="dialog" /> : null}
            <p className="mt-5 text-xs leading-relaxed text-neutral-500">
              Overseers, No. 37, 10th Main, Ideal Homes, Rajarajeshwari Nagar, Bengaluru 560098.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </openEnquiryContext.Provider>
  );
}

export function EnquiryButton({ className, children, onOpen }: { className?: string; children: ReactNode; onOpen?: () => void }) {
  const openEnquiry = useContext(openEnquiryContext);
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onOpen?.();
        openEnquiry();
      }}
    >
      {children}
    </button>
  );
}
