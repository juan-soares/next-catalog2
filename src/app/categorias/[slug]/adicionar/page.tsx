import { notFound } from "next/navigation";
import { getCategoryBySlug } from "@/modules/media-category/services";
import { MediaFormByStructure } from "@/modules/media/components";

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

  const attributes = {
    languages:[];
    
  }

  return (
    <div>
      <h1>Adicionar {category.singularTitle}</h1>

      <MediaFormByStructure structure={category.structure} attributes={attributes}/>
    </div>
  );
}
