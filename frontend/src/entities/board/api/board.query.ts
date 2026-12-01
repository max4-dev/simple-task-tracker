import { authenticatedApiClient } from "@/shared/api";
import { boardApi } from "./board.api";
import type { BoardColumnPage, BoardColumnOrder } from "./types/board.types";

export const boardQuery = {
  async getColumnOrder(
    orgId: string,
    projectId: string,
    signal?: AbortSignal,
  ): Promise<BoardColumnOrder> {
    const path = boardApi.byProject(orgId, projectId);
    const statusIds: string[] = [];
    let cursor: string | null = null;
    let revision: number | undefined;
    do {
      const page: BoardColumnPage = await authenticatedApiClient
        .get(path, {
          signal,
          searchParams: {
            columnLimit: 50,
            cardLimit: 1,
            ...(cursor ? { afterColumn: cursor } : {}),
          },
        })
        .json<BoardColumnPage>();
      if (revision !== undefined && revision !== page.boardRevision)
        throw new Error("project.columnOrderChanged");
      revision = page.boardRevision;
      statusIds.push(...page.columns.map((column) => column.id));
      cursor = page.nextColumnCursor;
    } while (cursor);
    return { revision, statusIds };
  },
  reorderColumns: (
    orgId: string,
    projectId: string,
    expectedBoardRevision: number,
    statusIds: string[],
  ) =>
    authenticatedApiClient.put(boardApi.columnOrder(orgId, projectId), {
      json: { expectedBoardRevision, statusIds },
    }),
};
