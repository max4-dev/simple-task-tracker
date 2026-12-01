import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { ProjectPage } from "@/pages/project/ui";
import { PageLoading } from "@/shared/ui";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("project.project") };
}

type Props = { params: Promise<{ id: string; projectId: string }> };

async function ProjectRoute({ params }: Props) {
  const { id, projectId } = await params;
  return <ProjectPage orgId={id} id={projectId} />;
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<PageLoading />}>
      <ProjectRoute params={params} />
    </Suspense>
  );
}
