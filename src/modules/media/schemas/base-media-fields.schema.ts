import { z } from "zod";
import { assetImageSchema, assetVideoSchema } from "@/modules/assets/schemas";

export const baseMediaFieldsSchema = z.object({
  title: z.string().trim().min(1, "O título é obrigatório."),
  translatedTitle: z.string().transform((value) => value.trim() || null),
  release: z.string().min(1, "A data de lançamento é obrigatória."),
  synopsis: z.string().trim().min(1, "A sinopse é obrigatória."),

  cover: assetImageSchema,
  trailer: assetVideoSchema.optional(),
  gallery: z.array(assetImageSchema).default([]),

  universeIds: z.array(
    z.string().min(1, "Ao menos um universo é obrigatório."),
  ),
  languageIds: z.array(z.string().min(1, "Ao menos um idioma é obrigatório.")),
  genreIds: z.array(z.string().min(1, "Ao menos um idioma é obrigatório.")),
  themeIds: z.array(z.string().min(1, "Ao menos uma temática é obrigatória.")),

  sequelMediaId: z.string().transform((value) => value.trim() || null),

  mostRecentFranchiseId: z.string().min(1, "A franquia é obrigatória."),
});
