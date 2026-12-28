import { redirect } from "next/navigation";

import { getCategoryConfigByUrlOrNotFound } from "@/modules/category/services";
import { MediaFilters, MediaList } from "@/modules/media/components";
import { getMediaViewListByCategory } from "@/modules/media/services";
import { AddNewItemLink } from "@/shared/components";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(slug);

  const response = await getMediaViewListByCategory(category.key);

  if (!response.ok) {
    redirect("/error");
  }

  const list = response.data;

  return (
    <div>
      <h1>{category.pluralTitle}</h1>

      <AddNewItemLink baseUrl={category.url} />

      <MediaFilters structure={category.structure} />

      <MediaList list={list} baseUrl={category.url} />
    </div>
  );
}
