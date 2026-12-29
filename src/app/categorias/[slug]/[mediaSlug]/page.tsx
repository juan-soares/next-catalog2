import { notFound } from "next/navigation";
import { MediaDetails } from "@/modules/media/components";
import { getMediaDetailsByUrl } from "@/modules/media/services";
import { getCategoryConfigByUrlOrNotFound } from "@/modules/category/services";

type Props = {
  params: Promise<{ slug: string; mediaSlug: string }>;
};

export default async function MediaPage({ params }: Props) {
  const { slug: categorySlug, mediaSlug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(categorySlug);

  const response = await getMediaDetailsByUrl(`${category.url}/${mediaSlug}`);

  if (!response.ok) {
    notFound();
  }

  const media = response.data;

  return (
    <div>
      <MediaDetails media={media} />
    </div>
  );
}
