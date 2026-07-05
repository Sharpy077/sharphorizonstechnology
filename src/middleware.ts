import { NextRequest, NextResponse } from "next/server";

// Basic auth for the internal admin area and its APIs. Set ADMIN_USER and
// ADMIN_PASSWORD in the environment; both are required for access.
export function middleware(req: NextRequest) {
  const user = process.env.ADMIN_USER;
  const password = process.env.ADMIN_PASSWORD;

  if (!user || !password) {
    return new NextResponse("Admin area not configured", { status: 503 });
  }

  const header = req.headers.get("authorization") ?? "";
  const [scheme, encoded] = header.split(" ");

  if (scheme === "Basic" && encoded) {
    const decoded = Buffer.from(encoded, "base64").toString();
    const idx = decoded.indexOf(":");
    const givenUser = decoded.slice(0, idx);
    const givenPassword = decoded.slice(idx + 1);
    if (givenUser === user && givenPassword === password) {
      return NextResponse.next();
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Sharp Horizons Admin"' },
  });
}

export const config = {
  matcher: ["/admin/:path*", "/api/outreach/:path*"],
};
