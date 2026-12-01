import { infiniteQueryOptions } from "@tanstack/react-query";
import { authenticatedApiClient } from "./clients/authenticated.client.ts";

import type { CursorPage, CursorPageParams } from "./types/cursor-page.types.ts";

export function getCursorPage<T>(
  path: string,
  { after, signal }: CursorPageParams,
  filters: Record<string, string | number> = {},
) {
  return authenticatedApiClient
    .get(path, {
      signal,
      searchParams: { limit: 30, ...filters, ...(after ? { after } : {}) },
    })
    .json<CursorPage<T>>();
}

export function getCursorQueryOptions<T>(
  queryKey: readonly string[],
  getPage: (params: CursorPageParams) => Promise<CursorPage<T>>,
) {
  return infiniteQueryOptions({
    queryKey,
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam, signal }) => getPage({ after: pageParam, signal }),
    getNextPageParam: (page) => page.nextCursor ?? undefined,
    staleTime: 0,
    retry: false,
  });
}
