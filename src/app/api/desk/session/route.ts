import { clearDeskCookie, passwordMatches, setDeskCookie } from "@/lib/desk-auth";

export async function POST(request: Request) {
  if (!process.env.ADMIN_PASSWORD) return Response.json({ error: "The desk password is not set." }, { status: 500 });
  const body = await request.json().catch(() => null);
  const password = body && typeof body.password === "string" ? body.password : "";
  if (!passwordMatches(password)) return Response.json({ error: "That password is wrong." }, { status: 401 });
  await setDeskCookie();
  return Response.json({ ok: true });
}

export async function DELETE() {
  await clearDeskCookie();
  return Response.json({ ok: true });
}
