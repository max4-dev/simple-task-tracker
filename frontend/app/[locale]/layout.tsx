import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { DirectionProvider } from "@base-ui/react/direction-provider";
import { getDirection, LOCALES } from "@/shared/i18n";
import "@/app/styles/globals.css";
import { BRANDING } from "@/shared/config";
import { QueryProvider, ThemeProvider } from "@/app/providers";
import { Toaster, TooltipProvider } from "@/shared/ui";
import { cn } from "cn";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("common");
  return {
    title: { default: BRANDING.NAME, template: `%s — ${BRANDING.NAME}` },
    applicationName: BRANDING.NAME,
    description: [t("introStart"), t("introEnd")].join(" "),
  };
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(LOCALES, locale)) notFound();
  const direction = getDirection(locale);
  return (
    <html
      lang={locale}
      dir={direction}
      suppressHydrationWarning
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>
          <DirectionProvider direction={direction}>
            <ThemeProvider>
              <QueryProvider>
                <TooltipProvider>{children}</TooltipProvider>
                <Toaster />
              </QueryProvider>
            </ThemeProvider>
          </DirectionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
