import { API_ROUTES } from "@/shared/config";

const getProjectsPath = (orgId: string) =>
  `${API_ROUTES.ORGANIZATIONS}/${encodeURIComponent(orgId)}/projects`;

const getProjectPath = (orgId: string, projectId: string) =>
  `${getProjectsPath(orgId)}/${encodeURIComponent(projectId)}`;

const getMembersPath = (orgId: string, projectId: string) =>
  `${getProjectPath(orgId, projectId)}/members`;

const getMemberPath = (orgId: string, projectId: string, userId: string) =>
  `${getMembersPath(orgId, projectId)}/${encodeURIComponent(userId)}`;

const getTagsPath = (orgId: string, projectId: string) =>
  `${getProjectPath(orgId, projectId)}/tags`;

const getStatusesPath = (orgId: string, projectId: string) =>
  `${getProjectPath(orgId, projectId)}/statuses`;

export const projectApi = {
  all: getProjectsPath,
  byId: getProjectPath,
  archive: (orgId: string, projectId: string) =>
    `${getProjectPath(orgId, projectId)}/archive`,
  restore: (orgId: string, projectId: string) =>
    `${getProjectPath(orgId, projectId)}/restore`,
  leave: (orgId: string, projectId: string) =>
    `${getProjectPath(orgId, projectId)}/leave`,
  members: getMembersPath,
  member: getMemberPath,
  memberRole: (orgId: string, projectId: string, userId: string) =>
    `${getMemberPath(orgId, projectId, userId)}/role`,
  tags: getTagsPath,
  tag: (orgId: string, projectId: string, tagId: string) =>
    `${getTagsPath(orgId, projectId)}/${encodeURIComponent(tagId)}`,
  statuses: getStatusesPath,
  status: (orgId: string, projectId: string, statusId: string) =>
    `${getStatusesPath(orgId, projectId)}/${encodeURIComponent(statusId)}`,
};
