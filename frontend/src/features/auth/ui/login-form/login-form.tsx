"use client";

import { useTranslations } from "next-intl";

import { zodResolver } from "@hookform/resolvers/zod";
import { HTTPError } from "ky";
import { cn } from "cn";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { getWorkspaceReturnPath } from "@/shared/config";
import { Button, toast } from "@/shared/ui";
import { authQuery } from "../../api";
import { loginSchema, type LoginValues } from "../../model";
import { AuthField } from "../auth-field/auth-field";
import styles from "../auth-form.module.css";
import type { LoginFormProps } from "./login-form.props";

export function LoginForm({ className, ...props }: LoginFormProps) {
  const t = useTranslations();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function submit(values: LoginValues) {
    clearErrors("root");
    try {
      await authQuery.login(values);
      toast.add({ title: t("auth.youAreSignedIn"), type: "success" });
      router.replace(
        getWorkspaceReturnPath(
          new URLSearchParams(window.location.search).get("next"),
        ),
      );
      router.refresh();
    } catch (error) {
      let message =
        t("auth.loginNetworkError");
      if (error instanceof HTTPError) {
        if ([400, 401].includes(error.response.status))
          message = t("auth.incorrectEmailOrPassword");
        else if (error.response.status === 429)
          message = t("auth.loginRateLimited");
        else message = t("auth.serviceUnavailable");
      }
      setError("root", { message });
      toast.add({
        title: t("auth.couldNotSignIn"),
        description: message,
        type: "error",
      });
    }
  }

  return (
    <form
      {...props}
      className={cn(styles.form, className)}
      onSubmit={handleSubmit(submit)}
      noValidate
      aria-busy={isSubmitting}
    >
      <fieldset className={styles.fields} disabled={isSubmitting}>
        <AuthField
          id="login-email"
          label={t("user.email")}
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="you@company.com"
          error={errors.email?.message && t(errors.email.message)}
          {...register("email")}
        />
        <AuthField
          id="login-password"
          label={t("auth.password")}
          type="password"
          autoComplete="current-password"
          placeholder={t("auth.enterYourPassword")}
          error={errors.password?.message && t(errors.password.message)}
          {...register("password")}
        />
        <Button type="submit" className={styles.submit} disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <LoaderCircle className={styles.spinner} aria-hidden />
              {t("auth.signingIn")}
            </>
          ) : (
            <>
              {t("auth.signIn")}
              <ArrowRight className="rtl:-scale-x-100" size={18} aria-hidden />
            </>
          )}
        </Button>
      </fieldset>
      <p className={styles.notice} role="alert">
        {errors.root?.message}
      </p>
    </form>
  );
}
