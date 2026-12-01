"use client";

import { useLocale, useTranslations } from "next-intl";

import type { ProjectStatus } from "@/entities/project/api";
import { STATUS_CATEGORIES } from "@/entities/project/model";

import { useManageProjectStatuses } from "../../model";
import { StatusEditor } from "../status-editor";
import type { ProjectStatusesProps } from "./project-statuses.props";
import { cn } from "cn";
import { MoreHorizontal, Plus } from "lucide-react";
import { useState } from "react";
import {
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  SelectField,
} from "@/shared/ui";
import { ListFeedback } from "../list-feedback";
import { ProjectDialog } from "../project-dialog/project-dialog";

export function ProjectStatuses({
  viewer,
  project,
  renderColumn,
  className,
  ...props
}: ProjectStatusesProps) {
  const t = useTranslations();
  const rtl = useLocale() === "ar";
  const { statuses, items, moving, error, move, save, remove } =
    useManageProjectStatuses(viewer, project.organizationId, project.id);
  const [action, setAction] = useState<{
    kind: "edit" | "delete";
    id: string;
  } | null>(null);
  const selected = items.find((status) => status.id === action?.id);
  function getStatusName(status: ProjectStatus) {
    return status.defaultNameKey ? t(STATUS_CATEGORIES[status.defaultNameKey]) : status.name;
  }
  const editable = !project.archivedAt;

  return (
    <section {...props} className={cn("grid min-w-0 gap-4", className)} aria-label={t("project.boardColumns")}>
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
      {statuses.isSuccess && (
        <div className="flex max-w-full gap-3 overflow-x-auto pb-4">
          {items.map((status, i) => (
            <section
              key={status.id}
              aria-label={getStatusName(status)}
              className="flex min-h-56 w-68 max-w-full shrink-0 flex-col gap-3 rounded-xl bg-muted/60 p-3"
            >
              <div className="flex items-center gap-2">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: status.color }}
                />
                <h3 className="min-w-0 flex-1 break-words text-sm font-medium">
                  {getStatusName(status)}
                </h3>
                {editable && (
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          size="icon-xs"
                          variant="ghost"
                          aria-label={t("project.columnMenu", { name: getStatusName(status) })}
                        />
                      }
                    >
                      <MoreHorizontal aria-hidden />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() =>
                          setAction({ kind: "edit", id: status.id })
                        }
                      >
                        {t("project.editStatus")}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        disabled={moving || i === 0}
                        onClick={() => void move(i, -1)}
                      >
                        {t(rtl ? "project.moveRight" : "project.moveLeft")}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        disabled={moving || i === items.length - 1}
                        onClick={() => void move(i, 1)}
                      >
                        {t(rtl ? "project.moveLeft" : "project.moveRight")}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        variant="destructive"
                        disabled={items.length === 1}
                        onClick={() =>
                          setAction({ kind: "delete", id: status.id })
                        }
                      >
                        {t("project.deleteStatus")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
              {renderColumn(status, i)}
              {editable && (
                <Button
                  variant="ghost"
                  size="sm"
                  disabled
                  className="mt-auto justify-start"
                >
                  <Plus aria-hidden />
                  {t("task.task")}
                </Button>
              )}
            </section>
          ))}
          {editable && (
            <div className="pe-3">
              <StatusEditor save={(fields) => save(fields)} />
            </div>
          )}
        </div>
      )}
      {editable && selected && action?.kind === "edit" && (
        <StatusEditor
          status={selected}
          onClose={() => setAction(null)}
          save={(fields) => save(fields, selected.id)}
        />
      )}
      {editable && selected && action?.kind === "delete" && (
        <ProjectDialog
          open
          onOpenChange={(open) => {
            if (!open) setAction(null);
          }}
          title={t("project.deleteStatusConfirmation", { name: getStatusName(selected) })}
          submitLabel={t("project.deleteStatus")}
          destructive
          onSubmit={(data) =>
            remove(selected.id, String(data.get("replacement") ?? "") || undefined)
          }
        >
          <SelectField
            label={t("project.moveTasksTo")}
            name="replacement"
            defaultValue=""
            items={[
              { value: "", label: t("project.emptyStatusOnly") },
              ...items.filter((other) => other.id !== selected.id).map((other) => ({
                value: other.id,
                label: getStatusName(other),
              })),
            ]}
          />
        </ProjectDialog>
      )}
      <ListFeedback query={statuses} />
    </section>
  );
}
