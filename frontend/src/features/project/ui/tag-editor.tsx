import { useTranslations } from "next-intl";
import type { ProjectTag, TagFields } from "@/entities/project/api";
import { Input } from "@/shared/ui";
import { ProjectDialog } from "./project-dialog/project-dialog";

export function TagEditor({
  tag,
  save,
}: {
  tag?: ProjectTag;
  save: (fields: TagFields) => Promise<void>;
}) {
  const t = useTranslations();
  return (
    <ProjectDialog
      title={tag ? t("project.editTag") : t("project.newTag")}
      trigger={tag ? t("common.edit") : t("project.addTag")}
      submitLabel={t("common.save")}
      onSubmit={async (data) =>
        save({
          name: String(data.get("name")).trim(),
          branchPrefix: String(data.get("branchPrefix")).trim(),
          color: String(data.get("color")),
        })
      }
    >
      <label>
        {t("common.name")}
        <Input name="name" defaultValue={tag?.name} required maxLength={80} />
      </label>
      <label>
        {t("project.branchPrefix")}
        <Input
          name="branchPrefix"
          defaultValue={tag?.branchPrefix}
          required
          maxLength={32}
          pattern="[a-z]([a-z0-9]|-)*"
          title={t("project.branchPrefixHint")}
          placeholder="feat"
          autoCapitalize="none"
          spellCheck={false}
        />
      </label>
      <label>
        {t("common.color")}
        <Input
          name="color"
          type="color"
          defaultValue={tag?.color ?? "#64748b"}
        />
      </label>
    </ProjectDialog>
  );
}
