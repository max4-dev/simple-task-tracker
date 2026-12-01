"use client";

import { useQuery } from "@tanstack/react-query";
import { projectQuery } from "../../api";
import { projectKeys } from "../keys/project.keys";

export const useGetProjectStatuses = (
  viewer: string,
  orgId: string,
  projectId: string,
) =>
  useQuery({
    queryKey: projectKeys.statuses(viewer, orgId, projectId),
    queryFn: ({ signal }) => projectQuery.getStatuses(orgId, projectId, signal),
    staleTime: 0,
  });
