"use client";

import { useTranslations } from "next-intl";

import { useGetOrganizations } from "@/entities/organization/model";
import type { CurrentUser } from "@/entities/user/api";

import { Mail, Plus, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ROUTES } from "@/shared/config";
import { resolveMembershipState } from "@/features/organization/model";
import { AuthenticatedContent } from "@/features/auth/ui";
import { Button, PageDescription, PageLoadError, PageLoading, PageTitle } from "@/shared/ui";
import styles from "./onboarding.module.css";

export function WaitingPage() {
  return (
    <AuthenticatedContent>
      {(user) => <WaitingForInvitation user={user} />}
    </AuthenticatedContent>
  );
}

function WaitingForInvitation({ user }: { user: CurrentUser }) {
  const t = useTranslations();
  const organizations = useGetOrganizations(user.id, { enabled: false });
  const router = useRouter();
  const state = resolveMembershipState({
    status: organizations.status,
    hasOrganizations:
      organizations.data?.pages.some((page) => page.items.length > 0) ?? false,
  });
  useEffect(() => {
    if (state === "member") router.replace(ROUTES.HOME);
  }, [state, router]);
  if (state === "error")
    return (
      <PageLoadError
        retry={() => {
          void organizations.refetch();
        }}
      >
        {t("organization.yourOrganizationsAreStillThere")}
      </PageLoadError>
    );
  if (state !== "onboarding") return <PageLoading />;
  return (
    <section className={styles.centered}>
      <div className={styles.introduction}>
        <div className="mb-8 grid size-12 place-items-center rounded-2xl border bg-muted">
          <Mail size={24} strokeWidth={1.5} aria-hidden />
        </div>
        <p className="mb-3 text-[0.6875rem] font-medium tracking-[0.1em] text-muted-foreground uppercase">{t("organization.atYourOwnPace")}</p>
        <PageTitle>{t("organization.yourTeamIsWaitingForYou")}</PageTitle>
        <PageDescription>
          {t("organization.invitationInstructions", { email: user.email })}
        </PageDescription>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            variant="outline"
            disabled={organizations.isFetching}
            onClick={() => {
              void organizations.refetch();
            }}
          >
            <RefreshCw
              className={organizations.isFetching ? "animate-spin" : ""}
              aria-hidden
            />
            {t("organization.checkForOrganizations")}
          </Button>
          <Button
            variant="ghost"
            nativeButton={false}
            render={<Link href={ROUTES.CREATE_ORGANIZATION} />}
          >
            <Plus aria-hidden />
            {t("organization.createMyOrganization")}
          </Button>
        </div>
        <p className={styles.note}>
          {t("organization.onboardingLater")}
        </p>
      </div>
    </section>
  );
}
