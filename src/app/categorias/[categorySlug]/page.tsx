import { redirect } from "next/navigation";
import { getCategoryConfigByUrlOrNotFound } from "@/modules/category/server";
import { MediaList } from "@/modules/media/client";
import { getMediaListViewByCategory } from "@/modules/media/services";

type Props = {
  params: Promise<{ categorySlug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { categorySlug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(categorySlug);

  const response = await getMediaListViewByCategory(category.key);

  if (!response.ok) {
    redirect("/error");
  }

  const medias = response.data;

  return (
    <div>
      <h1>{category.singularTitle}</h1>

      <MediaList list={medias} categoryUrl={category.url} />
    </div>
  );
}
