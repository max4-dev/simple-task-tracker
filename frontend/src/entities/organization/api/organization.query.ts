import {
  authenticatedApiClient,
  getCursorPage,
  type CursorPageParams,
} from "@/shared/api";
import { organizationApi } from "./organization.api";
import type {
  CreateOrganizationPayload,
  Organization,
  OrganizationMember,
  OrganizationRole,
} from "./types/organization.types";

export const organizationQuery = {
  getAll: (page: CursorPageParams) =>
    getCursorPage<Organization>(organizationApi.all, page, { limit: 20 }),
  getById: (id: string, signal?: AbortSignal) =>
    authenticatedApiClient
      .get(organizationApi.byId(id), { signal })
      .json<Organization>(),
  create: (payload: CreateOrganizationPayload) =>
    authenticatedApiClient
      .post(organizationApi.all, { json: payload })
      .json<Organization>(),
  getMembers: (orgId: string, page: CursorPageParams) =>
    getCursorPage<OrganizationMember>(organizationApi.members(orgId), page),
  getRoles: (orgId: string, page: CursorPageParams) =>
    getCursorPage<OrganizationRole>(organizationApi.roles(orgId), page),
};
