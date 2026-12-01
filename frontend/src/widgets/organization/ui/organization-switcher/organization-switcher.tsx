"use client";

import { useTranslations } from "next-intl";

import { Check, ChevronsUpDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { getOrganizationPath, ROUTES } from "@/shared/config";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger, Logo } from "@/shared/ui";
import type { OrganizationSwitcherProps } from "./organization-switcher.props";
import styles from "./organization-switcher.module.css";

export function OrganizationSwitcher({ active, organizations, onNavigate }: OrganizationSwitcherProps) {
  const t = useTranslations();
  const router = useRouter();
  const items = organizations.data?.pages.flatMap((page) => page.items) ?? [];
  const choices =
    active && !items.some((org) => org.id === active.id)
      ? [...items, active]
      : items;
  function navigate(href: string) {
    onNavigate?.();
    router.push(href);
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={styles.switcher}
        aria-label={t("organization.chooseOrganization", { name: active?.name ?? t("organization.organizations") })}
      >
        <Logo size={23} />
        <span>{active?.name ?? t("organization.organizations")}</span>
        <ChevronsUpDown size={15} aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="max-w-[min(21rem,90vw)]">
        {choices.map((org) => (
          <DropdownMenuItem
            key={org.id}
            onClick={() => navigate(getOrganizationPath(org.id))}
          >
            <span className="min-w-0 flex-1 truncate">{org.name}</span>
            {org.id === active?.id && <Check aria-hidden />}
          </DropdownMenuItem>
        ))}
        {organizations.hasNextPage && (
          <DropdownMenuItem
            closeOnClick={false}
            disabled={organizations.isFetching}
            onClick={() => void organizations.fetchNextPage()}
          >
            {t("organization.moreOrganizations")}
          </DropdownMenuItem>
        )}
        {organizations.isError && (
          <DropdownMenuItem
            closeOnClick={false}
            onClick={() => void organizations.refetch()}
          >
            {t("common.retryLoading")}
          </DropdownMenuItem>
        )}
        {!!choices.length && <DropdownMenuSeparator />}
        {active && (
          <DropdownMenuItem
            onClick={() => navigate(getOrganizationPath(active.id, "about"))}
          >
            {t("organization.aboutTheOrganization")}
          </DropdownMenuItem>
        )}
        <DropdownMenuItem
          onClick={() => navigate(ROUTES.CREATE_ORGANIZATION)}
        >
          {t("organization.createOrganization")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
