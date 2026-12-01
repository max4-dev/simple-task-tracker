"use client";

import { useTranslations } from "next-intl";

import { PageSection, PageTitle, PageDetails } from "@/shared/ui";
import type { CurrentUser } from "@/entities/user/api";

import { AuthenticatedContent } from "@/features/auth/ui";

import { UserRound } from "lucide-react";

export function ProfilePage() {
  return (
    <AuthenticatedContent>
      {(user) => <ProfileDetails user={user} />}
    </AuthenticatedContent>
  );
}

function ProfileDetails({ user }: { user: CurrentUser }) {
  const t = useTranslations();
  return (
    <PageSection>
      <div className="mb-8 grid size-12 place-items-center rounded-2xl border bg-muted">
        <UserRound size={24} aria-hidden />
      </div>
      <p className="mb-3 text-[0.6875rem] font-medium tracking-[0.1em] text-muted-foreground uppercase">{t("user.account")}</p>
      <PageTitle>{t("user.myProfile")}</PageTitle>
      <PageDetails>
        <div>
          <dt>{t("user.name")}</dt>
          <dd>{user.name}</dd>
        </div>
        <div>
          <dt>{t("user.email")}</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt>{t("user.timeZone")}</dt>
          <dd>{user.timeZone}</dd>
        </div>
        {user.bio && (
          <div>
            <dt>{t("user.aboutMe")}</dt>
            <dd>{user.bio}</dd>
          </div>
        )}
      </PageDetails>
    </PageSection>
  );
}
