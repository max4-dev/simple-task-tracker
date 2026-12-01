"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getCursorQueryOptions } from "@/shared/api";
import { organizationQuery } from "../../api";
import { organizationKeys } from "../keys/organization.keys";

export const useGetOrganizationMembers = (viewer: string, orgId: string) =>
  useInfiniteQuery(
    getCursorQueryOptions(organizationKeys.members(viewer, orgId), (page) =>
      organizationQuery.getMembers(orgId, page),
    ),
  );
