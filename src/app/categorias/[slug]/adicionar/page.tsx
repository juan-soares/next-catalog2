import { notFound } from "next/navigation";
import { getCategoryBySlug } from "@/modules/media-category/services";
import { COMPONENTS_BY_STRUCTURE_CONFIG } from "@/modules/media-structure/configs";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CreateMediaPage({ params }: Props) {
  const { slug } = await params;

  const response = getCategoryBySlug(slug);

  if (!response.ok) {
    notFound();
  }

  const category = response.data;

  const CreateMediaForm =
    COMPONENTS_BY_STRUCTURE_CONFIG[category.structure].create;

  return (
    <div>
      <h1>Adicionar {category.singularTitle}</h1>

      <CreateMediaForm category={category.key} />
    </div>
  );
}
