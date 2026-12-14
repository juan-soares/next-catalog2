import { notFound } from "next/navigation";
import { getCategoryBySlug } from "@/modules/media-category/services";
import { AddNewItemLink } from "@/shared/components";
import { MediaList } from "@/modules/media/components";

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

  return (
    <div>
      <h1>{category.singularTitle}</h1>

      <AddNewItemLink baseUrl={category.url} />

      <MediaList list={[]} />
    </div>
  );
}
