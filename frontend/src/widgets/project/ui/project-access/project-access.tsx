"use client";

import { useTranslations } from "next-intl";

import Link from "next/link";
import { useEffect } from "react";
import { useGetOrganization } from "@/entities/organization/model";
import { rememberProject, useGetProject } from "@/entities/project/model";
import type { CurrentUser } from "@/entities/user/api";
import { AuthenticatedContent } from "@/features/auth/ui";
import { isResourceUnavailable } from "@/shared/api";
import { getOrganizationPath } from "@/shared/config";
import { PageLoadError, PageLoading, PageSection, PageTitle } from "@/shared/ui";
import type { ProjectAccessProps } from "./project-access.props";

export function ProjectAccess(props: ProjectAccessProps) {
  return (
    <AuthenticatedContent>
      {(user) => <ProjectAccessContent {...props} user={user} />}
    </AuthenticatedContent>
  );
}

function ProjectAccessContent({
  user,
  orgId,
  projectId,
  children,
}: ProjectAccessProps & { user: CurrentUser }) {
  const t = useTranslations();
  const organization = useGetOrganization(user.id, orgId);
  const detail = useGetProject(user.id, orgId, projectId);
  const project = detail.data;
  useEffect(() => {
    if (organization.isSuccess && detail.isSuccess && project && !project.archivedAt)
      rememberProject(user.id, orgId, projectId);
  }, [user.id, orgId, projectId, organization.isSuccess, detail.isSuccess, project]);
  if (organization.isError || detail.isError) {
    if ([organization.error, detail.error].some(isResourceUnavailable)) {
      return (
        <PageSection>
          <PageTitle>{t("project.projectUnavailable")}</PageTitle>
          <Link
            className="mt-5 inline-block underline"
            href={getOrganizationPath(orgId, "projects")}
          >
            {t("project.backToProjects")}
          </Link>
        </PageSection>
      );
    }
    return (
      <PageLoadError
        retry={() => {
          void organization.refetch();
          void detail.refetch();
        }}
      />
    );
  }
  if (!organization.data || !project) return <PageLoading />;
  return children({ user, organization: organization.data, project });
}
