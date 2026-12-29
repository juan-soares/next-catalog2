import "server-only";

import type { MediaFilter, MediaStructureKey } from "@/modules/media/types";
import type { ServiceResponse } from "@/shared/types";
import { MEDIA_STRUCTURES_CONFIG } from "@/modules/media/configs";
import { getAttributeListView } from "@/modules/attribute/services";
import { ATTRIBUTE_TYPES_CONFIG } from "@/modules/attribute/config";

export async function getMediaFiltersByStructure(
  structure: MediaStructureKey,
): Promise<ServiceResponse<MediaFilter[]>> {
  try {
    const structureFilters = MEDIA_STRUCTURES_CONFIG[structure].filters;

    const response = await getAttributeListView();

    if (!response.ok) {
      return {
        ok: false,
        message: response.message,
      };
    }

    const filters: MediaFilter[] = structureFilters.map((code) => ({
      ...ATTRIBUTE_TYPES_CONFIG[code],
      values: response.data.filter((attribute) => attribute.type === code),
    }));

    return {
      ok: true,
      data: filters,
    };
  } catch (error) {
    console.error("Erro inesperado em [getMediaFiltersByStructure]: ", error);

    return {
      ok: false,
      message: "Erro ao construir os filtros.",
    };
  }
}
