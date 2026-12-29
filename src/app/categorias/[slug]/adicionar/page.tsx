import { getCategoryConfigByUrlOrNotFound } from "@/modules/category/services";
import { CreateMediaForm } from "@/modules/media/components";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CreateMediaPage({ params }: Props) {
  const { slug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(slug);

  return (
    <div>
      <h1>Adicionar {category.singularTitle}</h1>

      <CreateMediaForm
        categoryKey={category.key}
        structure={category.structure}
      />
    </div>
  );
}
