"use client";

import { useTranslations } from "next-intl";

import type { ProjectMembersProps } from "./project-members.props";
import { cn } from "cn";
import { useQueryClient } from "@tanstack/react-query";
import { useGetProjectMembers, projectKeys } from "@/entities/project/model";
import { projectQuery } from "@/entities/project/api";
import { ProjectDialog } from "../project-dialog/project-dialog";
import { AddMemberFields, RolePicker } from "./member-fields";
import { ListFeedback } from "../list-feedback";

export function ProjectMembers({
  viewer,
  project,
  ownerId,
  className,
  ...props
}: ProjectMembersProps) {
  const t = useTranslations();
  const orgId = project.organizationId;
  const cache = useQueryClient();
  const members = useGetProjectMembers(viewer, orgId, project.id);
  const items = members.data?.pages.flatMap((page) => page.items) ?? [];
  const editable = !project.archivedAt;
  const refresh = () =>
    cache.invalidateQueries({
      queryKey: projectKeys.members(viewer, orgId, project.id),
    });
  return (
    <section {...props} className={cn("grid gap-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-medium">{t("project.projectMembers")}</h2>
        {editable && (
          <ProjectDialog
            title={t("project.addMember")}
            trigger={t("project.addMember")}
            submitLabel={t("project.add")}
            onSubmit={async (data) => {
              await projectQuery.addMember(
                orgId,
                project.id,
                String(data.get("userId")),
                String(data.get("roleId") ?? "") || null,
              );
              await refresh();
            }}
          >
            <AddMemberFields
              viewer={viewer}
              orgId={orgId}
              ownerId={ownerId}
              members={items}
            />
          </ProjectDialog>
        )}
      </div>
      {members.isSuccess && !items.length && (
        <p className="text-muted-foreground">
          {t("project.emptyMembers")}
        </p>
      )}
      {(!members.isError || members.isFetchNextPageError) &&
        items.map((member) => (
          <div
            key={member.userId}
            className="flex flex-wrap items-center justify-between gap-3 border-b pb-3"
          >
            <div className="min-w-0 break-words">
              <p className="font-medium">{member.name}</p>
              <p className="text-sm text-muted-foreground">{member.email}</p>
              <p className="text-xs text-muted-foreground">
                {member.userId === ownerId ? t("organization.owner") : member.role?.name ?? t("project.noRole")}
                {member.roleSource === "organization" && " " + t("project.fromOrganization")}
              </p>
            </div>
            {editable && (
              <div className="flex flex-wrap gap-2">
                {member.userId !== ownerId && (
                  <ProjectDialog
                    trigger={t("project.changeRole")}
                    title={t("project.memberRole", { name: member.name })}
                    submitLabel={t("common.save")}
                    onSubmit={async (data) => {
                      await projectQuery.changeRole(
                        orgId,
                        project.id,
                        member.userId,
                        String(data.get("roleId") ?? "") || null,
                      );
                      await refresh();
                    }}
                  >
                    <RolePicker viewer={viewer} orgId={orgId} member={member} />
                  </ProjectDialog>
                )}
                {member.userId !== viewer && (
                  <ProjectDialog
                    trigger={t("project.removeMember")}
                    title={t("project.removeMemberConfirmation", { name: member.name })}
                    description={t("project.removeAssignments")}
                    submitLabel={t("project.removeMember")}
                    destructive
                    onSubmit={async () => {
                      await projectQuery.removeMember(
                        orgId,
                        project.id,
                        member.userId,
                      );
                      await refresh();
                    }}
                  />
                )}
              </div>
            )}
          </div>
        ))}
      <ListFeedback query={members} />
    </section>
  );
}
