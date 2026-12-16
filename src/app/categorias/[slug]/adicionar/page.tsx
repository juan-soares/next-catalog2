import { notFound, redirect } from "next/navigation";
import { getCategoryBySlug } from "@/modules/media-category/services";
import { MediaFormByStructure } from "@/modules/media/components";
import { getGroupedAttributesByType } from "@/modules/attribute/services";

import { BaseMediaView } from "@/modules/media/types";

type Props = {
  params: Promise<{ slug: string }>;
};
export default async function CreateMediaPage({ params }: Props) {
  const { slug } = await params;

  const [response, aResponse] = await Promise.all([
    getCategoryBySlug(slug),
    getGroupedAttributesByType(),
  ]);

  if (!response.ok) {
    notFound();
  }

  if (!aResponse.ok) {
    redirect("/error");
  }

  const category = response.data;
  const attributes = aResponse.data;

  const medias: BaseMediaView[] = [];

  return (
    <div>
      <h1>Adicionar {category.singularTitle}</h1>

      <MediaFormByStructure
        structure={category.structure}
        attributes={attributes}
        medias={medias}
      />
    </div>
  );
}
