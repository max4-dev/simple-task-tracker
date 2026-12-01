import { queryOptions } from "@tanstack/react-query";
import { boardQuery } from "../../api";

export function getColumnOrderOptions(
  viewer: string,
  orgId: string,
  projectId: string,
) {
  return queryOptions({
    queryKey: ["board-order", viewer, orgId, projectId],
    queryFn: ({ signal }) =>
      boardQuery.getColumnOrder(orgId, projectId, signal),
    staleTime: 0,
  });
}
