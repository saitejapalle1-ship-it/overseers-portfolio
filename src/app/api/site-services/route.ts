import { getSiteCopy } from "@/lib/site-copy";

export async function GET() {
  const copy = await getSiteCopy();
  return Response.json({
    services: [...copy.services.map((service) => service.title), "A full campaign", "Not sure yet"],
  });
}
