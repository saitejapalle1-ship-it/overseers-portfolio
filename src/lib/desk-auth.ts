import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const cookieName = "overseers_desk";
const maxAge = 60 * 60 * 24 * 14;

function password() {
  return process.env.ADMIN_PASSWORD ?? "";
}

function sign(exp: string) {
  return createHmac("sha256", password()).update(`desk:${exp}`).digest("base64url");
}

export function passwordMatches(input: string) {
  const expected = password();
  const left = Buffer.from(input);
  const right = Buffer.from(expected);
  if (!expected || left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function isDeskAuthed() {
  if (!password()) return false;
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = sign(exp);
  const left = Buffer.from(sig);
  const right = Buffer.from(good);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function setDeskCookie() {
  const exp = String(Date.now() + maxAge * 1000);
  (await cookies()).set(cookieName, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  });
}

export async function clearDeskCookie() {
  (await cookies()).delete(cookieName);
}
