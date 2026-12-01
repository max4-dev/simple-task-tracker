"use client";

import { useGetCurrentUser } from "@/entities/user/model";
import { useSessionIdentity } from "@/shared/api";
import type { AuthenticatedContentProps } from "./authenticated-content.props";

export function AuthenticatedContent({ children }: AuthenticatedContentProps) {
  // The shell owns the request and redirects. Route slots only observe its cache.
  const identity = useSessionIdentity();
  const profile = useGetCurrentUser(identity, { enabled: false });
  if (!profile.isSuccess) return null;
  return typeof children === "function" ? children(profile.data) : children;
}
