import { API_ROUTES } from "@/shared/config";

const getOrganizationPath = (orgId: string) =>
  `${API_ROUTES.ORGANIZATIONS}/${encodeURIComponent(orgId)}`;

export const organizationApi = {
  all: API_ROUTES.ORGANIZATIONS,
  byId: getOrganizationPath,
  members: (orgId: string) => `${getOrganizationPath(orgId)}/members`,
  roles: (orgId: string) => `${getOrganizationPath(orgId)}/roles`,
};
