import { getCategoryConfigByUrlOrNotFound } from "@/modules/category/server";
import { AddNewItemLink } from "@/shared/components";

type Props = {
  params: Promise<{ categorySlug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { categorySlug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(categorySlug);

  return (
    <div>
      <h1>{category.pluralTitle}</h1>

      <AddNewItemLink baseUrl={category.url} />
    </div>
  );
}
