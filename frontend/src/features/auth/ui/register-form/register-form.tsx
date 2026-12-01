"use client";

import { useTranslations } from "next-intl";

import { zodResolver } from "@hookform/resolvers/zod";
import { HTTPError } from "ky";
import { cn } from "cn";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { ROUTES } from "@/shared/config";
import { Button, toast } from "@/shared/ui";
import { authQuery } from "../../api";
import { registerSchema, type RegisterValues } from "../../model";
import { AuthField } from "../auth-field/auth-field";
import styles from "../auth-form.module.css";
import type { RegisterFormProps } from "./register-form.props";

export function RegisterForm({ className, ...props }: RegisterFormProps) {
  const t = useTranslations();
  const router = useRouter();
  const { register: field, handleSubmit, setError, clearErrors, formState: { errors, isSubmitting } } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  async function submit(values: RegisterValues) {
    clearErrors("root");
    try {
      const session = await authQuery.register(values);
      if (!session.authenticated) {
        toast.add({
          title: t("auth.accountCreated"),
          description: t("auth.sessionFailed"),
          type: "info",
        });
        router.replace(ROUTES.LOGIN);
        return;
      }
      toast.add({ title: t("auth.accountCreated"), type: "success" });
      router.replace(ROUTES.HOME);
      router.refresh();
    } catch (error) {
      let message = t("auth.registerNetworkError");
      if (error instanceof HTTPError) {
        if (error.response.status === 409) message = t("auth.thisEmailIsAlreadyInUse");
        else if (error.response.status === 429) message = t("auth.registerRateLimited");
        else message = t("auth.serviceUnavailable");
      }
      setError("root", { message });
      toast.add({ title: t("auth.couldNotCreateAnAccount"), description: message, type: "error" });
    }
  }

  return (
    <form {...props} className={cn(styles.form, className)} onSubmit={handleSubmit(submit)} noValidate aria-busy={isSubmitting}>
      <fieldset className={styles.fields} disabled={isSubmitting}>
        <AuthField
          id="register-name"
          label={t("user.name")}
          type="text"
          autoComplete="name"
          placeholder={t("auth.yourName")}
          error={errors.name?.message && t(errors.name.message)}
          {...field("name")}
        />
        <AuthField
          id="register-email"
          label={t("user.email")}
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="you@company.com"
          error={errors.email?.message && t(errors.email.message)}
          {...field("email")}
        />
        <AuthField
          id="register-password"
          label={t("auth.password")}
          type="password"
          autoComplete="new-password"
          placeholder={t("auth.atLeast12Characters")}
          error={errors.password?.message && t(errors.password.message)}
          {...field("password")}
        />
        <Button type="submit" className={styles.submit} disabled={isSubmitting}>
          {isSubmitting ? <><LoaderCircle className={styles.spinner} aria-hidden />{t("auth.creating")}</> : <>{t("auth.createAccount")}<ArrowRight className="rtl:-scale-x-100" size={18} aria-hidden /></>}
        </Button>
      </fieldset>
      <p className={styles.notice} role="alert">{errors.root?.message}</p>
    </form>
  );
}
