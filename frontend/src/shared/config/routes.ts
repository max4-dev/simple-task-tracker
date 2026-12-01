export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  WELCOME: "/welcome",
  WAITING: "/waiting",
  PROFILE: "/profile",
  SETTINGS: "/settings",
  ORGANIZATIONS: "/organizations",
  CREATE_ORGANIZATION: "/organizations/new",
} as const;

export const API_ROUTES = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    REFRESH_TOKEN: "/auth/refresh-token",
    LOGOUT: "/auth/logout",
    ME: "/auth/me",
  },
  ORGANIZATIONS: "/organizations",
  USERS: {
    PROFILE: "/users/profile",
    PASSWORD: "/users/password",
  },
} as const;

export function getOrganizationPath(
  id: string,
  section?: "projects" | "archive" | "about",
) {
  return `${ROUTES.ORGANIZATIONS}/${encodeURIComponent(id)}${section ? `?section=${section}` : ""}`;
}

export function getProjectPath(orgId: string, projectId: string) {
  return `${getOrganizationPath(orgId)}/projects/${encodeURIComponent(projectId)}`;
}

export function getWorkspaceReturnPath(value: string | null) {
  if (value === ROUTES.SETTINGS) return ROUTES.SETTINGS;
  if (
    !value ||
    !/^\/organizations\/[a-z0-9-]+(?:\/projects\/[a-z0-9-]+(?:\/tasks\/[a-z0-9-]+)?)?(?:\?[^#\\]*)?$/i.test(
      value,
    )
  )
    return ROUTES.HOME;
  return value;
}
export function getProjectSectionPath(
  orgId: string,
  projectId: string,
  search = "",
  section?: "members" | "settings",
) {
  const params = new URLSearchParams(search);
  params.delete("section");
  params.delete("task");
  if (section) params.set("section", section);
  return getProjectPath(orgId, projectId) + (params.size ? "?" + params : "");
}
