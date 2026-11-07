import fs from "node:fs/promises";
import path from "node:path";
import type { Data } from "@puckeditor/core";
import { BlobNotFoundError, head, put } from "@vercel/blob";
import seedPages from "../.data/pages.json";

/**
 * Page store.
 *
 * Locally it is a tiny JSON file in `.data/`, which lives outside `public/` so
 * it is never served as static assets. When `BLOB_READ_WRITE_TOKEN` is set
 * (Vercel Blob), the same JSON is kept in a blob instead, because Vercel's
 * filesystem is read-only. Until the first publish the committed
 * `.data/pages.json` is served as the seed.
 */
export const useBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

const BLOB_PAGES_PATH = "pages.json";

export const dataDir = process.env.PUCK_DATA_DIR
  ? path.resolve(process.env.PUCK_DATA_DIR)
  : path.join(process.cwd(), ".data");

const pagesFile = path.join(dataDir, "pages.json");

export type PageStore = Record<string, Data>;

const isStore = (value: unknown): value is PageStore =>
  typeof value === "object" && value !== null && !Array.isArray(value);

async function readBlobStore(): Promise<PageStore> {
  try {
    const meta = await head(BLOB_PAGES_PATH);
    // `uploadedAt` busts the CDN cache so a fresh publish is visible at once.
    const res = await fetch(`${meta.url}?v=${meta.uploadedAt.getTime()}`, {
      cache: "no-store",
    });

    if (!res.ok) throw new Error(`Could not read pages (${res.status}).`);

    const parsed = await res.json();

    return isStore(parsed) ? parsed : {};
  } catch (error) {
    if (error instanceof BlobNotFoundError) {
      return isStore(seedPages) ? (seedPages as unknown as PageStore) : {};
    }
    throw error;
  }
}

export async function readStore(): Promise<PageStore> {
  if (useBlob) return readBlobStore();

  try {
    const raw = await fs.readFile(pagesFile, "utf8");
    const parsed = JSON.parse(raw);

    return isStore(parsed) ? parsed : {};
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw error;
  }
}

export async function getPage(pagePath: string): Promise<Data | null> {
  const store = await readStore();

  return store[pagePath] ?? null;
}

export async function savePage(pagePath: string, data: Data): Promise<void> {
  const store = await readStore();

  const next: PageStore = { ...store, [pagePath]: data };

  if (useBlob) {
    await put(BLOB_PAGES_PATH, `${JSON.stringify(next, null, 2)}\n`, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 60,
    });

    return;
  }

  await fs.mkdir(dataDir, { recursive: true });

  // Write then rename so a crash can never leave a half-written store.
  const tmp = `${pagesFile}.${process.pid}.tmp`;
  await fs.writeFile(tmp, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  await fs.rename(tmp, pagesFile);
}

export const uploadsDir = path.join(dataDir, "uploads");

export const leadsFile = path.join(dataDir, "leads.jsonl");
