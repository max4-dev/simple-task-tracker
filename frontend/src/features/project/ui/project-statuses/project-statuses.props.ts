import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { Project, ProjectStatus } from "@/entities/project/api";

export type ProjectStatusesProps = Omit<ComponentPropsWithoutRef<"section">, "children"> & {
  renderColumn: (status: ProjectStatus, index: number) => ReactNode;
  viewer: string;
  project: Project;
};
