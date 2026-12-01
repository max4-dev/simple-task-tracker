import {
  authenticatedApiClient,
  getCursorPage,
  type CursorPageParams,
} from "@/shared/api";
import { projectApi } from "./project.api";
import type {
  Project,
  ProjectFields,
  ProjectMember,
  ProjectState,
  ProjectStatus,
  ProjectTag,
  StatusFields,
  TagFields,
} from "./types/project.types";

export const projectQuery = {
  getAll: (orgId: string, state: ProjectState, page: CursorPageParams) =>
    getCursorPage<Project>(projectApi.all(orgId), page, { state }),
  getById: (orgId: string, projectId: string, signal?: AbortSignal) =>
    authenticatedApiClient
      .get(projectApi.byId(orgId, projectId), { signal })
      .json<Project>(),
  create: (orgId: string, fields: ProjectFields) =>
    authenticatedApiClient
      .post(projectApi.all(orgId), { json: fields })
      .json<Project>(),
  update: (orgId: string, projectId: string, fields: Partial<ProjectFields>) =>
    authenticatedApiClient
      .patch(projectApi.byId(orgId, projectId), { json: fields })
      .json<Project>(),
  archive: (orgId: string, projectId: string) =>
    authenticatedApiClient
      .post(projectApi.archive(orgId, projectId))
      .json<Project>(),
  restore: (orgId: string, projectId: string) =>
    authenticatedApiClient
      .post(projectApi.restore(orgId, projectId))
      .json<Project>(),
  leave: (orgId: string, projectId: string) =>
    authenticatedApiClient.post(projectApi.leave(orgId, projectId)),
  remove: (orgId: string, projectId: string, password: string) =>
    authenticatedApiClient.delete(projectApi.byId(orgId, projectId), {
      json: { password },
    }),

  getMembers: (orgId: string, projectId: string, page: CursorPageParams) =>
    getCursorPage<ProjectMember>(projectApi.members(orgId, projectId), page),
  addMember: (
    orgId: string,
    projectId: string,
    userId: string,
    roleId: string | null,
  ) =>
    authenticatedApiClient.post(projectApi.members(orgId, projectId), {
      json: { userId, roleId },
    }),
  changeRole: (
    orgId: string,
    projectId: string,
    userId: string,
    roleId: string | null,
  ) =>
    authenticatedApiClient.patch(
      projectApi.memberRole(orgId, projectId, userId),
      { json: { roleId } },
    ),
  removeMember: (orgId: string, projectId: string, userId: string) =>
    authenticatedApiClient.delete(projectApi.member(orgId, projectId, userId)),

  getTags: (orgId: string, projectId: string, page: CursorPageParams) =>
    getCursorPage<ProjectTag>(projectApi.tags(orgId, projectId), page),
  saveTag: (
    orgId: string,
    projectId: string,
    tagId: string | undefined,
    fields: TagFields,
  ) =>
    tagId
      ? authenticatedApiClient.patch(projectApi.tag(orgId, projectId, tagId), {
          json: fields,
        })
      : authenticatedApiClient.post(projectApi.tags(orgId, projectId), {
          json: fields,
        }),
  removeTag: (orgId: string, projectId: string, tagId: string) =>
    authenticatedApiClient.delete(projectApi.tag(orgId, projectId, tagId)),

  getStatuses: (orgId: string, projectId: string, signal?: AbortSignal) =>
    authenticatedApiClient
      .get(projectApi.statuses(orgId, projectId), { signal })
      .json<ProjectStatus[]>(),
  saveStatus: (
    orgId: string,
    projectId: string,
    statusId: string | undefined,
    fields: StatusFields,
  ) =>
    statusId
      ? authenticatedApiClient.patch(
          projectApi.status(orgId, projectId, statusId),
          { json: fields },
        )
      : authenticatedApiClient.post(projectApi.statuses(orgId, projectId), {
          json: fields,
        }),
  removeStatus: (
    orgId: string,
    projectId: string,
    statusId: string,
    replacementStatusId?: string,
  ) =>
    authenticatedApiClient.delete(
      projectApi.status(orgId, projectId, statusId),
      { json: { replacementStatusId } },
    ),
};
