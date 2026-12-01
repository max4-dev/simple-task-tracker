"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getCursorQueryOptions } from "@/shared/api";
import { projectQuery } from "../../api";
import { projectKeys } from "../keys/project.keys";

export const useGetProjectMembers = (
  viewer: string,
  orgId: string,
  projectId: string,
) =>
  useInfiniteQuery(
    getCursorQueryOptions(
      projectKeys.members(viewer, orgId, projectId),
      (page) => projectQuery.getMembers(orgId, projectId, page),
    ),
  );
