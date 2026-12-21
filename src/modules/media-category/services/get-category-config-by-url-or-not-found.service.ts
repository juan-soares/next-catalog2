import "server-only";

import { notFound } from "next/navigation";

import type { CategoryConfig } from "@/modules/media-category/types";

import { CATEGORIES_CONFIG_LIST } from "@/modules/media-category/consts";

export async function getCategoryConfigByUrlOrNotFound(
  slug: string,
): Promise<CategoryConfig> {
  const category = CATEGORIES_CONFIG_LIST.find(
    (category) => category.url === `/categorias/${slug}`,
  );

  if (!category) {
    notFound();
  }

  return category;
}
