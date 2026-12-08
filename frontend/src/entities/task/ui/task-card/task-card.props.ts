import type { ComponentPropsWithoutRef } from "react";

export type TaskCardAssignmentKind = "RESPONSIBLE" | "ASSIGNEE" | "REVIEWER";

export type TaskCardAssignment = {
  userId: string;
  kind: TaskCardAssignmentKind;
  name: string;
};

export type TaskCardTag = {
  name: string;
  color?: string;
};

export type TaskCardTask = {
  key: string;
  title: string;
  description?: string | null;
  tag?: TaskCardTag | null;
  assignments?: TaskCardAssignment[] | null;
  dueAt?: string | null;
  suggestedBranch?: string | null;
};

export type TaskCardProps = Omit<ComponentPropsWithoutRef<"article">, "title"> & {
  task: TaskCardTask;
};
