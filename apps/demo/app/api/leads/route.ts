import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { list, put } from "@vercel/blob";
import { requireEditor } from "../../../lib/editor-auth";
import { dataDir, leadsFile, useBlob } from "../../../lib/pages";

export const runtime = "nodejs";

const MAX_FIELD_LENGTH = 2000;

export async function POST(request: Request) {
  let payload: { path?: string; values?: Record<string, unknown> };

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const values = payload.values;

  if (!values || typeof values !== "object" || Array.isArray(values)) {
    return NextResponse.json(
      { error: "Missing form values." },
      { status: 400 }
    );
  }

  const clean: Record<string, string> = {};

  for (const [key, value] of Object.entries(values)) {
    if (typeof value !== "string") continue;
    clean[key.slice(0, 40)] = value.slice(0, MAX_FIELD_LENGTH);
  }

  if (!Object.values(clean).some((value) => value.trim())) {
    return NextResponse.json({ error: "Form is empty." }, { status: 400 });
  }

  const record = {
    at: new Date().toISOString(),
    path: typeof payload.path === "string" ? payload.path : "/",
    values: clean,
  };

  try {
    if (useBlob) {
      // The random suffix makes the URL unguessable; read leads through GET.
      await put(`leads/${Date.now()}.json`, JSON.stringify(record), {
        access: "public",
        addRandomSuffix: true,
        contentType: "application/json",
      });
    } else {
      await fs.mkdir(dataDir, { recursive: true });
      await fs.appendFile(leadsFile, `${JSON.stringify(record)}\n`, "utf8");
    }
  } catch {
    return NextResponse.json(
      { error: "Không lưu được đăng ký. Vui lòng thử lại." },
      { status: 503 }
    );
  }

  return NextResponse.json({ status: "ok" });
}

/** Lists captured leads, newest first. Editor credentials required. */
export async function GET(request: Request) {
  const denied = requireEditor(request);
  if (denied) return denied;

  type Lead = { at: string; path: string; values: Record<string, string> };
  let leads: Lead[] = [];

  if (useBlob) {
    const { blobs } = await list({ prefix: "leads/" });
    leads = await Promise.all(
      blobs.map(async (blob) => (await fetch(blob.url)).json() as Promise<Lead>)
    );
  } else {
    try {
      const raw = await fs.readFile(leadsFile, "utf8");
      leads = raw
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line) as Lead);
    } catch {
      leads = [];
    }
  }

  leads.sort((a, b) => b.at.localeCompare(a.at));

  return NextResponse.json({ leads });
}
