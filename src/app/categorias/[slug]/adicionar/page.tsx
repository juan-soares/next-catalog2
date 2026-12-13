import { notFound } from "next/navigation";
import { getCategoryByUrl } from "@/modules/media/modules/category/services";
import { CreateMediaByStructureForm } from "@/modules/media/components";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function AddMediaPage({ params }: Props) {
  const { slug } = await params;

  const cResponse = getCategoryByUrl(`/categorias/${slug}`);

  if (!cResponse.ok) {
    notFound();
  }

  const category = cResponse.data;

  return (
    <div>
      <h1>Adicionar {category.title}</h1>

      <CreateMediaByStructureForm
        category={category.code}
        structure={category.structure}
      />
    </div>
  );
}
