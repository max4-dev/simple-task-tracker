"use client";

import { useTranslations } from "next-intl";

import { cn } from "cn";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Input, Label } from "@/shared/ui";
import styles from "../auth-form.module.css";
import type { AuthFieldProps } from "./auth-field.props";

export function AuthField({ id, label, error, type, className, ...props }: AuthFieldProps) {
  const t = useTranslations();
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const errorId = id + "-error";
  const input = (
    <Input dir={type === "email" ? "ltr" : undefined}
      {...props}
      id={id}
      type={isPassword && visible ? "text" : type}
      className={cn(styles.input, className)}
      aria-invalid={!!error}
      aria-describedby={error ? errorId : props["aria-describedby"]}
    />
  );

  return (
    <div className={styles.field}>
      <Label htmlFor={id}>{label}</Label>
      {isPassword ? (
        <div className={styles.password}>
          {input}
          <button
            type="button"
            className={styles.reveal}
            onClick={() => setVisible((value) => !value)}
            aria-label={visible ? t("auth.hidePassword") : t("auth.showPassword")}
            aria-pressed={visible}
          >
            {visible ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
          </button>
        </div>
      ) : input}
      <p id={errorId} className={styles.error} role="alert">{error}</p>
    </div>
  );
}
