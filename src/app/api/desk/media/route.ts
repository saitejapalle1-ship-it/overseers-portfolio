import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { isDeskAuthed } from "@/lib/desk-auth";
import { videoLimit } from "@/lib/portfolio-media";
import { saveLocalMedia } from "@/lib/portfolio-store";

export async function GET() {
  if (!(await isDeskAuthed())) return Response.json({ error: "Sign in to the desk." }, { status: 401 });
  return Response.json({ mode: process.env.BLOB_READ_WRITE_TOKEN ? "blob" : "local" });
}

export async function POST(request: Request) {
  if (!(await isDeskAuthed())) return Response.json({ error: "Sign in to the desk." }, { status: 401 });
  const type = request.headers.get("content-type") ?? "";
  if (type.includes("multipart/form-data")) {
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      return Response.json({ error: "Send this file through the desk uploader." }, { status: 400 });
    }
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return Response.json({ error: "Choose an image or a video." }, { status: 400 });
    try {
      return Response.json(await saveLocalMedia(file));
    } catch (error) {
      const message = error instanceof Error ? error.message : "The file could not be saved.";
      return Response.json({ error: message }, { status: 400 });
    }
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return Response.json({ error: "This desk saves files on the studio server." }, { status: 400 });
  }
  const body = (await request.json()) as HandleUploadBody;
  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!pathname.startsWith("portfolio/")) throw new Error("That file location is not allowed.");
        const extension = pathname.split(".").pop()?.toLowerCase() ?? "";
        const allowed = ["jpg", "jpeg", "png", "webp", "gif", "mp4", "webm", "mov"];
        if (!allowed.includes(extension)) throw new Error("Use a JPG, PNG, WebP, GIF, MP4, WebM, or MOV file.");
        return {
          allowedContentTypes: ["image/jpeg", "image/png", "image/webp", "image/gif", "video/mp4", "video/webm", "video/quicktime"],
          addRandomSuffix: true,
          maximumSizeInBytes: videoLimit,
        };
      },
    });
    return Response.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "The file could not be uploaded.";
    return Response.json({ error: message }, { status: 400 });
  }
}
