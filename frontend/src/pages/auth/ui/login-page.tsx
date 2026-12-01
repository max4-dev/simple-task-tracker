import { useTranslations } from "next-intl";
import { LoginForm } from "@/features/auth/ui";
import { ROUTES } from "@/shared/config";
import { AuthPageLayout } from "./auth-page-layout/auth-page-layout";

export function LoginPage() {
  const t = useTranslations();
  return (
    <AuthPageLayout
      titleId="login-title"
      title={t("auth.welcomeBack")}
      eyebrow={t("auth.yourWorkspace")}
      subtitle={t("auth.signInPrompt")}
      accountPrompt={t("auth.donTHaveAnAccount")}
      accountHref={ROUTES.REGISTER}
      accountLink={t("auth.register")}
    >
      <LoginForm />
    </AuthPageLayout>
  );
}
