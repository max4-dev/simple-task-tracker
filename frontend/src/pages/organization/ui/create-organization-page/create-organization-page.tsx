"use client";

import { useTranslations } from "next-intl";

import { useGetOrganizations } from "@/entities/organization/model";
import type { CurrentUser } from "@/entities/user/api";

import { Building2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { CreateOrganizationForm } from "@/features/organization/ui";
import { ROUTES } from "@/shared/config";
import { resolveMembershipState } from "@/features/organization/model";
import { AuthenticatedContent } from "@/features/auth/ui";
import { PageDescription, PageLoadError, PageLoading, PageTitle } from "@/shared/ui";
import type { CreateOrganizationPageProps } from "./create-organization-page.props";
import styles from "../onboarding.module.css";

export function CreateOrganizationPage(props: CreateOrganizationPageProps) {
  return (
    <AuthenticatedContent>
      {(user) => <CreateOrganizationContent user={user} {...props} />}
    </AuthenticatedContent>
  );
}

function CreateOrganizationContent({ user, onboarding = false }: CreateOrganizationPageProps & { user: CurrentUser }) {
  const t = useTranslations();
  const organizations = useGetOrganizations(user.id, { enabled: false });
  const router = useRouter();
  const hasOrganizations =
    organizations.data?.pages.some((page) => page.items.length > 0) ?? false;
  const state = resolveMembershipState({
    status: organizations.status,
    hasOrganizations,
  });
  useEffect(() => {
    if (onboarding && state === "member") router.replace(ROUTES.HOME);
  }, [onboarding, state, router]);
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
  if (state === "pending" || (onboarding && state === "member"))
    return <PageLoading />;

  return (
    <section className={styles.centered}>
      <div className={styles.introduction}>
        <div className="mb-8 grid size-12 place-items-center rounded-2xl border bg-muted">
          <Building2 size={24} strokeWidth={1.5} aria-hidden />
        </div>
        <p className="mb-3 text-[0.6875rem] font-medium tracking-[0.1em] text-muted-foreground uppercase">
          {onboarding ? t("organization.startWithYourTeam") : t("organization.newWorkspace")}
        </p>
        <PageTitle>{t("organization.createYourOrganization")}</PageTitle>
        <PageDescription>
          {t("organization.createIntro")}
        </PageDescription>
        <CreateOrganizationForm
          userId={user.id}
          cancelHref={hasOrganizations ? ROUTES.HOME : ROUTES.WAITING}
          className="mt-9"
        />
        {!hasOrganizations && (
          <p className={styles.note}>
            {t("organization.joinExistingHint")}
          </p>
        )}
      </div>
    </section>
  );
}
