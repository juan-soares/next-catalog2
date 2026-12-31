import { getCategoryConfigByUrlOrNotFound } from "@/modules/category/server";
import {
  MediaCatalogAside,
  MediaCatalogHeader,
  MediaCatalogMain,
  MediaFilters,
  MediaList,
} from "@/modules/media/features/catalog/client";

type Props = {
  params: Promise<{ categorySlug: string }>;
  searchParams: Promise<{ sort?: string }>;
};

export default async function CategoryPage({ params, searchParams }: Props) {
  const { categorySlug } = await params;
  const { sort } = await searchParams;

  const category = await getCategoryConfigByUrlOrNotFound(categorySlug);

  const { structure } = category;

  return (
    <div>
      <MediaCatalogHeader sort={sort ?? ""} title={category.pluralTitle} />

      <MediaCatalogAside>
        <MediaFilters groups={[]} />
      </MediaCatalogAside>

      <MediaCatalogMain>
        <MediaList categoryUrl={category.url} list={[]} />
      </MediaCatalogMain>
    </div>
  );
}
