"use client";

import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import { LOCALES, LOCALE_NAMES, LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE } from "@/shared/i18n";
import { SelectField } from "@/shared/ui";

const subscribe = () => () => {};
const BROWSER_LANGUAGE = "browser";
const LANGUAGE_OPTIONS = LOCALES.map((locale) => ({
  value: locale,
  label: LOCALE_NAMES[locale],
  lang: locale,
}));

function getPreference() {
  const cookie = document.cookie.split("; ").find((entry) => entry.startsWith(LOCALE_COOKIE + "="));
  return LOCALES.find((locale) => locale === cookie?.slice(LOCALE_COOKIE.length + 1)) ?? BROWSER_LANGUAGE;
}

export function LanguageSetting() {
  const t = useTranslations("settings");
  const preference = useSyncExternalStore(subscribe, getPreference, () => BROWSER_LANGUAGE);
  return (
    <SelectField
      controlId="interface-language"
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5"
      triggerClassName="w-52 max-w-full"
      label={t("interfaceLanguage")}
      items={[{ value: BROWSER_LANGUAGE, label: t("browserDefault") }, ...LANGUAGE_OPTIONS]}
      value={preference}
      onValueChange={(choice) => {
        if (choice === getPreference()) return;
        const locale = choice === BROWSER_LANGUAGE ? "" : choice;
        const secure = location.protocol === "https:" ? "; Secure" : "";
        document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=${locale ? LOCALE_COOKIE_MAX_AGE : 0}; SameSite=Lax${secure}`;
        window.location.reload();
      }}
    />
  );
}
