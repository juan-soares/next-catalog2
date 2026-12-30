import { z } from "zod";
import { createCoreMediaSchema } from "@/modules/media/core";
import { MOVIE_CATEGORIES_CONFIG } from "@/modules/media/movie";

export const createMovieSchema = createCoreMediaSchema.extend({
  category: z.enum(MOVIE_CATEGORIES_CONFIG),
  resolutionIds: z
    .array(z.string().trim().min(1, "Valor obrigatório."))
    .min(1, "Selecione uma resolução."),
});
