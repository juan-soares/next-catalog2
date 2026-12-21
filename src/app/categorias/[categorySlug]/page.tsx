import { getCategoryConfigByUrlOrNotFound } from "@/modules/media-category/services";
import { getFiltersByStructure } from "@/modules/media-structure/services";
import { MediaFilters } from "@/modules/media/components";
import { redirect } from "next/navigation";

type Props = {
  params: Promise<{ categorySlug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { categorySlug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(categorySlug);

  const fResponse = await getFiltersByStructure(category.structure);

  if (!fResponse.ok) {
    console.error(fResponse.message);
    redirect("/error");
  }

  const filters = fResponse.data;

  return (
    <div>
      <h1>{category.pluralTitle}</h1>

      <MediaFilters filters={filters} />
    </div>
  );
}
