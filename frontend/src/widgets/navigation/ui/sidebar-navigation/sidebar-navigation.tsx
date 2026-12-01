import { useTranslations } from "next-intl";
import { cn } from "cn";
import { Button } from "@/shared/ui";
import { OrganizationSwitcher } from "@/widgets/organization/ui";
import { ProjectNavigation } from "@/widgets/project/ui";
import type { SidebarNavigationProps } from "./sidebar-navigation.props";

export function SidebarNavigation({ viewer, organizations, selection, onNavigate, className, ...props }: SidebarNavigationProps) {
  const t = useTranslations();
  return (
    <nav
      aria-label={t("navigation.workspace")}
      {...props}
      className={cn("flex min-h-0 w-full flex-1 flex-col gap-1 overflow-y-auto", className)}
    >
      <OrganizationSwitcher active={selection.organization} organizations={organizations} onNavigate={onNavigate} />
      {selection.organization && (
        <ProjectNavigation viewer={viewer} orgId={selection.organization.id} onNavigate={onNavigate} />
      )}
      {selection.failed && <Button size="sm" variant="ghost" onClick={selection.retry}>{t("common.retryLoading")}</Button>}
    </nav>
  );
}
