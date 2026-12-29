import { z } from "zod";
import { assetImageSchema, assetVideoSchema } from "@/modules/assets/schemas";

export const mediaBaseInputsSchema = z.object({
  title: z.string().trim().min(1, "O título é obrigatório."),
  translatedTitle: z
    .string()
    .trim()
    .transform((value) => value || null),
  releaseDate: z.string().min(1, "A data é obrigatória."),
  synopsis: z.string().trim().min(1, "A sinopse é obrigatória."),

  cover: assetImageSchema,
  trailer: assetVideoSchema.nullish().transform((value) => value ?? null),

  languageIds: z
    .array(z.string().trim().min(1, "Um idioma é obrigatório."))
    .min(1, "Selecione pelo menos um idioma."),
  universeIds: z
    .array(z.string().trim().min(1, "Um universo é obrigatório."))
    .min(1, "Selecione pelo menos um universo."),
  genreIds: z
    .array(z.string().trim().min(1, "Um genero é obrigatório."))
    .min(1, "Selecione pelo menos um genero."),
  themeIds: z
    .array(z.string().trim().min(1, "Uma temática é obrigatória."))
    .min(1, "Selecione pelo menos uma temática."),

  mostRecentFranchiseId: z.string().min(1, "Uma franquia é obrigatória."),

  acquired: z
    .enum(["true", "false"], {
      error: "Status inválido",
    })
    .transform((value) => value === "true"),

  consumed: z
    .enum(["true", "false"], {
      error: "Status inválido",
    })
    .transform((value) => value === "true"),
});
