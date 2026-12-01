import type { ComponentPropsWithoutRef } from "react";
import type { Project } from "@/entities/project/api";

export type ProjectLifecycleProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  viewer: string;
  project: Project;
  owner: boolean;
};
