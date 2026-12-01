import type { Organization } from "@/entities/organization/api";
import type { useGetOrganizations } from "@/entities/organization/model";

export type OrganizationSwitcherProps = {
  active: Organization | null;
  organizations: ReturnType<typeof useGetOrganizations>;
  onNavigate?: () => void;
};
