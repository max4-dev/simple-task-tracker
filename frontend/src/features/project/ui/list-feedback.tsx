import { useTranslations } from "next-intl";
import { Button, Skeleton } from "@/shared/ui";

type QueryFeedback = {
  isPending: boolean;
  isError: boolean;
  isFetching: boolean;
  isFetchNextPageError?: boolean;
  hasNextPage?: boolean;
  refetch: () => Promise<unknown>;
  fetchNextPage?: () => Promise<unknown>;
};

export function ListFeedback({
  query,
  more,
}: {
  query: QueryFeedback;
  more?: string;
}) {
  const t = useTranslations();
  if (query.isPending)
    return (
      <div
        role="status"
        aria-label={t("common.loading")}
        className="grid gap-4"
      >
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        ))}
      </div>
    );
  if (query.isError)
    return (
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span role="alert">{t("common.couldNotLoadTheData")}</span>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={query.isFetching}
          onClick={() => {
            if (query.isFetchNextPageError) void query.fetchNextPage?.();
            else void query.refetch();
          }}
        >
          {t("common.retry")}
        </Button>
      </div>
    );
  if (query.hasNextPage)
    return (
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={query.isFetching}
        onClick={() => void query.fetchNextPage?.()}
      >
        {more ?? t("common.showMore")}
      </Button>
    );
  return null;
}
