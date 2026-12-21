import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.error("[client-error]", JSON.stringify(body));
  } catch {
    console.error("[client-error] invalid payload");
  }
  return NextResponse.json({ ok: true });
}
