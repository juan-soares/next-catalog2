import "server-only";

import type { StructureKey } from "@/modules/media-structure/types";
import type { ServiceResponse } from "@/shared/types";
import type { MediaViewFilter } from "@/modules/media/types";

import { STRUCTURES_CONFIG } from "@/modules/media-structure/configs";
import { getAttributeListView } from "@/modules/attribute/services";
import { ATTRIBUTE_TYPES_CONFIG } from "@/modules/attribute/config";

export async function getFiltersByStructure(
  structure: StructureKey,
): Promise<ServiceResponse<MediaViewFilter[]>> {
  try {
    const filtersKey = STRUCTURES_CONFIG[structure].filters;

    const response = await getAttributeListView();

    if (!response.ok) {
      return {
        ok: false,
        message: response.message,
      };
    }

    const attributes = response.data;

    const customFilters: MediaViewFilter[] = filtersKey.map((key) => {
      const { title, code } = ATTRIBUTE_TYPES_CONFIG[key];

      return {
        legend: title,
        fieldName: code,
        options: attributes
          .filter((attribute) => attribute.type === key)
          .map((attribute) => ({
            value: attribute.id,
            label: attribute.label,
          })),
      };
    });

    const fixedFilters: MediaViewFilter[] = [
      {
        legend: "Aquirido",
        fieldName: "acquired",
        options: [
          { label: "Sim", value: "true" },
          { label: "Não", value: "false" },
        ],
      },
      {
        legend: "Consumido",
        fieldName: "consumed",
        options: [
          { label: "Sim", value: "true" },
          { label: "Não", value: "false" },
        ],
      },
    ];

    return {
      ok: true,
      data: [...customFilters, ...fixedFilters],
    };
  } catch (error) {
    console.log("Erro inesperado em [getFiltersByStructure]:", error);
    return {
      ok: false,
      message: "Erro inesperado ao consultar filtros.",
    };
  }
}
