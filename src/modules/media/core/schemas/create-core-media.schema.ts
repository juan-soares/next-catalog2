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

  languageIds: z
    .array(z.string().trim().min(1, "Valor obrigatório."))
    .min(1, "Selecione um idioma."),
  universeIds: z
    .array(z.string().trim().min(1, "Valor obrigatório."))
    .min(1, "Selecione um universo."),
  genreIds: z
    .array(z.string().trim().min(1, "Valor obrigatório."))
    .min(1, "Selecione um genero."),
  themeIds: z
    .array(z.string().trim().min(1, "Valor obrigatório."))
    .min(1, "Selecione uma temática."),

  cover: assetImageSchema,
});
