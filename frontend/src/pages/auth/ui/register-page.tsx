import { useTranslations } from "next-intl";
import { RegisterForm } from "@/features/auth/ui";
import { ROUTES } from "@/shared/config";
import { AuthPageLayout } from "./auth-page-layout/auth-page-layout";

export function RegisterPage() {
  const t = useTranslations();
  return (
    <AuthPageLayout
      titleId="register-title"
      title={t("auth.createAnAccount")}
      eyebrow={t("auth.newWorkspace")}
      subtitle={t("auth.allYourWorkInOnePlace")}
      accountPrompt={t("auth.alreadyHaveAnAccount")}
      accountHref={ROUTES.LOGIN}
      accountLink={t("auth.signIn")}
    >
      <RegisterForm />
    </AuthPageLayout>
  );
}
