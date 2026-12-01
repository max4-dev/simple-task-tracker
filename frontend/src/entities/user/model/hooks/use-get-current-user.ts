"use client";

import { useQuery } from "@tanstack/react-query";
import { userQuery } from "../../api";

export const useGetCurrentUser = (identity: number, { enabled = true } = {}) =>
  useQuery({
    queryKey: ["current-user", String(identity)],
    queryFn: ({ signal }) => userQuery.getCurrentUser(signal),
    enabled,
    staleTime: 0,
    retry: false,
    refetchInterval: 60_000,
  });
