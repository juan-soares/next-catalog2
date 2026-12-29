import { z } from "zod";

import type { MediaStructureKey } from "@/modules/media/types";

import { mediaBaseInputsSchema } from "@/modules/media-base/schemas";
import { MOVIE_CONFIG } from "@/modules/media-movie/configs";

export const movieInputsSchema = mediaBaseInputsSchema.extend({
  category: z.enum(MOVIE_CONFIG.categories),
  structure: z.literal<MediaStructureKey>("movie"),

  resolutionIds: z
    .array(z.string().trim().min(1, "A resolução não pode ser vazia."))
    .min(1, "Selecione uma resolução."),
});
