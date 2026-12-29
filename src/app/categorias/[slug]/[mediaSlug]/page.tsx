import { notFound } from "next/navigation";
import { getMediaDetailsByUrl } from "@/modules/media/services";
import { getCategoryConfigByUrlOrNotFound } from "@/modules/category/services";
import { CurrentTab } from "@/modules/media/features/tabs/components";
import { getCurrentTabByParam } from "@/modules/media/features/tabs/services";
import { MediaHero } from "@/modules/media/components";

type Props = {
  params: Promise<{ slug: string; mediaSlug: string }>;
  searchParams: Promise<{ tab?: string }>;
};

export default async function MediaPage({ params, searchParams }: Props) {
  const { slug: categorySlug, mediaSlug } = await params;
  const { tab } = await searchParams;

  const category = await getCategoryConfigByUrlOrNotFound(categorySlug);
  const currentTab = await getCurrentTabByParam(tab);

  const response = await getMediaDetailsByUrl(`${category.url}/${mediaSlug}`);

  if (!response.ok) {
    notFound();
  }

  const media = response.data;

  console.log(media);

  return (
    <div>
      <MediaHero {...media} />
      <CurrentTab current={currentTab} media={media} />
    </div>
  );
}
