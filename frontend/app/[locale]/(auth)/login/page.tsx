import { getTranslations } from "next-intl/server";
import { LoginPage } from "@/pages/auth/ui";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("auth.signInTitle") };
}

export default function Login() {
  return <LoginPage />;
}
