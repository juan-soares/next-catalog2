import { redirect } from "next/navigation";
import { getAttributeListView } from "@/modules/attribute/server";
import { getCategoryConfigByUrlOrNotFound } from "@/modules/category/server";
import { getAllFranchisesView } from "@/modules/franchise/server";
import { CreateMediaForm } from "@/modules/media/client";

type Props = {
  params: Promise<{ categorySlug: string }>;
};

export default async function CreateMediaPage({ params }: Props) {
  const { categorySlug } = await params;

  const category = await getCategoryConfigByUrlOrNotFound(categorySlug);

  const [attributes, franchises] = await Promise.all([
    getAttributeListView(),
    getAllFranchisesView(),
  ]);

  if (!attributes.ok || !franchises.ok) {
    redirect("/error");
  }

  return (
    <div>
      <h1>Adicionar {category.singularTitle}</h1>

      <CreateMediaForm
        category={category}
        attributes={attributes.data}
        franchises={franchises.data}
      />
    </div>
  );
}
