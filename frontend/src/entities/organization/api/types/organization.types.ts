import type { CursorPage } from "@/shared/api";

export type Organization = {
  id: string;
  name: string;
  slug: string;
  ownerUserId: string;
  myRole: { name: string; isSystem: boolean } | null;
};
export type OrganizationPage = CursorPage<Organization>;
export type CreateOrganizationPayload = { name: string; slug: string };

export type OrganizationMember = {
  userId: string;
  name: string;
  email: string;
};
export type OrganizationRole = { id: string; name: string };
