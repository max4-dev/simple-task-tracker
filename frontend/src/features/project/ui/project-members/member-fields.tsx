import { useTranslations } from "next-intl";
import { SelectField } from "@/shared/ui";
import { useState } from "react";
import { useGetOrganizationMembers, useGetOrganizationRoles } from "@/entities/organization/model";
import type { ProjectMember } from "@/entities/project/api";
import { ListFeedback } from "../list-feedback";

type DirectoryProps = { viewer: string; orgId: string };
export function RolePicker({
  viewer,
  orgId,
  member,
}: DirectoryProps & { member?: ProjectMember }) {
  const t = useTranslations();
  const roles = useGetOrganizationRoles(viewer, orgId);
  const options = roles.data?.pages.flatMap((page) => page.items) ?? [];
  return (
    <div>
      <SelectField
        label={t("project.projectRole")}
        name="roleId"
        defaultValue={member?.projectRoleId ?? ""}
        items={[
          { value: "", label: t("project.inheritFromOrganization") },
          ...(member?.projectRoleId && !options.some((role) => role.id === member.projectRoleId)
            ? [{ value: member.projectRoleId, label: member.role?.name ?? t("project.noRole") }]
            : []),
          ...options.map((role) => ({ value: role.id, label: role.name })),
        ]}
      />
      <ListFeedback query={roles} more={t("project.moreRoles")} />
    </div>
  );
}

export function AddMemberFields({
  viewer,
  orgId,
  ownerId,
  members,
}: DirectoryProps & { ownerId: string; members: ProjectMember[] }) {
  const t = useTranslations();
  const directory = useGetOrganizationMembers(viewer, orgId);
  const [selected, setSelected] = useState("");
  const existing = new Set(members.map((member) => member.userId));
  const options =
    directory.data?.pages
      .flatMap((page) => page.items)
      .filter((member) => !existing.has(member.userId)) ?? [];
  return (
    <>
      <div>
        <SelectField
          label={t("project.organizationMember")}
          name="userId"
          required
          placeholder={t("project.chooseAMember")}
          items={options.map((member) => ({ value: member.userId, label: `${member.name} · ${member.email}` }))}
          value={selected || null}
          onValueChange={setSelected}
        />
        <ListFeedback query={directory} more={t("project.moreOrganizationMembers")} />
        {directory.isSuccess && !directory.hasNextPage && !options.length && (
          <p className="mt-2 text-sm text-muted-foreground">
            {t("project.allMembersAdded")}
          </p>
        )}
      </div>
      {selected === ownerId ? (
        <p>{t("project.ownerRoleHint")}</p>
      ) : (
        <RolePicker viewer={viewer} orgId={orgId} />
      )}
    </>
  );
}
