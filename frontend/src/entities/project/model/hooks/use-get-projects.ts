"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getCursorQueryOptions } from "@/shared/api";
import { projectQuery, type ProjectState } from "../../api";
import { projectKeys } from "../keys/project.keys";

export const useGetProjects = (
  viewer: string,
  orgId: string,
  state: ProjectState = "active",
) =>
  useInfiniteQuery(
    getCursorQueryOptions(
      [...projectKeys.lists(viewer, orgId), state],
      (page) => projectQuery.getAll(orgId, state, page),
    ),
  );
