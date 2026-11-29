export type PortfolioKind = "image" | "video";

export type PortfolioPiece = {
  id: string;
  name: string;
  client: string;
  note: string;
  media: string;
  kind: PortfolioKind;
  createdAt: string;
};

const imageTypes = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
]);

const videoTypes = new Map([
  ["video/mp4", "mp4"],
  ["video/webm", "webm"],
  ["video/quicktime", "mov"],
]);

export const imageLimit = 8 * 1024 * 1024;
export const videoLimit = 40 * 1024 * 1024;

export function mediaKind(type: string): PortfolioKind | null {
  if (imageTypes.has(type)) return "image";
  if (videoTypes.has(type)) return "video";
  return null;
}

export function mediaExtension(type: string) {
  return imageTypes.get(type) ?? videoTypes.get(type) ?? null;
}

export function mediaTooLarge(kind: PortfolioKind, size: number) {
  return kind === "image" ? size > imageLimit : size > videoLimit;
}

export function allowedMedia(url: string) {
  if (url.startsWith("/uploads/portfolio/") && !url.includes("..") && !url.includes("\\")) return true;
  if (url.startsWith("/media/") && !url.includes("..") && !url.includes("\\")) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname.endsWith(".public.blob.vercel-storage.com");
  } catch {
    return false;
  }
}
