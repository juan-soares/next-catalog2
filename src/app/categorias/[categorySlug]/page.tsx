import { redirect } from "next/navigation";

import { getAllFranchisesView } from "@/modules/franchise/services";
import { getCategoryByUrlOrNotFound } from "@/modules/media-category/services";
import { MediaFilters, MediaList } from "@/modules/media/components";
import { getMediaFiltersByStructure } from "@/modules/media-structure/services";

type Props = {
  params: Promise<{ categorySlug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { categorySlug } = await params;

  const category = await getCategoryByUrlOrNotFound(categorySlug);

  const [fResponse, filtersResponse] = await Promise.all([
    getAllFranchisesView(),
    getMediaFiltersByStructure(category.structure),
  ]);

  if (!fResponse.ok || !filtersResponse.ok) {
    console.error("Erro ao consultar filtros ou franquias.");
    redirect("/error");
  }

  const franchises = fResponse.data;
  const filters = filtersResponse.data;

  return (
    <div>
      <h1>{category.pluralTitle}</h1>

      <MediaFilters filters={filters} franchises={franchises} />
      <MediaList list={[]} />
    </div>
  );
}
