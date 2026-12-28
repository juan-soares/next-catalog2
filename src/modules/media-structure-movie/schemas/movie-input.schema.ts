import { z } from "zod";
import { MOVIE_CONFIG } from "@/modules/media-structure-movie/configs";

export const movieInputSchema = z.object({
  category: z.enum(MOVIE_CONFIG.categories),
  structure: z.literal("movie"),
});
