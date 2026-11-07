import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Protects the Puck editor routes (any path ending in "/edit").
 *
 * The demo stores published pages in localStorage, so there is no shared
 * database to leak. This exists so a public deployment cannot be used as an
 * open page builder by anyone who finds the URL.
 *
 * Set PUCK_EDITOR_PASSWORD to enable protection. In development the editor
 * stays open when the password is unset; in production it fails closed.
 */
const USERNAME = process.env.PUCK_EDITOR_USERNAME ?? "editor";
const PASSWORD = process.env.PUCK_EDITOR_PASSWORD;

const isEditRoute = (pathname: string) => pathname.endsWith("/edit");

const safeEqual = (a: string, b: string) => {
  const encoder = new TextEncoder();
  const bytesA = encoder.encode(a);
  const bytesB = encoder.encode(b);

  if (bytesA.length !== bytesB.length) return false;

  return timingSafeEqual(bytesA, bytesB);
};

const challenge = () =>
  new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Puck editor", charset="UTF-8"',
    },
  });

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!isEditRoute(pathname)) return NextResponse.next();

  if (!PASSWORD) {
    if (process.env.NODE_ENV === "production") {
      return new NextResponse(
        "The editor is disabled because PUCK_EDITOR_PASSWORD is not set.",
        { status: 503 }
      );
    }

    return NextResponse.next();
  }

  const header = req.headers.get("authorization");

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
        return NextResponse.next();
      }
    }
  }

  return challenge();
}

export const config = {
  // Matches "/edit", "/foo/edit", "/custom-ui/edit", etc.
  matcher: ["/:path*/edit"],
};
