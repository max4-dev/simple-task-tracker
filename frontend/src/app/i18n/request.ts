import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { locale as getRouteLocale } from "next/root-params";
import { notFound } from "next/navigation";
import { LOCALES, loadCommonMessages } from "@/shared/i18n";
import { loadAuthMessages } from "@/features/auth/i18n";
import { loadProjectMessages } from "@/entities/project/i18n";
import { loadOrganizationMessages } from "@/entities/organization/i18n";
import { loadTaskMessages } from "@/entities/task/i18n";
import { loadSettingsMessages } from "@/features/settings/i18n";
import { loadUserMessages } from "@/entities/user/i18n";
import { loadDemoMessages } from "@/pages/ui-kit/i18n";
import { loadNavigationMessages } from "@/widgets/navigation/i18n";

export default getRequestConfig(async () => {
  const locale = await getRouteLocale();
  if (!hasLocale(LOCALES, locale)) notFound();
  const [common, auth, project, organization, task, settings, user, demo, navigation] = await Promise.all([
    loadCommonMessages(locale),
    loadAuthMessages(locale),
    loadProjectMessages(locale),
    loadOrganizationMessages(locale),
    loadTaskMessages(locale),
    loadSettingsMessages(locale),
    loadUserMessages(locale),
    loadDemoMessages(locale),
    loadNavigationMessages(locale),
  ]);
  return { locale, timeZone: "UTC", messages: { common, auth, project, organization, task, settings, user, demo, navigation } };
});
