import { notFound } from "next/navigation";

import { getCategoryBySlug } from "@/modules/media-category/services";
import { COMPONENTS_BY_STRUCTURE_CONFIG } from "@/modules/media-structure/configs";

type Props = {
  params: Promise<{ slug: string; media: string }>;
  searchParams: Promise<{ tab?: string }>;
};

export default async function MediaPage({ params, searchParams }: Props) {
  const [{ slug: categorySlug, media: mediaSlug }, { tab }] = await Promise.all(
    [params, searchParams],
  );

  const response = getCategoryBySlug(categorySlug);

  if (!response.ok) {
    notFound();
  }

  const MediaPageByStructure =
    COMPONENTS_BY_STRUCTURE_CONFIG[response.data.structure].media;

  return <MediaPageByStructure slug={mediaSlug} currentTab={tab} />;
}
