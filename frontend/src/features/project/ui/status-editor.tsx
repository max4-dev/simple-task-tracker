import { useTranslations } from "next-intl";
import type { ProjectStatus, StatusFields } from "@/entities/project/api";
import { Input, SelectField } from "@/shared/ui";
import { ProjectDialog } from "./project-dialog/project-dialog";
import { STATUS_CATEGORIES } from "@/entities/project/model";

export function StatusEditor({
  status,
  save,
  onClose,
}: {
  onClose?: () => void;
  status?: ProjectStatus;
  save: (fields: StatusFields) => Promise<void>;
}) {
  const t = useTranslations();
  const name = status?.defaultNameKey ? t(STATUS_CATEGORIES[status.defaultNameKey]) : status?.name;
  return (
    <ProjectDialog
      title={status ? t("project.editStatus") : t("project.newStatus")}
      trigger={status ? undefined : t("project.addStatus")}
      open={status ? true : undefined}
      onOpenChange={(open) => {
        if (!open) onClose?.();
      }}
      submitLabel={t("common.save")}
      onSubmit={async (data) =>
        save({
          name: status && data.get("name") === name ? status.name : String(data.get("name")).trim(),
          category: data.get("category") as StatusFields["category"],
          color: String(data.get("color")),
        })
      }
    >
      <label>
        {t("common.name")}
        <Input
          name="name"
          defaultValue={name}
          required
          maxLength={80}
        />
      </label>
      <SelectField
        label={t("common.category")}
        name="category"
        defaultValue={status?.category ?? "TODO"}
        items={Object.entries(STATUS_CATEGORIES).map(([value, key]) => ({ value, label: t(key) }))}
      />
      <label>
        {t("common.color")}
        <Input
          name="color"
          type="color"
          defaultValue={status?.color ?? "#64748b"}
        />
      </label>
    </ProjectDialog>
  );
}
