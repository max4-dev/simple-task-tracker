import { useLocale, useTranslations } from "next-intl";

import { CalendarDays, GitBranch } from "lucide-react";
import { cn } from "cn";
import { initials } from "@/shared/lib";
import { Badge } from "@/shared/ui";
import type {
  TaskCardAssignmentKind,
  TaskCardProps,
} from "./task-card.props";

const KIND_KEYS: Record<TaskCardAssignmentKind, string> = {
  RESPONSIBLE: "task.responsible",
  ASSIGNEE: "task.assignee",
  REVIEWER: "task.reviewer",
};

export function TaskCard({ task, className, ...props }: TaskCardProps) {
  const t = useTranslations();
  const locale = useLocale();
  const dueLabel = task.dueAt
    ? new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "short",
      }).format(new Date(task.dueAt))
    : null;
  const assignees = task.assignments ?? [];
  const hasFooter =
    Boolean(task.tag) || assignees.length > 0 || Boolean(task.suggestedBranch);

  return (
    <article
      className={cn(
        "flex min-w-0 flex-col gap-2 rounded-xl border border-border bg-card p-3 text-sm text-card-foreground shadow-sm",
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge variant="secondary" className="font-mono tracking-tight">
          {task.key}
        </Badge>
        {dueLabel && (
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <CalendarDays size={14} aria-hidden />
            {t("task.dueDate", { date: dueLabel })}
          </span>
        )}
      </div>

      <h3 className="min-w-0 break-words font-medium leading-snug">
        {task.title}
      </h3>

      {task.description && (
        <p className="line-clamp-2 break-words text-xs leading-relaxed text-muted-foreground">
          {task.description}
        </p>
      )}

      {hasFooter && (
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border/60 pt-2">
          {task.tag && (
            <span className="inline-flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
              <span
                className="size-2.5 shrink-0 rounded-full bg-muted-foreground/40"
                style={
                  task.tag.color ? { backgroundColor: task.tag.color } : undefined
                }
                aria-hidden
              />
              <span className="truncate">{task.tag.name}</span>
            </span>
          )}

          {assignees.map((assignment) => (
            <span
              key={assignment.userId}
              className="inline-flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground"
              title={`${assignment.name} · ${t(KIND_KEYS[assignment.kind])}`}
            >
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-[10px] font-medium text-secondary-foreground">
                {initials(assignment.name)}
              </span>
              <span className="truncate">{assignment.name}</span>
            </span>
          ))}

          {task.suggestedBranch && (
            <code className="inline-flex max-w-full items-center gap-1 truncate rounded-md bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground">
              <GitBranch size={12} aria-hidden />
              {task.suggestedBranch}
            </code>
          )}
        </div>
      )}
    </article>
  );
}
