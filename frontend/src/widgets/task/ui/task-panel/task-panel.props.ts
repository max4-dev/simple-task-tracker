import type { RefObject } from "react";

export type TaskPanelProps = {
  taskId: string | null;
  taskPath: string;
  pageHref: string;
  trigger: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
};
