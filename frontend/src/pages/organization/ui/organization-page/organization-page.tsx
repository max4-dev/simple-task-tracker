"use client";

import { useTranslations } from "next-intl";

import type { CurrentUser } from "@/entities/user/api";

import { isResourceUnavailable } from "@/shared/api";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useGetOrganization, useGetOrganizationMembers } from "@/entities/organization/model";
import type { Organization } from "@/entities/organization/api";
import { getLastProject, useGetProject, useGetProjects } from "@/entities/project/model";
import { getProjectPath, ROUTES } from "@/shared/config";
import { resolveEntryId } from "@/shared/lib";
import { AuthenticatedContent } from "@/features/auth/ui";
import { Button, PageDetails, PageLoadError, PageLoading, PageSection, PageTitle, Skeleton } from "@/shared/ui";
import { OrganizationProjects } from "@/widgets/project/ui";
import type { OrganizationPageProps } from "./organization-page.props";

export function OrganizationPage(props: OrganizationPageProps) {
  return (
    <AuthenticatedContent>
      {(user) => <OrganizationContent user={user} {...props} />}
    </AuthenticatedContent>
  );
}

function OrganizationContent({ user, id }: OrganizationPageProps & { user: CurrentUser }) {
  const t = useTranslations();
  const section = useSearchParams()?.get("section");
  const organization = useGetOrganization(user.id, id);
  if (organization.isPending) return <PageLoading />;
  if (organization.isError) {
    if (isResourceUnavailable(organization.error))
      return (
        <PageSection>
          <PageTitle>{t("organization.organizationUnavailable")}</PageTitle>
          <Link className="mt-4 inline-block underline" href={ROUTES.HOME}>
            {t("organization.myOrganizations")}
          </Link>
        </PageSection>
      );
    return (
      <PageLoadError retry={() => void organization.refetch()}>
        {t("organization.yourOrganizationsAreStillThere")}
      </PageLoadError>
    );
  }
  if (section === "about")
    return <AboutOrganization viewer={user.id} org={organization.data} />;
  if (section === "archive" || section === "projects")
    return (
      <OrganizationProjects
        viewer={user.id}
        orgId={id}
        state={section === "archive" ? "archived" : "active"}
      />
    );
  return <OrganizationEntry key={id} viewer={user.id} orgId={id} />;
}

function OrganizationEntry({
  viewer,
  orgId,
}: {
  viewer: string;
  orgId: string;
}) {
  const t = useTranslations();
  const router = useRouter();
  const list = useGetProjects(viewer, orgId);
  const items = list.data?.pages.flatMap((page) => page.items) ?? [];
  const candidate = resolveEntryId(
    items,
    list.hasNextPage,
    getLastProject(viewer, orgId),
  );
  const known = items.some((project) => project.id === candidate);
  const check = useGetProject(viewer, orgId, candidate ?? "", {
    enabled: !!candidate && !known,
  });
  const missing =
    isResourceUnavailable(check.error);
  const destination =
    list.isSuccess &&
    !list.isFetching &&
    candidate &&
    (known || (check.isSuccess && !check.isFetching && !check.data.archivedAt))
      ? getProjectPath(orgId, candidate)
      : null;
  useEffect(() => {
    if (destination) router.replace(destination);
  }, [destination, router]);
  if (list.isError || (candidate && !known && check.isError && !missing))
    return (
      <PageLoadError
        retry={() => void (list.isError ? list.refetch() : check.refetch())}
      >
        {t("organization.yourOrganizationsAreStillThere")}
      </PageLoadError>
    );
  if (
    list.isPending ||
    destination ||
    (candidate && (list.isFetching || (!known && check.isFetching)))
  )
    return <PageLoading />;
  return <OrganizationProjects viewer={viewer} orgId={orgId} state="active" />;
}

function AboutOrganization({
  viewer,
  org,
}: {
  viewer: string;
  org: Organization;
}) {
  const t = useTranslations();
  const members = useGetOrganizationMembers(viewer, org.id);
  const items = members.data?.pages.flatMap((page) => page.items) ?? [];
  return (
    <PageSection>
      <p className="mb-3 text-[0.6875rem] font-medium tracking-[0.1em] text-muted-foreground uppercase">{t("organization.aboutTheOrganization")}</p>
      <PageTitle>{org.name}</PageTitle>
      <PageDetails>
        <div>
          <dt>{t("organization.shortAddress")}</dt>
          <dd>{org.slug}</dd>
        </div>
        <div>
          <dt>{t("organization.yourRole")}</dt>
          <dd>{org.myRole?.isSystem ? t("organization.owner") : org.myRole?.name ?? t("organization.member")}</dd>
        </div>
      </PageDetails>
      <h2 className="mt-8 text-lg font-medium">{t("organization.organizationMembers")}</h2>
      <ul className="mt-2 divide-y">
        {items.map((member) => (
          <li
            key={member.userId}
            className="flex flex-wrap items-center justify-between gap-2 py-3"
          >
            <span className="min-w-0 break-words">
              {member.name}{" "}
              <span className="text-sm text-muted-foreground">
                {member.email}
              </span>
            </span>
            {member.userId === org.ownerUserId && (
              <span className="text-sm">{t("organization.owner")}</span>
            )}
          </li>
        ))}
      </ul>
      {members.isPending && (
        <ul
          role="status"
          aria-label={t("organization.loadingMembers")}
          className="mt-2 divide-y"
        >
          {Array.from({ length: 3 }, (_, i) => (
            <li key={i} className="flex items-center gap-2 py-3">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-3 w-1/3" />
            </li>
          ))}
        </ul>
      )}
      {members.isError && (
        <Button variant="outline" onClick={() => void members.refetch()}>
          {t("organization.retryLoadingMembers")}
        </Button>
      )}
      {members.hasNextPage && (
        <Button
          variant="ghost"
          disabled={members.isFetching}
          onClick={() => void members.fetchNextPage()}
        >
          {t("organization.moreMembers")}
        </Button>
      )}
    </PageSection>
  );
}
