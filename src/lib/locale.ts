import { cookies } from "next/headers";
import { defaultLocale, isValidLocale, type Locale } from "./i18n";

export const LOCALE_COOKIE_NAME = "NEXT_LOCALE";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
  if (value && isValidLocale(value)) {
    return value;
  }
  return defaultLocale;
}
