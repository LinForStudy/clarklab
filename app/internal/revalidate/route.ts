import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const ARTICLES_CACHE_TAG = "articles";

function isLocalRequest(request: NextRequest): boolean {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();
  const candidate = forwardedFor || realIp || "";
  return candidate === "127.0.0.1" || candidate === "::1" || candidate === "localhost" || candidate === "";
}

export async function POST(request: NextRequest) {
  const token = process.env.INTERNAL_API_TOKEN;
  const auth = request.headers.get("authorization");
  if (!token || token === "replace-me" || auth !== `Bearer ${token}`) {
    return NextResponse.json({ error: "Invalid internal token." }, { status: 401 });
  }
  if (!isLocalRequest(request)) {
    return NextResponse.json({ error: "Internal revalidation is only available locally." }, { status: 403 });
  }
  revalidateTag(ARTICLES_CACHE_TAG, "max");
  return NextResponse.json({ revalidated: true, tag: ARTICLES_CACHE_TAG });
}