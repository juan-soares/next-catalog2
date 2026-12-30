import { z } from "zod";
import { Types } from "mongoose";
import { type MediaStructureKey } from "@/modules/media";
import { mediaBaseSchema } from "@/modules/media/structures/base";

export const movieSchema = mediaBaseSchema.extend({
  structure: z.literal<MediaStructureKey>("movie"),
  resolutionIds: z
    .array(
      z
        .string()
        .trim()
        .refine((value) => Types.ObjectId.isValid(value), "ID inválido"),
    )
    .min(1, "Selecione ao menos uma opção."),
});
