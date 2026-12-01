import type { Locale } from "./locale.constants";

export async function loadCommonMessages(locale: Locale): Promise<Record<string, string>> {
  const messages = await import(`./locales/${locale}.json`);
  return messages.default;
}
