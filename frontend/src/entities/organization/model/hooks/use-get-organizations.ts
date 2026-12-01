"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getCursorQueryOptions } from "@/shared/api";
import { organizationQuery } from "../../api";
import { organizationKeys } from "../keys/organization.keys";

export const useGetOrganizations = (viewer: string, { enabled = true } = {}) =>
  useInfiniteQuery({
    ...getCursorQueryOptions(
      organizationKeys.list(viewer),
      organizationQuery.getAll,
    ),
    enabled,
    refetchOnWindowFocus: "always",
    refetchInterval: 30_000,
  });
