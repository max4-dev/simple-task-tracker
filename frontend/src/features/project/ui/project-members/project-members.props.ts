import type { ComponentPropsWithoutRef } from "react";
import type { Project } from "@/entities/project/api";

export type ProjectMembersProps = Omit<ComponentPropsWithoutRef<"section">, "children"> & {
  viewer: string;
  project: Project;
  ownerId: string;
};
