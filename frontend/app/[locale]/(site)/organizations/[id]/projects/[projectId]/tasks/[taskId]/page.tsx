import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { TaskPage } from "@/pages/task/ui";
import { PageLoading } from "@/shared/ui";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("task.taskCard") };
}
type Props = {
  params: Promise<{ id: string; projectId: string; taskId: string }>;
};
async function TaskRoute({ params }: Props) {
  const { id, projectId, taskId } = await params;
  return <TaskPage orgId={id} projectId={projectId} taskId={taskId} />;
}
export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<PageLoading />}>
      <TaskRoute params={params} />
    </Suspense>
  );
}
