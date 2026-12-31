import type { ServiceResponse } from "@/shared/types";

export async function getMediaCatalogFilters(
  structure: MediaStructureKey,
): Promise<ServiceResponse<unknown>> {
  try {
    return {
      ok: true,
      data: [],
    };
  } catch (error) {
    console.error("Erro inesperado em []: ", error);

    return {
      ok: false,
      message: "Falha ao consultar filtros.",
    };
  }
}
