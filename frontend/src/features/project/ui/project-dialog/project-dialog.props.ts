import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { ButtonProps } from "@/shared/ui";

export type ProjectDialogProps = Omit<ComponentPropsWithoutRef<"form">, "title" | "onSubmit"> & {
  title: string;
  description?: string;
  trigger?: ReactNode;
  triggerLabel?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  submitLabel: string;
  variant?: ButtonProps["variant"];
  disabled?: boolean;
  destructive?: boolean;
  onOpen?: () => void;
  onSubmit: (data: FormData) => Promise<void>;
};
