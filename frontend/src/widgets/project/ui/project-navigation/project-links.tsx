"use client";

import { useTranslations } from "next-intl";

import { Folder } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useGetProject, useGetProjects } from "@/entities/project/model";
import { getProjectPath } from "@/shared/config";
import { Button, Skeleton } from "@/shared/ui";
import styles from "./project-navigation.module.css";
import type { ProjectNavigationProps } from "./project-navigation.props";

export function ProjectLinks({
  viewer,
  orgId,
  onNavigate,
}: ProjectNavigationProps) {
  const t = useTranslations();
  const id = useParams<{ projectId?: string }>()?.projectId;
  const list = useGetProjects(viewer, orgId);
  const items = list.data?.pages.flatMap((page) => page.items) ?? [];
  const missing = !!id && !items.some((item) => item.id === id);
  const current = useGetProject(viewer, orgId, id ?? "", { enabled: missing });
  const visible =
    missing && current.isSuccess && !current.data.archivedAt
      ? [...items, current.data]
      : items;
  return (
    <>
      {list.isPending && (
        <div role="status" aria-label={t("project.loadingProjects")}>
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className={styles.navItem}>
              <Skeleton className="size-4 shrink-0 rounded-sm" aria-hidden />
              <Skeleton className="h-3 w-3/4" />
            </div>
          ))}
        </div>
      )}
      {list.isError && (
        <Button
          size="sm"
          variant="ghost"
          onClick={() =>
            void (list.isFetchNextPageError
              ? list.fetchNextPage()
              : list.refetch())
          }
        >
          {t("project.retryLoadingProjects")}
        </Button>
      )}
      {list.isSuccess && !visible.length && (
        <p className={styles.sidebarHint}>{t("project.noActiveProjects")}</p>
      )}
      {(!list.isError || list.isFetchNextPageError) &&
        visible.map((project) => (
          <Link
            key={project.id}
            className={styles.navItem}
            href={getProjectPath(orgId, project.id)}
            aria-current={id === project.id ? "page" : undefined}
            title={project.name}
            onClick={onNavigate}
          >
            <Folder size={16} aria-hidden />
            <span>{project.name}</span>
          </Link>
        ))}
      {list.hasNextPage && (
        <Button
          size="sm"
          variant="ghost"
          disabled={list.isFetching}
          onClick={() => void list.fetchNextPage()}
        >
          {t("project.moreProjects")}
        </Button>
      )}
    </>
  );
}
