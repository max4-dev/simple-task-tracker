import { useLocale, useTranslations } from "next-intl";

import { initials } from "@/shared/lib";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui";
import type {
  TaskCardAssignment,
  TaskCardAssignmentKind,
} from "../task-card/task-card.props";
import type { TaskTableProps } from "./task-table.props";

const KIND_LABELS: Record<TaskCardAssignmentKind, string> = {
  RESPONSIBLE: "task.responsible",
  ASSIGNEE: "task.assignee",
  REVIEWER: "task.reviewer",
};

function EmptyCell() {
  return <span className="text-muted-foreground">—</span>;
}

function Assignee({
  assignment,
  kindLabel,
}: {
  assignment: TaskCardAssignment;
  kindLabel: string;
}) {
  return (
    <span
      className="inline-flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground"
      title={`${assignment.name} · ${kindLabel}`}
    >
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-[10px] font-medium text-secondary-foreground">
        {initials(assignment.name)}
      </span>
      <span className="truncate">{assignment.name}</span>
    </span>
  );
}

export function TaskTable({ tasks, className, ...props }: TaskTableProps) {
  const t = useTranslations();
  const locale = useLocale();
  const due = (value: string) =>
    new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
    }).format(new Date(value));

  return (
    <Table className={className} {...props}>
      <TableHeader>
        <TableRow>
          <TableHead className="w-20">{t("task.id")}</TableHead>
          <TableHead>{t("task.name")}</TableHead>
          <TableHead className="w-28">{t("task.tag")}</TableHead>
          <TableHead className="w-64">{t("task.assignees")}</TableHead>
          <TableHead className="w-24">{t("task.due")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map((task) => (
          <TableRow key={task.key}>
            <TableCell>
              <span className="font-mono text-xs tracking-tight text-muted-foreground">
                {task.key}
              </span>
            </TableCell>
            <TableCell className="whitespace-normal">
              <span className="block break-words font-medium">
                {task.title}
              </span>
              {task.description && (
                <span className="mt-0.5 block break-words text-xs text-muted-foreground">
                  {task.description}
                </span>
              )}
            </TableCell>
            <TableCell>
              {task.tag ? (
                <span className="inline-flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
                  <span
                    className="size-2.5 shrink-0 rounded-full bg-muted-foreground/40"
                    style={
                      task.tag.color
                        ? { backgroundColor: task.tag.color }
                        : undefined
                    }
                    aria-hidden
                  />
                  <span className="truncate">{task.tag.name}</span>
                </span>
              ) : (
                <EmptyCell />
              )}
            </TableCell>
            <TableCell>
              {task.assignments?.length ? (
                <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
                  {task.assignments.map((assignment) => (
                    <Assignee
                      key={assignment.userId}
                      assignment={assignment}
                      kindLabel={t(KIND_LABELS[assignment.kind])}
                    />
                  ))}
                </span>
              ) : (
                <EmptyCell />
              )}
            </TableCell>
            <TableCell>
              {task.dueAt ? (
                <span className="text-xs text-muted-foreground">
                  {due(task.dueAt)}
                </span>
              ) : (
                <EmptyCell />
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
