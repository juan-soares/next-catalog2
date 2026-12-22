import { z } from "zod";

import { STRUCTURES_CONFIG } from "@/modules/media-structure/configs";

export const createMovieSchema = z.object({
  structure: z.literal("movie"),
  category: z.enum(STRUCTURES_CONFIG["movie"].categories),
});
