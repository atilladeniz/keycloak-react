import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";

export default async function NotFound() {
  const session = await auth();

  if (session?.user) {
    redirect("/dashboard");
  }

  const locale = await getLocale();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900">404</h1>
        <p className="mt-2 text-lg text-gray-600">
          {t(locale, "notFound.title")}
        </p>
        <Link
          href="/"
          className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          {t(locale, "notFound.toHome")}
        </Link>
      </div>
    </div>
  );
}