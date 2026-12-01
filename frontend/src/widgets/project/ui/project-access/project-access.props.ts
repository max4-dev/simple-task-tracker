import type { ReactNode } from "react";
import type { Organization } from "@/entities/organization/api";
import type { Project } from "@/entities/project/api";
import type { CurrentUser } from "@/entities/user/api";

export type ProjectAccessProps = {
  orgId: string;
  projectId: string;
  children: (data: { user: CurrentUser; organization: Organization; project: Project }) => ReactNode;
};
