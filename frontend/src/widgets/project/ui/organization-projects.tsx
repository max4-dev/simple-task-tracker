"use client";

import { useTranslations } from "next-intl";
import { Folder } from "lucide-react";
import Link from "next/link";
import { useGetProjects } from "@/entities/project/model";
import type { ProjectState } from "@/entities/project/api";
import { ProjectEditor } from "@/features/project/ui";
import { getProjectPath } from "@/shared/config";
import { Button, PageDescription, PageSection, PageTitle, Skeleton } from "@/shared/ui";

export function OrganizationProjects({
  viewer,
  orgId,
  state,
}: {
  viewer: string;
  orgId: string;
  state: ProjectState;
}) {
  const t = useTranslations();
  const list = useGetProjects(viewer, orgId, state);
  const items = list.data?.pages.flatMap((page) => page.items) ?? [];
  const archived = state === "archived";
  return (
    <PageSection>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <PageTitle>
          {archived ? t("project.archivedProjects") : t("project.projects")}
        </PageTitle>
        {!archived && <ProjectEditor viewer={viewer} orgId={orgId} />}
      </div>
      {list.isPending && (
        <ul
          role="status"
          aria-label={t("project.loadingProjects")}
          className="divide-y"
        >
          {Array.from({ length: 3 }, (_, i) => (
            <li key={i}>
              <div className="flex items-center gap-3 rounded-md px-2 py-3 text-sm">
                <Skeleton className="size-[17px] shrink-0 rounded-sm" aria-hidden />
                <Skeleton className="h-3 w-1/3" />
              </div>
            </li>
          ))}
        </ul>
      )}
      {list.isError && (
        <Button
          variant="outline"
          onClick={() =>
            void (list.isFetchNextPageError
              ? list.fetchNextPage()
              : list.refetch())
          }
        >
          {t("project.retryLoadingProjects")}
        </Button>
      )}
      {list.isSuccess && !items.length && (
        <PageDescription>
          {archived
            ? t("project.emptyArchive")
            : t("project.noAccessibleProjects")}
        </PageDescription>
      )}
      {(!list.isError || list.isFetchNextPageError) && (
        <ul className="divide-y">
          {items.map((project) => (
            <li key={project.id}>
              <Link
                className="flex items-center gap-3 rounded-md px-2 py-3 text-sm hover:bg-muted"
                href={getProjectPath(orgId, project.id)}
              >
                <Folder size={17} className="shrink-0" aria-hidden />
                <span className="break-words">{project.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {list.hasNextPage && (
        <Button
          variant="ghost"
          disabled={list.isFetching}
          onClick={() => void list.fetchNextPage()}
        >
          {t("common.showMore")}
        </Button>
      )}
    </PageSection>
  );
}
