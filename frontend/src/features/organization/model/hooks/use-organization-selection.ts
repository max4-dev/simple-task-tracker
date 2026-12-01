"use client";

import { useParams } from "next/navigation";
import { isResourceUnavailable } from "@/shared/api";
import { useEffect } from "react";
import {
  getLastOrganization,
  rememberOrganization,
  useGetOrganization,
  type useGetOrganizations,
} from "@/entities/organization/model";
import { resolveEntryId } from "@/shared/lib";

export function useOrganizationSelection(
  viewer: string,
  organizations: ReturnType<typeof useGetOrganizations>,
) {
  const routeId = useParams<{ id?: string }>()?.id;
  const items = organizations.data?.pages.flatMap((page) => page.items) ?? [];
  const candidate =
    routeId ??
    resolveEntryId(
      items,
      organizations.hasNextPage,
      getLastOrganization(viewer),
    );
  const listed = items.find((org) => org.id === candidate);
  const lookup = useGetOrganization(viewer, candidate ?? "", {
    enabled: !!candidate && !listed,
  });
  const selected =
    listed ?? (candidate && lookup.isSuccess ? lookup.data : undefined);
  const denied = isResourceUnavailable(lookup.error);
  useEffect(() => {
    if (selected) rememberOrganization(viewer, selected.id);
  }, [viewer, selected]);
  return {
    organization: selected || null,
    pending: !!candidate && !listed && lookup.isPending,
    failed: !!candidate && !listed && lookup.isError && !denied,
    retry: () => void lookup.refetch(),
  };
}
