"use client";

import { useTranslations } from "next-intl";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getProjectSectionPath } from "@/shared/config";
import { Button, PageDescription, PageSection, PageTitle } from "@/shared/ui";
import { ProjectAccess } from "@/widgets/project/ui";
import type { TaskPageProps } from "./task-page.props";

export function TaskPage({ orgId, projectId, taskId }: TaskPageProps) {
  const t = useTranslations();
  const search = useSearchParams();
  const backHref = getProjectSectionPath(orgId, projectId, search?.toString());
  return (
    <ProjectAccess orgId={orgId} projectId={projectId}>
      {({ project }) => (
        <PageSection>
          <Button
            nativeButton={false}
            variant="link"
            className="mb-5 px-0"
            render={<Link href={backHref} />}
          >
            <ArrowLeft className="rtl:-scale-x-100" aria-hidden />
            {project.name}
          </Button>
          <PageTitle>
            {taskId === "preview" ? t("task.previewTaskCard") : t("task.taskCard")}
          </PageTitle>
          <PageDescription>
            {t("task.taskPreviewDescription")}
          </PageDescription>
        </PageSection>
      )}
    </ProjectAccess>
  );
}
