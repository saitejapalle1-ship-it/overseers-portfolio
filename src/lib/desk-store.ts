import { get, put } from "@vercel/blob";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const queue = new Map<string, Promise<unknown>>();

function diskFile(pathname: string) {
  return path.join(process.cwd(), ".data", pathname.replaceAll("/", "-"));
}

async function readDisk<T>(pathname: string): Promise<T | null> {
  try {
    return JSON.parse(await readFile(diskFile(pathname), "utf8")) as T;
  } catch {
    return null;
  }
}

async function writeDisk(pathname: string, body: string) {
  const file = diskFile(pathname);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, body);
}

export async function readDesk<T>(pathname: string): Promise<T | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return readDisk<T>(pathname);
  const result = await get(pathname, { access: "private", useCache: false });
  if (!result) return null;
  const text = await new Response(result.stream).text();
  return text ? (JSON.parse(text) as T) : null;
}

export async function writeDesk(pathname: string, value: unknown) {
  const body = JSON.stringify(value);
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    await writeDisk(pathname, body);
    return;
  }
  await put(pathname, body, {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}

export function withDeskLock<T>(pathname: string, task: () => Promise<T>) {
  const previous = queue.get(pathname) ?? Promise.resolve();
  const run = previous.then(task, task);
  queue.set(
    pathname,
    run.then(
      () => undefined,
      () => undefined,
    ),
  );
  return run;
}
