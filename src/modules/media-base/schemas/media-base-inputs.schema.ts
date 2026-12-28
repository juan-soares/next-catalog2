import { z } from "zod";
import { assetImageSchema } from "@/modules/assets/schemas";

export const mediaBaseInputsSchema = z.object({
  title: z.string().trim().min(1, "O título é obrigatório."),
  translatedTitle: z
    .string()
    .trim()
    .transform((value) => value || null),
  releaseDate: z.string().min(1, "A data é obrigatória."),

  cover: assetImageSchema,
});
