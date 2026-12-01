"use client";

import { useTranslations } from "next-intl";

import {
  Columns3,
  FileText,
  Filter,
  List,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef } from "react";
import type { Project } from "@/entities/project/api";
import { ProjectStatuses } from "@/features/project/ui";
import { getProjectPath } from "@/shared/config";
import {
  Button,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/ui";
import { TaskPanel } from "@/widgets/task/ui";

export function ProjectViews({
  project,
  viewer,
}: {
  project: Project;
  viewer: string;
}) {
  const t = useTranslations();
  const path = getProjectPath(project.organizationId, project.id);
  const params = useSearchParams();
  const view = params?.get("view") === "list" ? "list" : "board";
  const task = params?.get("task") ?? null;
  const trigger = useRef<HTMLButtonElement | null>(null);
  const query = () => new URLSearchParams(window.location.search);
  function openPreview(button: HTMLButtonElement) {
    trigger.current = button;
    const next = query();
    next.set("task", "preview");
    window.history.pushState(
      { workspaceTaskPanel: path },
      "",
      path + "?" + next,
    );
  }
  function closePanel() {
    if (window.history.state?.workspaceTaskPanel === path) {
      window.history.back();
      return;
    }
    const next = query();
    next.delete("task");
    window.history.replaceState(null, "", path + (next.size ? "?" + next : ""));
  }
  const preview = (
    <Button
      className="h-auto min-h-12 w-full justify-start gap-3 whitespace-normal rounded-xl px-4 py-3 text-start leading-snug"
      variant="outline"
      onClick={(event) => openPreview(event.currentTarget)}
    >
      <FileText aria-hidden />
      <span className="min-w-0 break-words">{t("task.previewTaskCard")}</span>
    </Button>
  );
  const fullPath = path + "/tasks/" + encodeURIComponent(task ?? "preview");
  const fullQuery = new URLSearchParams(params?.toString());
  fullQuery.delete("task");
  return (
    <>
      <Tabs
        value={view}
        onValueChange={(value) => {
          const next = query();
          next.delete("task");
          if (value === "list") next.set("view", "list");
          else next.delete("view");
          window.history.replaceState(
            null,
            "",
            path + (next.size ? "?" + next : ""),
          );
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2">
          <TabsList variant="line" aria-label={t("project.taskView")}>
            <TabsTrigger value="board">
              <Columns3 aria-hidden />
              {t("project.board")}
            </TabsTrigger>
            <TabsTrigger value="list">
              <List aria-hidden />
              {t("project.list")}
            </TabsTrigger>
          </TabsList>
          <Button
            variant="ghost"
            size="sm"
            disabled
            title={t("project.filtersUnavailable")}
          >
            <Filter aria-hidden />
            {t("project.filter")}
          </Button>
        </div>
        <TabsContent value="board" className="grid min-w-0 gap-4 pt-3">
          <p className="text-sm text-muted-foreground">
            {t("project.boardPreview")}
          </p>
          <ProjectStatuses
            viewer={viewer}
            project={project}
            renderColumn={(_, i) => (i === 0 ? preview : null)}
          />
        </TabsContent>
        <TabsContent value="list" className="grid gap-4 pt-3">
          <p className="text-sm text-muted-foreground">
            {t("project.listPreview")}
          </p>
          <div className="max-w-md">{preview}</div>
        </TabsContent>
      </Tabs>
      <TaskPanel
        taskId={task}
        taskPath={fullPath}
        pageHref={fullPath + (fullQuery.size ? "?" + fullQuery : "")}
        trigger={trigger}
        onClose={closePanel}
      />
    </>
  );
}
