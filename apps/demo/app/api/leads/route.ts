import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { dataDir, leadsFile } from "../../../lib/pages";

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

  try {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.appendFile(
      leadsFile,
      `${JSON.stringify({
        at: new Date().toISOString(),
        path: typeof payload.path === "string" ? payload.path : "/",
        values: clean,
      })}\n`,
      "utf8"
    );
  } catch {
    // Read-only filesystem (e.g. Vercel): no lead store is configured there.
    return NextResponse.json(
      { error: "Lead capture is not configured on this deployment." },
      { status: 503 }
    );
  }

  return NextResponse.json({ status: "ok" });
}
