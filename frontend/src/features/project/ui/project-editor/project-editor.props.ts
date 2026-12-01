import type { ComponentPropsWithoutRef } from "react";
import type { Project } from "@/entities/project/api";

export type ProjectEditorProps = Omit<ComponentPropsWithoutRef<"form">, "children" | "onSubmit" | "title"> & {
  viewer: string;
  orgId: string;
  project?: Project;
  compact?: boolean;
  onCreated?: () => void;
};
