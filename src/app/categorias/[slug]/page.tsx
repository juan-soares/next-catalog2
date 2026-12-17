import { notFound } from "next/navigation";
import { getCategoryBySlug } from "@/modules/media-category/services";
import { AddNewItemLink } from "@/shared/components";
import { MediaList } from "@/modules/media/components";
import { COMPONENTS_BY_STRUCTURE_CONFIG } from "@/modules/media-structure/configs";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  const response = getCategoryBySlug(slug);
  if (!response.ok) {
    notFound();
  }

  const category = response.data;

  const CategoryPageByStructure =
    COMPONENTS_BY_STRUCTURE_CONFIG[category.structure].list;

  return <CategoryPageByStructure category={category} />;
}
