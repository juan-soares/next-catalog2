import "server-only";

import type { Category } from "@/modules/media/modules/category/types";
import type { ServiceResponse } from "@/shared/types";

import { CATEGORY_LIST } from "@/modules/media/modules/category/consts";

export function getCategoryByUrl(url: string): ServiceResponse<Category> {
  const category = CATEGORY_LIST.find((category) => category.url === url);

  if (!category) {
    console.error(
      `Erro em [getCategoryByUrl]: categoria de url ${url} inexistente.`,
    );
    return {
      ok: false,
      message: "Categoria não encontrada.",
    };
  }

  return {
    ok: true,
    data: category,
  };
}
