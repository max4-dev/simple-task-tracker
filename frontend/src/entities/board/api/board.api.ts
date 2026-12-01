import { API_ROUTES } from "@/shared/config";

const getBoardPath = (orgId: string, projectId: string) =>
  `${API_ROUTES.ORGANIZATIONS}/${encodeURIComponent(orgId)}/projects/${encodeURIComponent(projectId)}/board`;

export const boardApi = {
  byProject: getBoardPath,
  columnOrder: (orgId: string, projectId: string) =>
    `${getBoardPath(orgId, projectId)}/columns/order`,
};
