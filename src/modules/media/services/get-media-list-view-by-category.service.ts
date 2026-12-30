import type { ServiceResponse } from "@/shared/types";
import type { CategoryKey } from "@/modules/category";
import type { MediaViewListItem } from "@/modules/media";

export async function getMediaListViewByCategory(
  category: CategoryKey,
): Promise<ServiceResponse<MediaViewListItem[]>> {
  try {
    return {
      ok: true,
      data: [],
    };
  } catch (error) {
    console.error("Erro inesperado em [getMediaListViewByCategory]: ", error);

    return {
      ok: false,
      message: "Falha ao consultar mídias por categoria.",
    };
  }
}
