import type { StatusCategory } from "../../api";

export const STATUS_CATEGORIES = {
  BACKLOG: "project.backlog",
  TODO: "project.toDo",
  IN_PROGRESS: "project.inProgress",
  REVIEW: "project.inReview",
  DONE: "project.done",
  CANCELED: "project.canceled",
} as const satisfies Record<StatusCategory, string>;
