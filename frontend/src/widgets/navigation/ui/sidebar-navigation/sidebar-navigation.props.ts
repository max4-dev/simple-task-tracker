import type { ComponentPropsWithoutRef } from "react";
import type { useGetOrganizations } from "@/entities/organization/model";
import type { useOrganizationSelection } from "@/features/organization/model";

export type SidebarNavigationProps = Omit<ComponentPropsWithoutRef<"nav">, "children"> & {
  viewer: string;
  organizations: ReturnType<typeof useGetOrganizations>;
  selection: ReturnType<typeof useOrganizationSelection>;
  onNavigate?: () => void;
};
