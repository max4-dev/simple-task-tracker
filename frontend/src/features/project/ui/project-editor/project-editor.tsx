"use client";

import { useTranslations } from "next-intl";

import { getChangedProjectFields, projectSchema, suggestProjectFields } from "../../model";
import type { ProjectEditorProps } from "./project-editor.props";
import { useQueryClient } from "@tanstack/react-query";
import { HTTPError } from "ky";
import { ChevronDown, Plus } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { projectQuery } from "@/entities/project/api";
import { projectKeys } from "@/entities/project/model";
import { getProjectPath } from "@/shared/config";
import { Collapsible, Input, Textarea } from "@/shared/ui";
import { ProjectDialog } from "../project-dialog/project-dialog";
import styles from "./project-editor.module.css";

export function ProjectEditor({
  viewer,
  orgId,
  project,
  compact = false,
  onCreated,
  ...props
}: ProjectEditorProps) {
  const t = useTranslations();
  const cache = useQueryClient();
  const router = useRouter();
  const [initial, setInitial] = useState(project);
  const [name, setName] = useState("");
  const [customSlug, setCustomSlug] = useState<string | null>(null);
  const [customPrefix, setCustomPrefix] = useState<string | null>(null);
  const [advanced, setAdvanced] = useState(false);
  const suggestion = suggestProjectFields(name);
  const slug = customSlug ?? suggestion.slug;
  const prefix = customPrefix ?? suggestion.taskPrefix;
  return (
    <ProjectDialog
      {...props}
      title={project ? t("project.projectSettings") : t("project.newProject")}
      trigger={
        compact ? (
          <Plus aria-hidden />
        ) : project ? (
          t("project.editProject")
        ) : (
          t("project.createProject")
        )
      }
      triggerLabel={compact ? t("project.createProject") : undefined}
      submitLabel={project ? t("common.save") : t("project.createProject")}
      variant={compact ? "ghost" : project ? "outline" : "default"}
      disabled={!!project?.archivedAt}
      onOpen={() => {
        setInitial(project);
        setName(project?.name ?? "");
        setCustomSlug(project?.slug ?? null);
        setCustomPrefix(project?.taskPrefix ?? null);
        setAdvanced(!!project);
      }}
      onSubmit={async (data) => {
        const result = projectSchema.safeParse({
          name,
          slug,
          taskPrefix: prefix,
          description: data.get("description") ?? "",
        });
        if (!result.success) {
          if (result.error.issues.some(({ path }) => path[0] === "slug" || path[0] === "taskPrefix")) {
            setAdvanced(true);
          }
          throw result.error;
        }
        const fields = result.data;
        try {
          const saved = initial
            ? await projectQuery.update(
                orgId,
                initial.id,
                getChangedProjectFields(initial, fields),
              )
            : await projectQuery.create(orgId, fields);
          cache.setQueryData(
            projectKeys.detail(viewer, orgId, saved.id),
            saved,
          );
          await cache.invalidateQueries({
            queryKey: projectKeys.lists(viewer, orgId),
          });
          if (!project) {
            onCreated?.();
            router.push(getProjectPath(orgId, saved.id));
          }
        } catch (error) {
          if (
            !project &&
            error instanceof HTTPError &&
            error.response.status === 409
          ) {
            setAdvanced(true);
          }
          throw error;
        }
      }}
    >
      <label>
        {t("common.name")}
        <Input
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          maxLength={100}
          autoFocus
        />
      </label>
      <Collapsible.Root
        open={!!project || advanced}
        onOpenChange={setAdvanced}
        className={project ? undefined : "rounded-xl border border-border/70"}
      >
        {!project && (
          <Collapsible.Trigger
            className="group flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-start text-sm font-medium outline-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="min-w-0 flex-1">{t("project.addressAndPrefix")}</span>
            {prefix && (
              <span className="max-w-[38%] truncate text-xs font-normal text-muted-foreground">
                <span className="sr-only">{t("project.firstTask")} </span>
                <bdi dir="ltr" className="font-mono">{prefix}-1</bdi>
              </span>
            )}
            <ChevronDown aria-hidden className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-aria-expanded:rotate-180 motion-reduce:transition-none" />
          </Collapsible.Trigger>
        )}
        <Collapsible.Panel className={project ? undefined : styles.panel}>
          <div className={project ? "grid gap-5" : "grid gap-4 px-3.5 pt-1 pb-4"}>
            {!project && <p className="text-xs leading-relaxed text-muted-foreground">{t("project.uniqueAddressHint")}</p>}
            <label>
              {t("organization.shortAddress")}
              <Input
                name="slug"
                dir="ltr"
                value={slug}
                onChange={(event) => setCustomSlug(event.target.value)}
                required
                minLength={3}
                maxLength={64}
                autoCapitalize="none"
                spellCheck={false}
              />
            </label>
            <label>
              {t("project.taskPrefix")}
              <Input
                name="taskPrefix"
                dir="ltr"
                value={prefix}
                onChange={(event) => setCustomPrefix(event.target.value)}
                required
                readOnly={!!project?.lastTaskNumber}
                maxLength={32}
                spellCheck={false}
              />
              {!!project?.lastTaskNumber && (
                <span className="text-xs text-muted-foreground">{t("project.prefixLocked")}</span>
              )}
            </label>
          </div>
        </Collapsible.Panel>
      </Collapsible.Root>
      {project && (
        <label>
          {t("common.description")}
          <Textarea
            name="description"
            maxLength={10000}
            defaultValue={initial?.description ?? ""}
          />
        </label>
      )}
    </ProjectDialog>
  );
}
