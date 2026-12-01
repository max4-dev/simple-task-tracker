import type { ProjectFields } from "@/entities/project/api";

export function getChangedProjectFields(before: ProjectFields, after: ProjectFields) {
  const changes: Partial<ProjectFields> = {};
  if (after.name !== before.name) changes.name = after.name;
  if (after.slug !== before.slug) changes.slug = after.slug;
  if (after.description !== before.description)
    changes.description = after.description;
  if (after.taskPrefix !== before.taskPrefix)
    changes.taskPrefix = after.taskPrefix;
  return changes;
}
