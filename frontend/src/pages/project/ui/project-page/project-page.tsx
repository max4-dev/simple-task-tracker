"use client";

import { useTranslations } from "next-intl";

import { ArrowLeft, MoreHorizontal, Settings, Users } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ProjectEditor,
  ProjectLifecycle,
  ProjectMembers,
  ProjectTags,
} from "@/features/project/ui";
import { getProjectSectionPath } from "@/shared/config";
import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  PageTitle,
} from "@/shared/ui";
import { ProjectAccess } from "@/widgets/project/ui";
import { ProjectViews } from "../project-views";
import type { ProjectPageProps } from "./project-page.props";

export function ProjectPage({ orgId, id }: ProjectPageProps) {
  const t = useTranslations();
  const router = useRouter();
  const search = useSearchParams();
  const section = search?.get("section");
  const href = (next?: "members" | "settings") =>
    getProjectSectionPath(orgId, id, search?.toString(), next);

  return (
    <ProjectAccess orgId={orgId} projectId={id}>
      {({ user, organization, project }) => (
        <section className="min-w-0 p-[clamp(1.25rem,4vw,3rem)]">
          <header className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <PageTitle>{project.name}</PageTitle>
              {project.archivedAt && <Badge variant="secondary">{t("project.archived")}</Badge>}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="gap-2"
                nativeButton={false}
                render={
                  <Link
                    href={href("members")}
                    aria-current={section === "members" ? "page" : undefined}
                  />
                }
              >
                <Users aria-hidden />
                {t("project.members")}
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={t("project.projectMenu")}
                    />
                  }
                >
                  <MoreHorizontal aria-hidden />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-max min-w-56 max-w-[min(22rem,var(--available-width))]">
                  <DropdownMenuItem className="gap-3 px-3.5 py-2.5" onClick={() => router.push(href("settings"))}>
                    <Settings aria-hidden />
                    {t("project.projectSettings")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          {(section === "settings" || section === "members") && (
            <Button
              variant="link"
              className="mb-4 px-0"
              nativeButton={false}
              render={<Link href={href()} />}
            >
              <ArrowLeft className="rtl:-scale-x-100" aria-hidden />{t("task.backToTasks")}
            </Button>
          )}
          {section === "members" ? (
            <ProjectMembers
              viewer={user.id}
              project={project}
              ownerId={organization.ownerUserId}
            />
          ) : section === "settings" ? (
            <div className="grid max-w-3xl gap-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-medium">{t("project.projectSettings")}</h2>
                {!project.archivedAt && (
                  <ProjectEditor viewer={user.id} orgId={orgId} project={project} />
                )}
              </div>
              {project.description && (
                <p className="whitespace-pre-wrap break-words">
                  {project.description}
                </p>
              )}
              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">{t("organization.shortAddress")}</dt>
                  <dd className="break-words">{project.slug}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t("project.taskPrefix")}</dt>
                  <dd>{project.taskPrefix}</dd>
                </div>
              </dl>
              <ProjectTags viewer={user.id} project={project} />
              <ProjectLifecycle
                viewer={user.id}
                project={project}
                owner={organization.ownerUserId === user.id}
              />
            </div>
          ) : (
            <ProjectViews key={project.id} project={project} viewer={user.id} />
          )}
        </section>
      )}
    </ProjectAccess>
  );
}
