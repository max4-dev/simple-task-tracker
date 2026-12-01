export function resolveEntryId(
  items: readonly { id: string }[],
  hasMore: boolean,
  preferred: string | null,
) {
  if (preferred && (hasMore || items.some((item) => item.id === preferred)))
    return preferred;
  return !hasMore && items.length === 1 ? items[0].id : null;
}
