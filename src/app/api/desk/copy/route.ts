import { isDeskAuthed } from "@/lib/desk-auth";
import { getSiteCopy, saveSiteCopy, type SiteCopy } from "@/lib/site-copy";

export async function GET() {
  if (!(await isDeskAuthed())) return Response.json({ error: "Sign in to the desk." }, { status: 401 });
  return Response.json({ copy: await getSiteCopy() });
}

export async function PUT(request: Request) {
  if (!(await isDeskAuthed())) return Response.json({ error: "Sign in to the desk." }, { status: 401 });
  const body = await request.json().catch(() => null);
  const copy = body && typeof body === "object" && "copy" in body ? (body.copy as SiteCopy) : null;
  if (!copy) return Response.json({ error: "The text is incomplete." }, { status: 400 });
  try {
    return Response.json({ copy: await saveSiteCopy(copy) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The text could not be saved.";
    return Response.json({ error: message }, { status: 400 });
  }
}
