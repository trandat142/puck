import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import type { Data } from "@puckeditor/core";
import { requireEditor } from "../../../lib/editor-auth";
import { getPage, savePage } from "../../../lib/pages";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = requireEditor(request);
  if (denied) return denied;

  const pagePath = new URL(request.url).searchParams.get("path") || "/";
  const data = await getPage(pagePath);

  return NextResponse.json({ path: pagePath, data });
}

export async function PUT(request: Request) {
  const denied = requireEditor(request);
  if (denied) return denied;

  let payload: { path?: string; data?: Data };

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const pagePath = payload.path || "/";
  const data = payload.data;

  if (!data || typeof data !== "object" || !("content" in data)) {
    return NextResponse.json({ error: "Missing page data." }, { status: 400 });
  }

  await savePage(pagePath, data);

  // Public pages read the store on every request, but this also clears the
  // router cache so the next navigation shows the published version.
  revalidatePath(pagePath);

  return NextResponse.json({ status: "ok", path: pagePath });
}
