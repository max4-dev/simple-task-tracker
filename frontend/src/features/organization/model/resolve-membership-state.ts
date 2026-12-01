type MembershipState = {
  status: "pending" | "error" | "success";
  hasOrganizations: boolean;
};

// An unavailable membership list must never be treated as an empty list.
export function resolveMembershipState({
  status,
  hasOrganizations,
}: MembershipState) {
  if (status !== "success") return status;
  return hasOrganizations ? "member" : "onboarding";
}
