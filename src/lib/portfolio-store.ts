import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { showcase } from "@/lib/content";

export type PortfolioPiece = {
  id: string;
  name: string;
  handle: string;
  used: number;
  image: string;
};

export const portfolioImages = [
  { src: "/media/tower.jpg", label: "Tower" },
  { src: "/media/site.jpg", label: "Site" },
  { src: "/media/office.jpg", label: "Office" },
  { src: "/media/facade.jpg", label: "Facade" },
  { src: "/media/crane.jpg", label: "Crane" },
  { src: "/media/block.jpg", label: "Block" },
  { src: "/media/plans.jpg", label: "Plans" },
  { src: "/media/plant.jpg", label: "Plant" },
  { src: "/media/crew.jpg", label: "Crew" },
] as const;

const storePaths = [
  path.join(process.cwd(), ".data", "portfolio.json"),
  path.join("/tmp", "overseers-portfolio.json"),
];

let queue: Promise<unknown> = Promise.resolve();

function seed(): PortfolioPiece[] {
  return showcase.map((item) => ({
    id: slugify(item.name),
    name: item.name,
    handle: item.handle,
    used: item.used,
    image: item.image,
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

function clone(pieces: PortfolioPiece[]) {
  return pieces.map((piece) => ({ ...piece }));
}

async function readDisk() {
  for (const file of storePaths) {
    try {
      const raw = await readFile(file, "utf8");
      const parsed = JSON.parse(raw) as PortfolioPiece[];
      if (!Array.isArray(parsed)) continue;
      return parsed.filter((piece) => piece && typeof piece.id === "string" && typeof piece.name === "string");
    } catch {
      continue;
    }
  }
  return null;
}

async function writeDisk(pieces: PortfolioPiece[]) {
  let last: unknown = null;
  const body = JSON.stringify(pieces, null, 2);
  for (const file of storePaths) {
    try {
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, body);
      return;
    } catch (error) {
      last = error;
    }
  }
  throw last instanceof Error ? last : new Error("Could not save the portfolio.");
}

function locked<T>(task: () => Promise<T>) {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function load() {
  return (await readDisk()) ?? seed();
}

export async function listPortfolio() {
  return clone(await load());
}

export async function addPortfolio(input: { name: string; handle: string; used: number; image: string }) {
  return locked(async () => {
    const pieces = await load();
    const name = input.name.trim();
    if (name.length < 2 || name.length > 80) {
      throw new Error("Name needs between 2 and 80 characters.");
    }
    if (!portfolioImages.some((image) => image.src === input.image)) {
      throw new Error("Choose one of the studio photos.");
    }
    const handle = input.handle.trim().replace(/^@/, "");
    if (handle.length > 40 || (handle && !/^[a-z0-9._-]+$/i.test(handle))) {
      throw new Error("Handle can use letters, numbers, dots, and dashes.");
    }
    if (!Number.isInteger(input.used) || input.used < 0 || input.used > 999) {
      throw new Error("Resource count has to be a whole number from 0 to 999.");
    }
    const piece: PortfolioPiece = {
      id: uniqueId(name, pieces),
      name,
      handle: `@${handle || slugify(name).replace(/-/g, "")}`,
      used: input.used,
      image: input.image,
    };
    pieces.push(piece);
    await writeDisk(pieces);
    return piece;
  });
}

export async function removePortfolio(id: string) {
  return locked(async () => {
    const pieces = await load();
    const next = pieces.filter((piece) => piece.id !== id);
    if (next.length === pieces.length) throw new Error("That project is already gone.");
    await writeDisk(next);
    return clone(next);
  });
}

export async function clearPortfolio() {
  return locked(async () => {
    await writeDisk([]);
    return [];
  });
}
