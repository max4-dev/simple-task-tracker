import { useTranslations } from "next-intl";
import Link from "next/link";
import { BRANDING } from "@/shared/config";
import { Logo } from "@/shared/ui";
import { cn } from "cn";
import type { AuthPageLayoutProps } from "./auth-page-layout.props";
import { Check } from "lucide-react";
import styles from "./auth-page-layout.module.css";

export function AuthPageLayout({
  titleId,
  title,
  eyebrow,
  subtitle,
  children,
  accountPrompt,
  accountHref,
  accountLink,
  className,
  ...props
}: AuthPageLayoutProps) {
  const t = useTranslations();
  return (
    <main {...props} className={cn(styles.page, className)}>
      <section className={styles.story} aria-label={BRANDING.NAME}>
        <div className={styles.brand}><Logo size={23} /><span>{BRANDING.NAME}</span></div>
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.orbit} />
          <div className={styles.orbitInner} />
          <div className={styles.connector} />
          <div className={styles.cardBack}><span className={styles.dot} /><div className={styles.line} /><div className={styles.shortLine} /></div>
          <div className={styles.cardFront}><span className={styles.done}><Check size={20} strokeWidth={1.5} /></span><div className={styles.line} /><div className={styles.shortLine} /><div className={styles.cardFooter}><span /><span /><span /></div></div>
          <div className={styles.spark}>+</div>
        </div>
        <div className={styles.statement}>
          <h2>{t("common.taglineStart")}<br /><span>{t("common.taglineEnd")}</span></h2>
          <p>{t("common.introStart")}<br />{t("common.introEnd")}</p>
        </div>
      </section>
      <section className={styles.panel} aria-labelledby={titleId}>
        <div className={styles.formContainer}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 id={titleId}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
          {children}
          <p className="mt-2 text-center text-sm text-muted-foreground">
            {accountPrompt}{" "}
            <Link
              href={accountHref}
              className="rounded-sm font-medium text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {accountLink}
            </Link>
          </p>
        </div>
        <p className={styles.footer}>{t("common.brandFooter")}</p>
      </section>
    </main>
  );
}
