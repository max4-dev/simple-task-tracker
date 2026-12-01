export type CursorPage<T> = { items: T[]; nextCursor: string | null };
export type CursorPageParams = { after?: string; signal: AbortSignal };
