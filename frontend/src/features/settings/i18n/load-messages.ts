import type { Locale } from "@/shared/i18n";

export async function loadSettingsMessages(locale: Locale): Promise<Record<string, string>> {
  const messages = await import(`./locales/${locale}.json`);
  return messages.default;
}
