import { getTranslations } from "next-intl/server";
import { ProfilePage } from "@/pages/user/ui";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("user.myProfile") };
}

export default function Page() {
  return <ProfilePage />;
}
