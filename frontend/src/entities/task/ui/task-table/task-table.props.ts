import type { ComponentPropsWithoutRef } from "react";

import type { TaskCardTask } from "../task-card/task-card.props";

export type TaskTableProps = Omit<ComponentPropsWithoutRef<"table">, "children"> & {
  tasks: TaskCardTask[];
};
