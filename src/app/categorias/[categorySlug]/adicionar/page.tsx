import { redirect } from "next/navigation";
import { getGroupedAttributesByType } from "@/modules/attribute/server";
import { getCategoryConfigByUrlOrNotFound } from "@/modules/category/server";
import { CreateMovieForm } from "@/modules/media/movie/client";

type Props = {
  params: Promise<{ categorySlug: string }>;
};

export default async function CreateMediaPage({ params }: Props) {
  const { categorySlug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(categorySlug);
  const groupedAttributes = await getGroupedAttributesByType();

  if (!groupedAttributes.ok) {
    redirect("/error");
  }

  return (
    <div>
      <h1>Adicionar {category.singularTitle}</h1>

      {category.structure === "movie" && (
        <CreateMovieForm
          category={category.key}
          attributes={groupedAttributes.data}
        />
      )}
    </div>
  );
}
