"use client";

import { useTranslations } from "next-intl";

import { zodResolver } from "@hookform/resolvers/zod";
import { HTTPError } from "ky";
import { ArrowRight, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { cn } from "cn";
import { getOrganizationPath, ROUTES } from "@/shared/config";
import { Button, Input, Label, toast } from "@/shared/ui";
import {
  createOrganizationSchema,
  useCreateOrganization,
  type CreateOrganizationValues,
} from "../../model";
import type { CreateOrganizationFormProps } from "./create-organization-form.props";
import styles from "./create-organization-form.module.css";

export function CreateOrganizationForm({
  userId,
  cancelHref,
  className,
  ...props
}: CreateOrganizationFormProps) {
  const t = useTranslations();
  const router = useRouter();
  const createOrganization = useCreateOrganization(userId);
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<CreateOrganizationValues>({
    resolver: zodResolver(createOrganizationSchema),
    defaultValues: { name: "", slug: "" },
  });

  async function submit(values: CreateOrganizationValues) {
    clearErrors();
    try {
      const organization = await createOrganization.mutateAsync(values);
      toast.add({ title: t("organization.organizationCreated"), type: "success" });
      router.replace(getOrganizationPath(organization.id));
    } catch (error) {
      let message =
        t("organization.createNetworkError");
      if (error instanceof HTTPError) {
        if (error.response.status === 409) {
          setError(
            "slug",
            { message: t("organization.slugTaken") },
            { shouldFocus: true },
          );
          return;
        }
        if (error.response.status === 401) {
          router.replace(ROUTES.LOGIN);
          return;
        }
        if (error.response.status === 429)
          message = t("organization.rateLimited");
      }
      setError("root", { message });
      toast.add({
        title: t("organization.couldNotCreateOrganization"),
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
        <div className={styles.field}>
          <Label htmlFor="organization-name">{t("organization.organizationName")}</Label>
          <Input
            id="organization-name"
            placeholder={t("organization.forExampleNorthStudio")}
            autoComplete="organization"
            maxLength={100}
            aria-invalid={!!errors.name}
            aria-describedby={
              errors.name ? "organization-name-error" : undefined
            }
            {...register("name")}
          />
          {errors.name && (
            <p
              id="organization-name-error"
              className={styles.error}
              role="alert"
            >
              {errors.name.message && t(errors.name.message)}
            </p>
          )}
        </div>
        <div className={styles.field}>
          <Label htmlFor="organization-slug">{t("organization.shortAddress")}</Label>
          <Input
            id="organization-slug"
            placeholder="sever-studio"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={64}
            aria-invalid={!!errors.slug}
            aria-describedby={
              errors.slug ? "organization-slug-error" : "organization-slug-help"
            }
            {...register("slug")}
          />
          <p id="organization-slug-help" className={styles.hint}>
            {t("organization.slugHint")}
          </p>
          {errors.slug && (
            <p
              id="organization-slug-error"
              className={styles.error}
              role="alert"
            >
              {errors.slug.message && t(errors.slug.message)}
            </p>
          )}
        </div>
        {errors.root && (
          <p className={styles.error} role="alert">
            {errors.root.message}
          </p>
        )}
        <Button
          type="submit"
          size="lg"
          className={styles.submit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden />
              {t("auth.creating")}
            </>
          ) : (
            <>
              {t("organization.createOrganization")}
              <ArrowRight className="rtl:-scale-x-100" aria-hidden />
            </>
          )}
        </Button>
        <Button
          variant="ghost"
          render={<Link href={cancelHref} />}
          nativeButton={false}
          disabled={isSubmitting}
        >
          {cancelHref === ROUTES.WAITING ? t("organization.waitForAnInvitation") : t("common.cancel")}
        </Button>
      </fieldset>
    </form>
  );
}
