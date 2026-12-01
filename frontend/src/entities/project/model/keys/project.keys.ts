export const projectKeys = {
  lists: (viewer: string, orgId: string) =>
    ["projects", viewer, orgId] as const,
  detail: (viewer: string, orgId: string, id: string) =>
    ["project", viewer, orgId, id] as const,
  members: (viewer: string, orgId: string, projectId: string) =>
    [...projectKeys.detail(viewer, orgId, projectId), "members"] as const,
  tags: (viewer: string, orgId: string, projectId: string) =>
    [...projectKeys.detail(viewer, orgId, projectId), "tags"] as const,
  statuses: (viewer: string, orgId: string, projectId: string) =>
    [...projectKeys.detail(viewer, orgId, projectId), "statuses"] as const,
};
