export const organizationKeys = {
  list: (userId: string) => ["organizations", userId] as const,
  detail: (userId: string, id: string) => ["organization", userId, id] as const,
  members: (viewer: string, orgId: string) =>
    ["organization-members", viewer, orgId] as const,
  roles: (viewer: string, orgId: string) =>
    ["organization-roles", viewer, orgId] as const,
};
