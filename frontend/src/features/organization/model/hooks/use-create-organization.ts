"use client";

import { useMutation, useQueryClient, type InfiniteData } from "@tanstack/react-query";
import { organizationQuery, type OrganizationPage } from "@/entities/organization/api";
import { organizationKeys } from "@/entities/organization/model";

export function useCreateOrganization(viewer: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: organizationQuery.create,
    onSuccess: async (organization) => {
      const queryKey = organizationKeys.list(viewer);
      await queryClient.cancelQueries({ queryKey });
      // Make the new membership visible before leaving the empty-state screen.
      queryClient.setQueryData<InfiniteData<OrganizationPage>>(
        queryKey,
        (previous) => ({
          pages: previous?.pages.length
            ? previous.pages.map((page, index) =>
                index === 0
                  ? { ...page, items: [organization, ...page.items] }
                  : page,
              )
            : [{ items: [organization], nextCursor: null }],
          pageParams: previous?.pageParams ?? [undefined],
        }),
      );
      void queryClient.invalidateQueries({ queryKey });
    },
  });
}
