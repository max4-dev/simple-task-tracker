import { getTranslations } from "next-intl/server";
import { CreateOrganizationPage } from "@/pages/organization/ui";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("organization.createOrganization") };
}

export default function Page() {
  return <CreateOrganizationPage />;
}
