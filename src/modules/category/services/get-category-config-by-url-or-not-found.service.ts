import { notFound } from "next/navigation";

import {
  CATEGORIES_CONFIG_LIST,
  type CategoryConfig,
} from "@/modules/category";

export async function getCategoryConfigByUrlOrNotFound(
  slug: string,
): Promise<CategoryConfig> {
  const config = CATEGORIES_CONFIG_LIST.find(
    (category) => category.url === `/categorias/${slug}`,
  );

  if (!config) {
    notFound();
  }

  return config;
}
