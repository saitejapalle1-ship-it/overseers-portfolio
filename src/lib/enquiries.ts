import { randomUUID } from "node:crypto";
import { readDesk, withDeskLock, writeDesk } from "@/lib/desk-store";

const pathname = "desk/enquiries.json";

export type Enquiry = {
  id: string;
  createdAt: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  service: string;
  budget: string;
  timing: string;
  brief: string;
  read: boolean;
};

function digits(value: string) {
  return value.replace(/\D/g, "");
}

export function parseEnquiry(input: Partial<Enquiry>) {
  const enquiry: Enquiry = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    name: String(input.name ?? "").trim(),
    company: String(input.company ?? "").trim(),
    email: String(input.email ?? "").trim(),
    phone: String(input.phone ?? "").trim(),
    city: String(input.city ?? "").trim(),
    service: String(input.service ?? "").trim(),
    budget: String(input.budget ?? "").trim(),
    timing: String(input.timing ?? "").trim(),
    brief: String(input.brief ?? "").trim(),
    read: false,
  };
  if (enquiry.name.length < 2) return { error: "Enter your full name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) return { error: "Enter a full email address." };
  const phone = digits(enquiry.phone);
  if (phone.length < 10 || phone.length > 15) return { error: "Enter a phone number with the country code." };
  if (!enquiry.service) return { error: "Choose the service you want." };
  if (enquiry.brief.length < 20) return { error: "Write at least a sentence about the work." };
  return { enquiry };
}

export async function listEnquiries() {
  const stored = await readDesk<Enquiry[]>(pathname);
  return Array.isArray(stored) ? stored : [];
}

export async function addEnquiry(input: Partial<Enquiry>) {
  const parsed = parseEnquiry(input);
  if ("error" in parsed) throw new Error(parsed.error);
  return withDeskLock(pathname, async () => {
    const current = await listEnquiries();
    const next = [parsed.enquiry, ...current].slice(0, 500);
    await writeDesk(pathname, next);
    return parsed.enquiry;
  });
}

export async function markEnquiry(id: string, read: boolean) {
  return withDeskLock(pathname, async () => {
    const current = await listEnquiries();
    const next = current.map((item) => (item.id === id ? { ...item, read } : item));
    await writeDesk(pathname, next);
    return next;
  });
}
