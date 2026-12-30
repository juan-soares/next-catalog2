import { z } from "zod";
import { type MediaStructureKey } from "@/modules/media";
import { mediaBaseSchema } from "@/modules/media/structures/base";

export const movieSchema = mediaBaseSchema.extend({
  structure: z.literal<MediaStructureKey>("movie"),
  resolutionIds: z
    .array(z.string().trim())
    .min(1, "Selecione ao menos uma opção."),
});
