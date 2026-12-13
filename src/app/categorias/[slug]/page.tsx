import { notFound, redirect } from "next/navigation";
import { getCategoryByUrl } from "@/modules/media/modules/category/services";
import { getMediasViewByCategory } from "@/modules/media/services";
import { MediaList } from "@/modules/media/components";
import { AddNewItemLink } from "@/shared/components/UI";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { slug: categorySlug } = await params;

  const cResponse = getCategoryByUrl(`/categorias/${categorySlug}`);

  if (!cResponse.ok) {
    notFound();
  }

  const category = cResponse.data;

  const mResponse = await getMediasViewByCategory(category.code);

  if (!mResponse.ok) {
    redirect("/error");
  }

  const medias = mResponse.data;

  return (
    <div>
      <h1>{category.title}</h1>

      <AddNewItemLink baseUrl={category.url} />

      <MediaList medias={medias} />
    </div>
  );
}
