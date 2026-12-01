export function moveStatus(ids: string[], index: number, direction: -1 | 1) {
  const target = index + direction;
  if (index < 0 || index >= ids.length || target < 0 || target >= ids.length)
    return ids;
  const next = [...ids];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}
