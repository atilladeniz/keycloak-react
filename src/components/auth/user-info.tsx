"use client";

import { useSession } from "next-auth/react";
import { useLocale } from "@/contexts/locale-context";

export function UserInfo() {
  const { data: session, status } = useSession();
  const { t } = useLocale();

  if (status === "loading") {
    return <div className="animate-pulse">{t("userInfo.loading")}</div>;
  }

  if (!session) {
    return <div>{t("userInfo.notSignedIn")}</div>;
  }

  return (
    <div className="p-4 border rounded-lg">
      <h3 className="font-semibold mb-2">{t("userInfo.title")}</h3>
      <dl className="space-y-1">
        <div className="flex gap-2">
          <dt className="font-medium">{t("userInfo.name")}</dt>
          <dd>{session.user?.name || t("userInfo.notGiven")}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-medium">{t("userInfo.email")}</dt>
          <dd>{session.user?.email}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-medium">{t("userInfo.id")}</dt>
          <dd className="font-mono text-sm">{session.user?.id}</dd>
        </div>
      </dl>
    </div>
  );
}