import fs from "node:fs/promises";
import path from "node:path";
import type { Data } from "@puckeditor/core";

/**
 * Tiny JSON-file store for page data.
 *
 * `.data/` lives outside `public/` so it is never served as static assets.
 * Swap the three functions below for a real database when you deploy
 * somewhere with an ephemeral filesystem (Vercel, containers without a volume).
 */
export const dataDir = process.env.PUCK_DATA_DIR
  ? path.resolve(process.env.PUCK_DATA_DIR)
  : path.join(process.cwd(), ".data");

const pagesFile = path.join(dataDir, "pages.json");

export type PageStore = Record<string, Data>;

const isStore = (value: unknown): value is PageStore =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export async function readStore(): Promise<PageStore> {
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

  await fs.mkdir(dataDir, { recursive: true });

  // Write then rename so a crash can never leave a half-written store.
  const tmp = `${pagesFile}.${process.pid}.tmp`;
  await fs.writeFile(tmp, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  await fs.rename(tmp, pagesFile);
}

export const uploadsDir = path.join(dataDir, "uploads");

export const leadsFile = path.join(dataDir, "leads.jsonl");
