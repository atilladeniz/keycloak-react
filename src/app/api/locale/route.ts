import { NextRequest, NextResponse } from "next/server";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { LOCALE_COOKIE_NAME } from "@/lib/locale";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const locale = body?.locale as string | undefined;
  if (!locale || !isValidLocale(locale)) {
    return NextResponse.json({ error: "Invalid locale" }, { status: 400 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(LOCALE_COOKIE_NAME, locale as Locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return response;
}
