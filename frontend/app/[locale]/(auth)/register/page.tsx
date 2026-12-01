import { getTranslations } from "next-intl/server";
import { RegisterPage } from "@/pages/auth/ui";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("auth.registration") };
}

export default function Register() {
  return <RegisterPage />;
}
