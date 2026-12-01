import { getTranslations } from "next-intl/server";
import { SettingsPage } from "@/pages/settings/ui";
import { AuthenticatedContent } from "@/features/auth/ui";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("settings.settings") };
}

export default function Page() {
  return (
    <AuthenticatedContent>
      <SettingsPage />
    </AuthenticatedContent>
  );
}
