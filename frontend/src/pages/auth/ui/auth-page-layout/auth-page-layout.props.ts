import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type AuthPageLayoutProps = Omit<ComponentPropsWithoutRef<"main">, "title" | "children"> & {
  titleId: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  children: ReactNode;
  accountPrompt: string;
  accountHref: string;
  accountLink: string;
};
