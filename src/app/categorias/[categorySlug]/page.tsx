import { redirect } from "next/navigation";

import { getCategoryConfigByUrlOrNotFound } from "@/modules/media-category/services";
import { getFiltersByStructure } from "@/modules/media-structure/services";
import { MediaFilters, MediaList } from "@/modules/media/components";
import { getMediaListViewByCategory } from "@/modules/media/services";
import { AddNewItemLink } from "@/shared/components";

type Props = {
  params: Promise<{ categorySlug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { categorySlug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(categorySlug);

  const [fResponse, mResponse] = await Promise.all([
    getFiltersByStructure(category.structure),
    getMediaListViewByCategory(category.key),
  ]);

  if (!fResponse.ok || !mResponse.ok) {
    console.error("Ocorreu um erro ao carregar os dados da página");
    redirect("/error");
  }

  const filters = fResponse.data;
  const medias = mResponse.data;

  return (
    <div>
      <h1>{category.pluralTitle}</h1>

      <AddNewItemLink baseUrl={category.url} />

      <MediaFilters filters={filters} />

      <MediaList list={medias} />
    </div>
  );
}
