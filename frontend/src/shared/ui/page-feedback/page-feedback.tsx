import { useTranslations } from "next-intl";
import type { PageLoadErrorProps } from "./page-feedback.props";
import { Button } from "../button/button";
import { LoaderCircle } from "lucide-react";

export function PageLoading() {
  const t = useTranslations();
  return (
    <div
      className="flex min-h-64 items-center justify-center gap-3 text-sm text-muted-foreground"
      role="status"
    >
      <LoaderCircle className="size-4 animate-spin" aria-hidden />
      {t("common.loadingWorkspace")}
    </div>
  );
}

export function PageLoadError({ retry, children }: PageLoadErrorProps) {
  const t = useTranslations();
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-6 py-20 text-center">
      <h1 className="text-xl font-medium">{t("common.couldNotLoadData")}</h1>
      <p className="text-sm text-muted-foreground" role="alert">
        {t("common.checkYourConnectionAndTryAgain")} {children}
      </p>
      <Button variant="outline" onClick={retry}>
        {t("common.tryAgain")}
      </Button>
    </div>
  );
}
