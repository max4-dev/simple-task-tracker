"use client";

import { useTranslations } from "next-intl";

import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProjectEditor } from "@/features/project/ui";
import { getOrganizationPath } from "@/shared/config";
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/shared/ui";
import { ProjectLinks } from "./project-links";
import type { ProjectNavigationProps } from "./project-navigation.props";
import styles from "./project-navigation.module.css";

export function ProjectNavigation({ orgId, viewer, onNavigate }: ProjectNavigationProps) {
  const t = useTranslations();
  const router = useRouter();
  function openArchive() {
    onNavigate?.();
    router.push(getOrganizationPath(orgId, "archive"));
  }
  return (
    <>
      <div className={styles.sectionHead}>
        <Link
          href={getOrganizationPath(orgId, "projects")}
          onClick={onNavigate}
        >
          {t("project.projects")}
        </Link>
        <ProjectEditor
          key={orgId}
          viewer={viewer}
          orgId={orgId}
          compact
          onCreated={onNavigate}
        />
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                size="icon-xs"
                variant="ghost"
                aria-label={t("project.projectsMenu")}
              />
            }
          >
            <MoreHorizontal aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={openArchive}>
              {t("project.archivedProjects")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <ProjectLinks
        viewer={viewer}
        orgId={orgId}
        onNavigate={onNavigate}
      />
    </>
  );
}
