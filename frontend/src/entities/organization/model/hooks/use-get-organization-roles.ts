"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getCursorQueryOptions } from "@/shared/api";
import { organizationQuery } from "../../api";
import { organizationKeys } from "../keys/organization.keys";

export const useGetOrganizationRoles = (viewer: string, orgId: string) =>
  useInfiniteQuery(
    getCursorQueryOptions(organizationKeys.roles(viewer, orgId), (page) =>
      organizationQuery.getRoles(orgId, page),
    ),
  );
