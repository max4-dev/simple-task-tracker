"use client";

import { useTranslations } from "next-intl";

import type { ProjectLifecycleProps } from "./project-lifecycle.props";
import { cn } from "cn";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { projectQuery } from "@/entities/project/api";
import { projectKeys } from "@/entities/project/model";
import { getOrganizationPath } from "@/shared/config";
import { Input } from "@/shared/ui";
import { ProjectDialog } from "../project-dialog/project-dialog";

export function ProjectLifecycle({
  viewer,
  project,
  owner,
  className,
  ...props
}: ProjectLifecycleProps) {
  const t = useTranslations();
  const cache = useQueryClient();
  const router = useRouter();
  const orgId = project.organizationId;
  const key = projectKeys.detail(viewer, orgId, project.id);
  const archived = !!project.archivedAt;

  async function exitProject() {
    router.replace(getOrganizationPath(orgId, "projects"));
    await cache.invalidateQueries({
      queryKey: projectKeys.lists(viewer, orgId),
    });
    cache.removeQueries({ queryKey: key });
  }

  return (
    <div {...props} className={cn("flex flex-wrap gap-2 border-t pt-5", className)}>
      <ProjectDialog
        trigger={archived ? t("project.restore") : t("project.archive")}
        title={archived ? t("project.restoreConfirmation") : t("project.archiveConfirmation")}
        description={
          archived
            ? t("project.restoreDescription")
            : t("project.archiveDescription")
        }
        submitLabel={archived ? t("project.restore") : t("project.archiveProject")}
        onSubmit={async () => {
          const updated = await (archived
            ? projectQuery.restore(orgId, project.id)
            : projectQuery.archive(orgId, project.id));
          cache.setQueryData(key, updated);
          await cache.invalidateQueries({
            queryKey: projectKeys.lists(viewer, orgId),
          });
        }}
      />
      <ProjectDialog
        trigger={t("project.leave")}
        title={t("project.leaveConfirmation")}
        submitLabel={t("project.leaveProject")}
        description={
          owner
            ? t("project.ownerLeaveDescription")
            : t("project.memberLeaveDescription")
        }
        onSubmit={async () => {
          await projectQuery.leave(orgId, project.id);
          await exitProject();
        }}
      />
      {owner && (
        <ProjectDialog
          trigger={t("project.deleteProject")}
          variant="destructive"
          destructive
          title={t("project.deleteConfirmation")}
          description={t("project.deleteDescription")}
          submitLabel={t("project.deletePermanently")}
          onSubmit={async (data) => {
            await projectQuery.remove(
              orgId,
              project.id,
              String(data.get("password")),
            );
            await exitProject();
          }}
        >
          <label>
            {t("auth.password")}
            <Input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={128}
            />
          </label>
        </ProjectDialog>
      )}
    </div>
  );
}
