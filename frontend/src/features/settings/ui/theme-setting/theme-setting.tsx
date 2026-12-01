"use client";

import { useTranslations } from "next-intl";

import { Monitor, Moon, Sun } from "lucide-react";
import { cn } from "cn";
import type { ThemeSettingProps } from "./theme-setting.props";
import { useTheme } from "next-themes";
import {
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui";


export function ThemeSetting({ className, ...props }: ThemeSettingProps) {
  const t = useTranslations();
  const THEME_OPTIONS = [
    { value: "system", label: t("settings.systemDefault"), icon: Monitor },
    { value: "light", label: t("settings.light"), icon: Sun },
    { value: "dark", label: t("settings.dark"), icon: Moon },
  ] as const;
  const { theme, setTheme } = useTheme();
  const selected =
    THEME_OPTIONS.find((option) => option.value === theme) ?? THEME_OPTIONS[0];
  const Icon = selected.icon;

  return (
    <div {...props} className={cn("flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5", className)}>
      <div className="grid gap-1.5">
        <Label id="theme-label" htmlFor="theme-select">
          {t("settings.interfaceTheme")}
        </Label>
        <p id="theme-description" className="text-sm text-muted-foreground">
          {t("settings.yourChoiceIsSavedInThisBrowser")}
        </p>
      </div>
      <Select
        items={THEME_OPTIONS}
        value={selected.value}
        onValueChange={(value) => {
          if (value) setTheme(value);
        }}
      >
        <SelectTrigger
          id="theme-select"
          aria-labelledby="theme-label"
          aria-describedby="theme-description"
          className="min-w-40"
        >
          <Icon aria-hidden />
          <SelectValue />
        </SelectTrigger>
        <SelectContent align="end">
          {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
            <SelectItem key={value} value={value}>
              <Icon aria-hidden />
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
