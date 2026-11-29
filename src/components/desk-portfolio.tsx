"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { upload } from "@vercel/blob/client";
import { PortfolioMedia } from "@/components/portfolio-media";
import { imageLimit, mediaKind, videoLimit, type PortfolioPiece } from "@/lib/portfolio-media";

const field = "min-h-11 w-full rounded-lg border border-black/20 bg-white px-3 text-sm outline-none focus:border-black";

export function DeskPortfolio({ initialPieces }: { initialPieces: PortfolioPiece[] }) {
  const router = useRouter();
  const [pieces, setPieces] = useState(initialPieces);
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [note, setNote] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [fileKey, setFileKey] = useState(0);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!file) {
      setError("Choose an image or a video.");
      return;
    }
    const kind = mediaKind(file.type);
    if (!kind) {
      setError("Use a JPG, PNG, WebP, GIF, MP4, WebM, or MOV file.");
      return;
    }
    if (file.size > (kind === "image" ? imageLimit : videoLimit)) {
      setError(kind === "image" ? "Images can be up to 8 MB." : "Videos can be up to 40 MB.");
      return;
    }
    setPending(true);
    const modeResponse = await fetch("/api/desk/media");
    const modePayload = await modeResponse.json().catch(() => ({}));
    if (!modeResponse.ok) {
      setPending(false);
      setError(modePayload.error || "Sign in again before uploading.");
      return;
    }
    let media = "";
    let savedKind = kind;
    if (modePayload.mode === "blob") {
      const extension = file.name.includes(".") ? file.name.slice(file.name.lastIndexOf(".")) : "";
      const blob = await upload(`portfolio/${crypto.randomUUID()}${extension.toLowerCase()}`, file, {
        access: "public",
        handleUploadUrl: "/api/desk/media",
        contentType: file.type,
        multipart: file.size > 4 * 1024 * 1024,
      }).catch((uploadError: unknown) => {
        setError(uploadError instanceof Error ? uploadError.message : "The file could not be uploaded.");
        return null;
      });
      if (!blob) {
        setPending(false);
        return;
      }
      media = blob.url;
    } else {
      const body = new FormData();
      body.set("file", file);
      const uploaded = await fetch("/api/desk/media", { method: "POST", body });
      const uploadedPayload = await uploaded.json().catch(() => ({}));
      if (!uploaded.ok) {
        setPending(false);
        setError(uploadedPayload.error || "The file could not be saved.");
        return;
      }
      media = uploadedPayload.media;
      savedKind = uploadedPayload.kind;
    }
    const response = await fetch("/api/desk/portfolio", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, client, note, media, kind: savedKind }),
    });
    const payload = await response.json().catch(() => ({}));
    setPending(false);
    if (!response.ok) {
      setError(payload.error || "The project could not be added.");
      return;
    }
    setPieces(payload.pieces);
    setName("");
    setClient("");
    setNote("");
    setFile(null);
    setFileKey((current) => current + 1);
    setMessage("Added. It is on the homepage and the showcase.");
    router.refresh();
  }

  async function remove(id: string) {
    setError("");
    setMessage("");
    const response = await fetch("/api/desk/portfolio", {
      method: "DELETE",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      setError(payload.error || "The project could not be removed.");
      return;
    }
    setPieces(payload.pieces);
    setMessage("Removed from the website.");
    router.refresh();
  }

  return (
    <div className="mt-6 grid gap-6">
      <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-black/10 bg-white p-5">
        <div>
          <h2 className="text-xl font-medium">Add a portfolio piece</h2>
          <p className="mt-1 text-sm text-neutral-600">Images up to 8 MB. Videos up to 40 MB. JPG, PNG, WebP, GIF, MP4, WebM, or MOV.</p>
        </div>
        <label className="grid gap-1 text-sm font-medium">
          Project name
          <input className={field} value={name} onChange={(event) => setName(event.target.value)} required minLength={2} maxLength={80} />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Client
          <input className={field} value={client} onChange={(event) => setClient(event.target.value)} maxLength={60} placeholder="Optional" />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Short line
          <input className={field} value={note} onChange={(event) => setNote(event.target.value)} maxLength={180} placeholder="Optional" />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Image or video
          <input
            className={field}
            key={fileKey}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          />
        </label>
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        {message ? <p className="text-sm text-neutral-700">{message}</p> : null}
        <button type="submit" disabled={pending} className="min-h-11 w-fit rounded-full bg-black px-5 text-sm font-semibold text-white">
          {pending ? "Uploading…" : "Add to the website"}
        </button>
      </form>
      <div className="grid gap-4">
        {pieces.length === 0 ? <p className="rounded-2xl border border-black/10 bg-white p-6 text-sm text-neutral-600">Nothing is on the portfolio yet.</p> : null}
        {pieces.map((piece) => (
          <article key={piece.id} className="grid gap-4 rounded-2xl border border-black/10 bg-white p-4 sm:grid-cols-[180px_1fr]">
            <PortfolioMedia piece={piece} controls className="aspect-[16/10] w-full rounded-xl object-cover" />
            <div className="flex flex-col justify-between gap-3">
              <div>
                <h3 className="text-lg font-medium">{piece.name}</h3>
                {piece.client ? <p className="text-sm text-neutral-600">{piece.client}</p> : null}
                {piece.note ? <p className="mt-1 text-sm">{piece.note}</p> : null}
                <p className="mt-2 text-xs tracking-[0.12em] text-neutral-500 uppercase">{piece.kind}</p>
              </div>
              <button type="button" onClick={() => remove(piece.id)} className="min-h-9 w-fit rounded-full border border-black/15 px-3 text-xs font-medium uppercase tracking-[0.12em]">
                Remove from the website
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
