import { z } from "zod";
import { mediaInputSchema } from "@/modules/media-old/schemas";
import { movieInputSchema } from "@/modules/media-structure-movie/schemas";

export const createMediaSchema = z.discriminatedUnion("structure", [
  z.object({
    ...mediaInputSchema.shape,
    ...movieInputSchema.shape,
  }),
]);
