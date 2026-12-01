"use client";

import { useTranslations } from "next-intl";

import { cn } from "cn";
import styles from "./project-dialog.module.css";
import { getProjectError } from "../../model";
import type { ProjectDialogProps } from "./project-dialog.props";
import { useRef, useState } from "react";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui";

export function ProjectDialog({
  title,
  description,
  trigger,
  triggerLabel,
  open: controlledOpen,
  onOpenChange,
  submitLabel,
  children,
  variant = "outline",
  disabled,
  destructive,
  onSubmit,
  onOpen,
  className,
  ...props
}: ProjectDialogProps) {
  const t = useTranslations();
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  function setOpen(next: boolean) {
    setInternalOpen(next);
    onOpenChange?.(next);
  }
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false);
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (busy.current) return;
        setError("");
        if (next) onOpen?.();
        setOpen(next);
      }}
    >
      {trigger && (
        <DialogTrigger
          disabled={disabled}
          render={
            <Button
              variant={variant}
              size={triggerLabel ? "icon-xs" : "sm"}
              aria-label={triggerLabel}
              title={triggerLabel}
            />
          }
        >
          {trigger}
        </DialogTrigger>
      )}
      <DialogContent
        className="max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto rounded-2xl p-5 data-open:duration-200 data-closed:duration-150 motion-reduce:animate-none sm:p-6"
        overlayClassName="motion-reduce:animate-none"
        showCloseButton={!pending}
      >
        <DialogTitle className="pe-8">{title}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}
        <form
          {...props}
          className={cn("grid gap-5", className)}
          aria-busy={pending}
          onInvalidCapture={(event) => {
            const field = event.target;
            if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
              field.setCustomValidity(t(field.validity.valueMissing ? "common.requiredField" : "common.checkTheFormFields"));
            }
            props.onInvalidCapture?.(event);
          }}
          onInputCapture={(event) => {
            const field = event.target;
            if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) field.setCustomValidity("");
            props.onInputCapture?.(event);
          }}
          onSubmit={async (event) => {
            event.preventDefault();
            if (busy.current) return;
            const data = new FormData(event.currentTarget);
            busy.current = true;
            setPending(true);
            setError("");
            try {
              await onSubmit(data);
              setOpen(false);
            } catch (cause) {
              setError(t(getProjectError(cause)));
            } finally {
              busy.current = false;
              setPending(false);
            }
          }}
        >
          {children && (
            <fieldset disabled={pending} className={styles.fields}>
              {children}
            </fieldset>
          )}
          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
          <DialogFooter className="border-t border-border/70 pt-4">
            <DialogClose
              disabled={pending}
              render={<Button type="button" variant="ghost" />}
            >
              {t("common.cancel")}
            </DialogClose>
            <Button
              type="submit"
              variant={destructive ? "destructive" : "default"}
              disabled={pending}
            >
              {pending ? t("project.saving") : submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
