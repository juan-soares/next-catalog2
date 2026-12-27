import { getCategoryConfigByUrlOrNotFound } from "@/modules/category/services";
import { MediaFilters, MediaList } from "@/modules/media/components";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(slug);

  return (
    <div>
      <h1>{category.pluralTitle}</h1>

      <MediaFilters structure={category.structure} />

      <MediaList list={[]} baseUrl={category.url} />
    </div>
  );
}
