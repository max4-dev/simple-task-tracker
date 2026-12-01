"use client";

import { useQuery } from "@tanstack/react-query";
import { organizationQuery } from "../../api";
import { organizationKeys } from "../keys/organization.keys";

export const useGetOrganization = (
  viewer: string,
  orgId: string,
  { enabled = true } = {},
) =>
  useQuery({
    queryKey: organizationKeys.detail(viewer, orgId),
    queryFn: ({ signal }) => organizationQuery.getById(orgId, signal),
    enabled,
    staleTime: 0,
    retry: false,
  });
