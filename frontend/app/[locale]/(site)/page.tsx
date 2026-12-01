import { getTranslations } from "next-intl/server";
import { OrganizationSelectionPage } from "@/pages/organization/ui";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("navigation.overview") };
}

export default function Page() {
  return <OrganizationSelectionPage />;
}
