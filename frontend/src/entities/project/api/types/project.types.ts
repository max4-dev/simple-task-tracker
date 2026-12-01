export type ProjectFields = {
  name: string;
  slug: string;
  taskPrefix: string;
  description: string | null;
};

export type Project = ProjectFields & {
  id: string;
  organizationId: string;
  archivedAt: string | null;
  lastTaskNumber: number;
  createdAt: string;
  updatedAt: string;
};

export type ProjectMember = {
  userId: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  projectRoleId: string | null;
  role: { name: string } | null;
  roleSource: "owner" | "organization" | "project" | "none";
  joinedAt: string;
};

export type StatusCategory =
  "BACKLOG" | "TODO" | "IN_PROGRESS" | "REVIEW" | "DONE" | "CANCELED";

export type StatusFields = {
  name: string;
  category: StatusCategory;
  color: string;
};
export type ProjectStatus = StatusFields & {
  defaultNameKey: StatusCategory | null;
  id: string;
  projectId: string;
  position: number;
};
export type TagFields = { name: string; branchPrefix: string; color: string };
export type ProjectTag = TagFields & { id: string; projectId: string };
export type ProjectState = "active" | "archived";
