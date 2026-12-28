import z from "zod";
import { assetImageSchema } from "@/modules/assets/schemas";
import { movieInputSchema } from "@/modules/media-structure-movie/schemas";

export const mediaInputSchema = z.object({
  title: z.string().trim().min(1, "O título é obrigatório."),
  releaseDate: z.string(),
  cover: assetImageSchema,
});
z.discriminatedUnion("structure", [
  baseMediaInputSchema.extend({
    structure: z.literal("movie"),
    ...movieInputSchema.shape,
  }),

  baseMediaInputSchema.extend({
    structure: z.literal("game"),
    ...gameInputSchema.shape,
  }),

  baseMediaInputSchema.extend({
    structure: z.literal("episodic"),
    ...episodicInputSchema.shape,
  }),
]);
