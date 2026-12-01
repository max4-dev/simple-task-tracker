import type { Locale } from "@/shared/i18n";

export async function loadAuthMessages(locale: Locale): Promise<Record<string, string>> {
  const messages = await import(`./locales/${locale}.json`);
  return messages.default;
}
