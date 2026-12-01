"use client";

import { useTranslations } from "next-intl";

import { useGetOrganizations } from "@/entities/organization/model";
import { useOrganizationSelection } from "@/features/organization/model";
import type { CurrentUser } from "@/entities/user/api";
import { Building2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getOrganizationPath, ROUTES } from "@/shared/config";
import { AuthenticatedContent } from "@/features/auth/ui";
import { Button, PageLoadError, PageLoading, PageSection, PageTitle } from "@/shared/ui";

export function OrganizationSelectionPage() {
  return (
    <AuthenticatedContent>
      {(user) => <OrganizationSelection user={user} />}
    </AuthenticatedContent>
  );
}

function OrganizationSelection({ user }: { user: CurrentUser }) {
  const t = useTranslations();
  const organizations = useGetOrganizations(user.id, { enabled: false });
  const selection = useOrganizationSelection(user.id, organizations);
  const router = useRouter();
  const items = organizations.data?.pages.flatMap((page) => page.items) ?? [];
  let destination: string | null = null;
  if (organizations.isSuccess && !selection.failed && !selection.pending) {
    if (!items.length) destination = ROUTES.WELCOME;
    else if (selection.organization)
      destination = getOrganizationPath(selection.organization.id);
  }
  useEffect(() => {
    if (destination) router.replace(destination);
  }, [router, destination]);
  if (organizations.isError || selection.failed)
    return (
      <PageLoadError
        retry={
          selection.failed
            ? selection.retry
            : () => void organizations.refetch()
        }
      >
        {t("organization.yourOrganizationsAreStillThere")}
      </PageLoadError>
    );
  if (organizations.isPending || selection.pending || destination)
    return <PageLoading />;
  return (
    <PageSection>
      <PageTitle>{t("organization.chooseAnOrganization")}</PageTitle>
      <div className="mt-6 grid gap-2">
        {items.map((org) => (
          <Link
            className="flex min-w-0 flex-col gap-4 rounded-2xl border p-6 transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
            key={org.id}
            href={getOrganizationPath(org.id)}
          >
            <span className="flex items-center gap-3">
              <Building2 size={18} aria-hidden />
              {org.name}
            </span>
          </Link>
        ))}
      </div>
      {organizations.hasNextPage && (
        <Button
          className="mt-4"
          variant="ghost"
          disabled={organizations.isFetching}
          onClick={() => void organizations.fetchNextPage()}
        >
          {t("organization.moreOrganizations")}
        </Button>
      )}
    </PageSection>
  );
}
