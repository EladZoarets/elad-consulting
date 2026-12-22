import { NextRequest, NextResponse } from "next/server";
import { publicRoutes } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

export async function POST(request: NextRequest) {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key) {
    return NextResponse.json({ ok: false, error: "INDEXNOW_KEY is not configured" }, { status: 503 });
  }

  const secret = process.env.INDEXNOW_SUBMIT_SECRET?.trim();
  if (secret) {
    const provided = request.headers.get("x-indexnow-secret");
    if (provided !== secret) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
  }

  const urlList = publicRoutes.flatMap((route) => [`${SITE_URL}/he${route.path}`, `${SITE_URL}/en${route.path}`]);
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: "elad-consulting.com",
      key,
      keyLocation: `${SITE_URL}/${key}.txt`,
      urlList,
    }),
  });

  return NextResponse.json({ ok: response.ok, status: response.status, submitted: urlList.length });
}
