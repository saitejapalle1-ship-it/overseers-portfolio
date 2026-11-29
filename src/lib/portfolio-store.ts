import { del } from "@vercel/blob";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { showcase } from "@/lib/content";
import { readDesk, withDeskLock, writeDesk } from "@/lib/desk-store";
import { allowedMedia, mediaExtension, mediaKind, mediaTooLarge, type PortfolioKind, type PortfolioPiece } from "@/lib/portfolio-media";

export type { PortfolioKind, PortfolioPiece } from "@/lib/portfolio-media";

const pathname = "desk/portfolio.json";

function seed(): PortfolioPiece[] {
  return showcase.map((item, index) => ({
    id: slugify(item.name),
    name: item.name,
    client: item.handle.replace(/^@/, ""),
    note: "",
    media: item.image,
    kind: "image",
    createdAt: new Date(Date.UTC(2020, 0, showcase.length - index)).toISOString(),
  }));
}

function slugify(value: string) {
  const base = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  return base || "project";
}

function uniqueId(name: string, pieces: PortfolioPiece[]) {
  const base = slugify(name);
  if (!pieces.some((piece) => piece.id === base)) return base;
  let count = 2;
  while (pieces.some((piece) => piece.id === `${base}-${count}`)) count += 1;
  return `${base}-${count}`;
}

function clean(pieces: PortfolioPiece[]): PortfolioPiece[] {
  return pieces
    .filter((piece) => piece && typeof piece.id === "string" && typeof piece.name === "string" && typeof piece.media === "string")
    .map((piece): PortfolioPiece => ({
      id: piece.id,
      name: piece.name,
      client: typeof piece.client === "string" ? piece.client : "",
      note: typeof piece.note === "string" ? piece.note : "",
      media: piece.media,
      kind: piece.kind === "video" ? "video" : "image",
      createdAt: typeof piece.createdAt === "string" ? piece.createdAt : new Date(0).toISOString(),
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

async function load() {
  const stored = await readDesk<PortfolioPiece[]>(pathname);
  if (!stored) return seed();
  return clean(stored);
}

export async function listPortfolio() {
  return load();
}

export async function addPortfolio(input: { name: string; client: string; note: string; media: string; kind: PortfolioKind }) {
  return withDeskLock(pathname, async () => {
    const pieces = await load();
    const name = input.name.trim();
    if (name.length < 2 || name.length > 80) throw new Error("Give the project a name between 2 and 80 characters.");
    const client = input.client.trim().replace(/^@/, "");
    if (client.length > 60) throw new Error("The client name is too long.");
    const note = input.note.trim();
    if (note.length > 180) throw new Error("Keep the short line under 180 characters.");
    if (input.kind !== "image" && input.kind !== "video") throw new Error("Choose an image or a video.");
    if (!allowedMedia(input.media)) throw new Error("That file is not on the studio site.");
    const piece: PortfolioPiece = {
      id: uniqueId(name, pieces),
      name,
      client,
      note,
      media: input.media,
      kind: input.kind,
      createdAt: new Date().toISOString(),
    };
    const next = clean([piece, ...pieces]);
    await writeDesk(pathname, next);
    return piece;
  });
}

async function removeFile(media: string) {
  if (media.startsWith("/uploads/portfolio/")) {
    const file = path.join(process.cwd(), "public", media);
    const root = path.join(process.cwd(), "public", "uploads", "portfolio");
    if (file.startsWith(root)) await unlink(file).catch(() => undefined);
    return;
  }
  if (media.includes(".public.blob.vercel-storage.com") && process.env.BLOB_READ_WRITE_TOKEN) {
    await del(media).catch(() => undefined);
  }
}

export async function removePortfolio(id: string) {
  return withDeskLock(pathname, async () => {
    const pieces = await load();
    const piece = pieces.find((item) => item.id === id);
    if (!piece) throw new Error("That project is already gone.");
    const next = pieces.filter((item) => item.id !== id);
    await writeDesk(pathname, next);
    await removeFile(piece.media);
    return next;
  });
}

export async function saveLocalMedia(file: File) {
  const kind = mediaKind(file.type);
  const extension = mediaExtension(file.type);
  if (!kind || !extension) throw new Error("Use a JPG, PNG, WebP, GIF, MP4, WebM, or MOV file.");
  if (file.size < 1 || mediaTooLarge(kind, file.size)) {
    throw new Error(kind === "image" ? "Images can be up to 8 MB." : "Videos can be up to 40 MB.");
  }
  const name = `${crypto.randomUUID()}.${extension}`;
  const directory = path.join(process.cwd(), "public", "uploads", "portfolio");
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, name), Buffer.from(await file.arrayBuffer()));
  return { media: `/uploads/portfolio/${name}`, kind };
}
