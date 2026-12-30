import { z } from "zod";
import { Types } from "mongoose";

export const mediaBaseSchema = z.object({
  title: z.string().trim().min(1, "O título é obrigatório"),
  translatedTitle: z
    .string()
    .trim()
    .transform((value) => (value === "" ? null : value))
    .nullable(),
  release: z.coerce.date().nullable(),
  synopsis: z.string().trim().min(1, "A sinopse é obrigatória"),

  languageIds: z
    .array(
      z
        .string()
        .trim()
        .refine((value) => Types.ObjectId.isValid(value), "ID inválido"),
    )
    .min(1, "Selecione ao menos uma opção."),
  universeIds: z
    .array(
      z
        .string()
        .trim()
        .refine((value) => Types.ObjectId.isValid(value), "ID inválido"),
    )
    .min(1, "Selecione ao menos uma opção."),
  genreIds: z
    .array(
      z
        .string()
        .trim()
        .refine((value) => Types.ObjectId.isValid(value), "ID inválido"),
    )
    .min(1, "Selecione ao menos uma opção."),
  themeIds: z
    .array(
      z
        .string()
        .trim()
        .refine((value) => Types.ObjectId.isValid(value), "ID inválido"),
    )
    .min(1, "Selecione ao menos uma opção."),

  mostRecentFranchiseId: z.string().trim().min(1, "A franquia é obrigatória"),

  acquired: z.enum(["true", "false"]).transform((value) => value === "true"),
  consumed: z.enum(["true", "false"]).transform((value) => value === "true"),
});
