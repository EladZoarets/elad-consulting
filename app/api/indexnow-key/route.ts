import { NextRequest, NextResponse } from "next/server";

export function GET(request: NextRequest) {
  const key = process.env.INDEXNOW_KEY?.trim();
  const requested = request.nextUrl.searchParams.get("key");
  if (!key || requested !== key) {
    return new NextResponse("Not found", { status: 404 });
  }
  return new NextResponse(key, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
