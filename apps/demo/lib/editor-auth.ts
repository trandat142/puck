import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

/**
 * Shared guard for write endpoints (page data, uploads).
 *
 * Mirrors `proxy.ts`: when PUCK_EDITOR_PASSWORD is set, the request must carry
 * matching HTTP Basic credentials. In production an unset password fails
 * closed, so a public deployment can never be an open write endpoint.
 */
const USERNAME = process.env.PUCK_EDITOR_USERNAME ?? "editor";
const PASSWORD = process.env.PUCK_EDITOR_PASSWORD;

const safeEqual = (a: string, b: string) => {
  const encoder = new TextEncoder();
  const bytesA = encoder.encode(a);
  const bytesB = encoder.encode(b);

  if (bytesA.length !== bytesB.length) return false;

  return timingSafeEqual(bytesA, bytesB);
};

export const requireEditor = (request: Request): NextResponse | null => {
  if (!PASSWORD) {
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        { error: "Editor is disabled: set PUCK_EDITOR_PASSWORD." },
        { status: 503 }
      );
    }

    return null;
  }

  const header = request.headers.get("authorization");

  if (header?.startsWith("Basic ")) {
    const decoded = Buffer.from(
      header.slice("Basic ".length),
      "base64"
    ).toString("utf8");
    const separator = decoded.indexOf(":");

    if (separator !== -1) {
      const user = decoded.slice(0, separator);
      const password = decoded.slice(separator + 1);

      if (safeEqual(user, USERNAME) && safeEqual(password, PASSWORD)) {
        return null;
      }
    }
  }

  return NextResponse.json(
    { error: "Authentication required." },
    {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Puck editor", charset="UTF-8"',
      },
    }
  );
};
