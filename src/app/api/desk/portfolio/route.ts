import { isDeskAuthed } from "@/lib/desk-auth";
import { addPortfolio, listPortfolio, removePortfolio, type PortfolioKind } from "@/lib/portfolio-store";

export async function GET() {
  if (!(await isDeskAuthed())) return Response.json({ error: "Sign in to the desk." }, { status: 401 });
  return Response.json({ pieces: await listPortfolio() });
}

export async function POST(request: Request) {
  if (!(await isDeskAuthed())) return Response.json({ error: "Sign in to the desk." }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "The project is incomplete." }, { status: 400 });
  const record = body as { name?: unknown; client?: unknown; note?: unknown; media?: unknown; kind?: unknown };
  try {
    const piece = await addPortfolio({
      name: String(record.name ?? ""),
      client: String(record.client ?? ""),
      note: String(record.note ?? ""),
      media: String(record.media ?? ""),
      kind: record.kind === "video" ? "video" : ("image" as PortfolioKind),
    });
    return Response.json({ piece, pieces: await listPortfolio() });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The project could not be saved.";
    return Response.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isDeskAuthed())) return Response.json({ error: "Sign in to the desk." }, { status: 401 });
  const body = await request.json().catch(() => null);
  const id = body && typeof body === "object" && "id" in body ? String(body.id) : "";
  try {
    return Response.json({ pieces: await removePortfolio(id) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The project could not be removed.";
    return Response.json({ error: message }, { status: 400 });
  }
}
