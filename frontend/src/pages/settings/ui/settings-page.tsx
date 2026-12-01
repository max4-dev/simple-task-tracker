import { useTranslations } from "next-intl";
import { PageSection, PageTitle } from "@/shared/ui";
import { LanguageSetting, ThemeSetting } from "@/features/settings/ui";

export function SettingsPage() {
  const t = useTranslations();
  return (
    <PageSection>
      <PageTitle>{t("settings.settings")}</PageTitle>
      <section className="mt-10 max-w-2xl" aria-labelledby="appearance-heading">
        <h2
          id="appearance-heading"
          className="border-b pb-3 text-lg font-medium tracking-tight"
        >
          {t("settings.appearance")}
        </h2>
        <ThemeSetting />
        <LanguageSetting />
      </section>
    </PageSection>
  );
}
