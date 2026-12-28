import "server-only";

import type { StructureKey } from "@/modules/media-structure/types";
import type { ServiceResponse } from "@/shared/types";
import type { MediaFilterView } from "@/modules/media-old/types";

import { STRUCTURES_CONFIG } from "@/modules/media-structure/configs";
import { getAttributeListView } from "@/modules/attribute/services";
import { ATTRIBUTE_TYPES_CONFIG } from "@/modules/attribute/config";

export async function getStructureFilters(
  structure: StructureKey,
): Promise<ServiceResponse<MediaFilterView[]>> {
  try {
    const filtersCode = STRUCTURES_CONFIG[structure].filters;

    const response = await getAttributeListView();

    if (!response.ok) {
      return {
        ok: false,
        message: response.message,
      };
    }

    const attributes = response.data;

    const filters: MediaFilterView[] = filtersCode.map((code) => ({
      ...ATTRIBUTE_TYPES_CONFIG[code],
      values: attributes.filter((value) => value.type === code),
    }));

    return {
      ok: true,
      data: filters,
    };
  } catch (error) {
    console.error("Erro inesperado em [getAttributeListView]:", error);

    return {
      ok: false,
      message: "Não foi possível construir os filtros. Tente novamente.",
    };
  }
}
