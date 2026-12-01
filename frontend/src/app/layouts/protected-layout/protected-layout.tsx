"use client";

import { useTranslations } from "next-intl";

import { HTTPError } from "ky";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useGetCurrentUser } from "@/entities/user/model";
import { getSessionIdentity, subscribeToSessionChanges, useSessionIdentity } from "@/shared/api";
import { getWorkspaceReturnPath, ROUTES } from "@/shared/config";
import { PageLoadError, PageLoading } from "@/shared/ui";
import { Sidebar } from "@/widgets/navigation/ui";
import type { ProtectedLayoutProps } from "./protected-layout.props";
import styles from "./protected-layout.module.css";

function getLoginHref() {
  const next = getWorkspaceReturnPath(
    window.location.pathname + window.location.search,
  );
  return next === ROUTES.HOME
    ? ROUTES.LOGIN
    : `${ROUTES.LOGIN}?next=${encodeURIComponent(next)}`;
}

export function ProtectedLayout({ children }: ProtectedLayoutProps) {
  const t = useTranslations();
  const router = useRouter();
  const identity = useSessionIdentity();
  const [endedIdentity, setEndedIdentity] = useState<number | null>(null);
  const sessionChanged = endedIdentity === identity;
  const profile = useGetCurrentUser(identity, { enabled: !sessionChanged });
  const unauthorized =
    profile.error instanceof HTTPError && profile.error.response.status === 401;

  useEffect(
    () =>
      subscribeToSessionChanges(() => {
        setEndedIdentity(getSessionIdentity());
        router.replace(getLoginHref());
      }),
    [router],
  );
  useEffect(() => {
    if (unauthorized) router.replace(getLoginHref());
  }, [unauthorized, router]);

  if (sessionChanged || unauthorized || profile.isPending)
    return (
      <>
        <PageLoading />
        {children}
      </>
    );
  if (profile.isError)
    return (
      <>
        <PageLoadError
          retry={() => {
            void profile.refetch();
          }}
        />
        {children}
      </>
    );
  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#workspace-content">
        {t("navigation.skipToContent")}
      </a>
      <Sidebar user={profile.data} />
      <main id="workspace-content" className={styles.main} tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
