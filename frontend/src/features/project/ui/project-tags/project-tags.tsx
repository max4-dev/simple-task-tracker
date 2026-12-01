"use client";

import { useTranslations } from "next-intl";

import { TagEditor } from "../tag-editor";
import type { ProjectTagsProps } from "./project-tags.props";
import { cn } from "cn";
import { useQueryClient } from "@tanstack/react-query";
import { projectKeys, useGetProjectTags } from "@/entities/project/model";
import {
  projectQuery,
  type TagFields,
} from "@/entities/project/api";
import { ListFeedback } from "../list-feedback";
import { ProjectDialog } from "../project-dialog/project-dialog";

export function ProjectTags({
  viewer,
  project,
  className,
  ...props
}: ProjectTagsProps) {
  const t = useTranslations();
  const orgId = project.organizationId;
  const tags = useGetProjectTags(viewer, orgId, project.id);
  const cache = useQueryClient();
  const refresh = () =>
    cache.invalidateQueries({
      queryKey: projectKeys.tags(viewer, orgId, project.id),
    });
  const items = tags.data?.pages.flatMap((page) => page.items) ?? [];
  const editable = !project.archivedAt;
  async function save(fields: TagFields, id?: string) {
    await projectQuery.saveTag(orgId, project.id, id, fields);
    await refresh();
  }
  return (
    <section {...props} className={cn("grid gap-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-medium">{t("project.taskTags")}</h2>
        {editable && <TagEditor save={(fields) => save(fields)} />}
      </div>
      {tags.isSuccess && !items.length && (
        <p className="text-muted-foreground">{t("project.emptyTags")}</p>
      )}
      {(!tags.isError || tags.isFetchNextPageError) &&
        items.map((tag) => (
          <div
            key={tag.id}
            className="flex flex-wrap items-center justify-between gap-3 border-b pb-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="size-3 shrink-0 rounded-full"
                style={{ backgroundColor: tag.color }}
              />
              <div className="min-w-0 break-words">
                <p>{tag.name}</p>
                <code className="text-xs text-muted-foreground">
                  {tag.branchPrefix}/{project.taskPrefix}-1
                </code>
              </div>
            </div>
            {editable && (
              <div className="flex gap-2">
                <TagEditor tag={tag} save={(fields) => save(fields, tag.id)} />
                <ProjectDialog
                  trigger={t("common.delete")}
                  title={t("project.deleteTagConfirmation", { name: tag.name })}
                  submitLabel={t("project.deleteTag")}
                  destructive
                  onSubmit={async () => {
                    await projectQuery.removeTag(orgId, project.id, tag.id);
                    await refresh();
                  }}
                />
              </div>
            )}
          </div>
        ))}
      <ListFeedback query={tags} />
    </section>
  );
}
