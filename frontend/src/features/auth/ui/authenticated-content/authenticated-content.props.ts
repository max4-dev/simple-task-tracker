import type { ReactNode } from "react";
import type { CurrentUser } from "@/entities/user/api";

export type AuthenticatedContentProps = {
  children: ReactNode | ((user: CurrentUser) => ReactNode);
};
