import type { ComponentProps } from "react";
import type { Input } from "@/shared/ui";

export type AuthFieldProps = Omit<ComponentProps<typeof Input>, "id" | "children"> & {
  id: string;
  label: string;
  error?: string;
};
