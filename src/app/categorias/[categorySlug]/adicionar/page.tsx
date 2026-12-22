import { getCategoryConfigByUrlOrNotFound } from "@/modules/media-category/services";
import { STRUCTURES_CONFIG } from "@/modules/media-structure/configs";

type Props = {
  params: Promise<{ categorySlug: string }>;
};

export default async function AddMediaPage({ params }: Props) {
  const { categorySlug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(categorySlug);
  const { singularTitle, structure } = category;

  const CreateForm = STRUCTURES_CONFIG[structure].createForm;

  return (
    <div>
      <h1>Adicionar {singularTitle}</h1>

      <CreateForm category={category.key} />
    </div>
  );
}
