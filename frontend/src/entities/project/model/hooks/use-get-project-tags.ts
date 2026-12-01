"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getCursorQueryOptions } from "@/shared/api";
import { projectQuery } from "../../api";
import { projectKeys } from "../keys/project.keys";

export const useGetProjectTags = (
  viewer: string,
  orgId: string,
  projectId: string,
) =>
  useInfiniteQuery(
    getCursorQueryOptions(projectKeys.tags(viewer, orgId, projectId), (page) =>
      projectQuery.getTags(orgId, projectId, page),
    ),
  );
