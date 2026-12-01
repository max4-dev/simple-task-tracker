import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { OrganizationPage } from "@/pages/organization/ui";
import { PageLoading } from "@/shared/ui";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("organization.organization") };
}

async function Organization({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrganizationPage id={id} />;
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<PageLoading />}>
      <Organization params={params} />
    </Suspense>
  );
}
