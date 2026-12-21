import { notFound } from "next/navigation";

import type { Category } from "@/modules/media-category/types";

import { CATEGORY_LIST } from "@/modules/media-category/consts";

export async function getCategoryByUrlOrNotFound(
  slug: string,
): Promise<Category> {
  const category = CATEGORY_LIST.find(
    (category) => category.url === `/categorias/${slug}`,
  );

  if (!category) {
    notFound();
  }

  return category;
}
