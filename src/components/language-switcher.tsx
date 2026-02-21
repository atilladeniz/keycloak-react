"use client";

import { useLocale } from "@/contexts/locale-context";
import { type Locale } from "@/lib/i18n";

const labels: Record<Locale, string> = {
  de: "DE",
  en: "EN",
};

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center gap-1 rounded-md border border-gray-300 bg-white p-0.5 text-sm">
      {(["de", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          className={`rounded px-2 py-1 transition-colors ${
            locale === l
              ? "bg-blue-600 text-white"
              : "text-gray-700 hover:bg-gray-100"
          }`}
          aria-label={locale === l ? `Current language: ${labels[l]}` : `Switch to ${labels[l]}`}
        >
          {labels[l]}
        </button>
      ))}
    </div>
  );
}
