export type BoardColumnPage = {
  boardRevision: number;
  columns: { id: string }[];
  nextColumnCursor: string | null;
};

export type BoardColumnOrder = {
  revision: number;
  statusIds: string[];
};
