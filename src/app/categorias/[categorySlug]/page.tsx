import { redirect } from "next/navigation";
import { AddNewItemLink } from "@/shared/components";
import { getCategoryConfigByUrlOrNotFound } from "@/modules/category/server";
import { getMediaListViewByCategory } from "@/modules/media/server";
import { getAttributeListView } from "@/modules/attribute/server";
import { getAllFranchisesView } from "@/modules/franchise/server";
import { MediaFilters, MediaList } from "@/modules/media/client";

type Props = {
  params: Promise<{ categorySlug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { categorySlug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(categorySlug);

  const [medias, attributes, franchises] = await Promise.all([
    getMediaListViewByCategory(category.key),
    getAttributeListView(),
    getAllFranchisesView(),
  ]);

  if (!medias.ok || !attributes.ok || !franchises.ok) {
    redirect("/error");
  }

  return (
    <div>
      <h1>{category.pluralTitle}</h1>

      <AddNewItemLink baseUrl={category.url} />

      <MediaFilters
        structure={category.structure}
        attributes={attributes.data}
        franchises={franchises.data}
      />
      <MediaList list={medias.data} categoryUrl={category.url} />
    </div>
  );
}
