import type { ComponentPropsWithoutRef } from "react";
import type { Project } from "@/entities/project/api";

export type ProjectTagsProps = Omit<ComponentPropsWithoutRef<"section">, "children"> & {
  viewer: string;
  project: Project;
};
