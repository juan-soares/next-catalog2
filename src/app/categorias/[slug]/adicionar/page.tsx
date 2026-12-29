import { redirect } from "next/navigation";
import { getAttributeListView } from "@/modules/attribute/services";
import { getCategoryConfigByUrlOrNotFound } from "@/modules/category/services";
import { getAllFranchisesView } from "@/modules/franchise/services";
import { CreateMediaForm } from "@/modules/media/components";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CreateMediaPage({ params }: Props) {
  const { slug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(slug);
  const [attributesResponse, franchisesResponse] = await Promise.all([
    getAttributeListView(),
    getAllFranchisesView(),
  ]);

  if (!attributesResponse.ok || !franchisesResponse.ok) {
    redirect("/error");
  }

  return (
    <div>
      <h1>Adicionar {category.singularTitle}</h1>

      <CreateMediaForm
        categoryKey={category.key}
        structure={category.structure}
        franchises={franchisesResponse.data}
        attributes={attributesResponse.data}
      />
    </div>
  );
}
