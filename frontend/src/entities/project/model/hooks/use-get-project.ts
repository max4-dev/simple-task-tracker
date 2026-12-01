"use client";

import { useQuery } from "@tanstack/react-query";
import { projectQuery } from "../../api";
import { projectKeys } from "../keys/project.keys";

export const useGetProject = (
  viewer: string,
  orgId: string,
  projectId: string,
  { enabled = true } = {},
) =>
  useQuery({
    queryKey: projectKeys.detail(viewer, orgId, projectId),
    queryFn: ({ signal }) => projectQuery.getById(orgId, projectId, signal),
    enabled,
    staleTime: 0,
  });
