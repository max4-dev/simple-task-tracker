import type { ComponentPropsWithoutRef } from "react";

export type CreateOrganizationFormProps = Omit<
  ComponentPropsWithoutRef<"form">,
  "onSubmit" | "children"
> & {
  userId: string;
  cancelHref: string;
};
