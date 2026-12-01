import { getTranslations } from "next-intl/server";
import { WaitingPage } from "@/pages/organization/ui";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("organization.waitingForYourTeam") };
}

export default function Page() {
  return <WaitingPage />;
}
