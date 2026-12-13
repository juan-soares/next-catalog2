import "server-only";

import type { Category } from "@/modules/media-category/types";

import { ServiceResponse } from "@/shared/types";
import { CATEGORY_LIST } from "@/modules/media-category/consts";

export function getCategoryBySlug(slug: string): ServiceResponse<Category> {
  const category = CATEGORY_LIST.find((category) => category.slug === slug);

  if (!category) {
    return {
      ok: false,
      message: `Categoria de slug ${slug} não encontrada.`,
    };
  }

  return {
    ok: true,
    data: category,
  };
}
