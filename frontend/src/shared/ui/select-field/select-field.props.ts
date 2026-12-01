import type { ComponentPropsWithoutRef } from "react";

type SelectOption = {
  value: string;
  label: string;
  lang?: string;
};

export type SelectFieldProps = Omit<ComponentPropsWithoutRef<"div">, "children" | "defaultValue"> & {
  label: string;
  items: SelectOption[];
  name?: string;
  controlId?: string;
  triggerClassName?: string;
  placeholder?: string;
  required?: boolean;
  value?: string | null;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};
