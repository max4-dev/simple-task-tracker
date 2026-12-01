"use client";

import { useTranslations } from "next-intl";

import { ArrowUpRight, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { Button, Dialog, DialogContent, DialogDescription, DialogTitle, toast } from "@/shared/ui";
import type { TaskPanelProps } from "./task-panel.props";
import styles from "./task-panel.module.css";

export function TaskPanel({ taskId, taskPath, pageHref, trigger, onClose }: TaskPanelProps) {
  const t = useTranslations();
  async function copyTaskLink(path: string) {
    try {
      await navigator.clipboard.writeText(
        new URL(path, window.location.origin).href,
      );
      toast.add({ title: t("task.linkCopied"), type: "success" });
    } catch {
      toast.add({ title: t("task.copyLinkError"), type: "error" });
    }
  }
  return (
    <Dialog
      open={!!taskId}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        className={styles.taskPanel}
        overlayClassName={styles.taskBackdrop}
        finalFocus={trigger}
      >
        <div className="grid gap-2 pe-6">
          <DialogTitle>
            {taskId === "preview" ? t("task.previewTaskCard") : t("task.taskCard")}
          </DialogTitle>
          <DialogDescription>
            {t("task.taskPreviewDescription")}
          </DialogDescription>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<Link href={pageHref} />}
          >
            <ArrowUpRight className="rtl:-scale-x-100" aria-hidden />
            {t("task.openAsFullPage")}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => void copyTaskLink(taskPath)}
          >
            <LinkIcon aria-hidden />
            {t("task.copyLink")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
