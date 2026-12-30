import { z } from "zod";
import { assetImageSchema } from "@/modules/assets/schemas";

export const createCoreMediaSchema = z.object({
  title: z.string().trim().min(1, "O título é obrigatório"),
  translatedTitle: z
    .string()
    .trim()
    .transform((value) => value || null)
    .nullable(),

  releaseDate: z.coerce.date({
    error: "A data de lançamento é obrigatória",
  }),

  synopsis: z.string().trim().min(1, "A sinopse é obrigatória"),

  cover: assetImageSchema,
});
