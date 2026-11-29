import { addEnquiry, listEnquiries, markEnquiry } from "@/lib/enquiries";
import { isDeskAuthed } from "@/lib/desk-auth";

export async function GET() {
  if (!(await isDeskAuthed())) return Response.json({ error: "Sign in to the desk." }, { status: 401 });
  return Response.json({ enquiries: await listEnquiries() });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "The enquiry is incomplete." }, { status: 400 });
  try {
    const enquiry = await addEnquiry(body);
    return Response.json({ enquiry });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The enquiry could not be saved.";
    return Response.json({ error: message }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isDeskAuthed())) return Response.json({ error: "Sign in to the desk." }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body.id !== "string" || typeof body.read !== "boolean") {
    return Response.json({ error: "Choose an enquiry." }, { status: 400 });
  }
  return Response.json({ enquiries: await markEnquiry(body.id, body.read) });
}
