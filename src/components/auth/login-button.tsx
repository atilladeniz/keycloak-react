"use client";

import { signIn } from "next-auth/react";
import { useLocale } from "@/contexts/locale-context";

export function LoginButton() {
  const { t } = useLocale();

  const handleLogin = () => {
    signIn("keycloak", { callbackUrl: "/dashboard" });
  };

  return (
    <button
      type="button"
      onClick={handleLogin}
      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
    >
      {t("login.button")}
    </button>
  );
}