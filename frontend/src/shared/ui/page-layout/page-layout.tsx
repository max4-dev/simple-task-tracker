import { cn } from "cn";
import type { PageDescriptionProps, PageDetailsProps, PageSectionProps, PageTitleProps } from "./page-layout.props";
import styles from "./page-layout.module.css";

export function PageSection({ className, ...props }: PageSectionProps) {
  return <section {...props} className={cn("mx-auto w-full max-w-5xl p-12 max-[700px]:px-5 max-[700px]:py-8", className)} />;
}

export function PageTitle({ className, ...props }: PageTitleProps) {
  return <h1 {...props} className={cn(styles.title, className)} />;
}

export function PageDescription({ className, ...props }: PageDescriptionProps) {
  return <p {...props} className={cn("mt-4 text-sm leading-[1.8] wrap-anywhere text-muted-foreground", className)} />;
}

export function PageDetails({ className, ...props }: PageDetailsProps) {
  return <dl {...props} className={cn(styles.details, className)} />;
}
