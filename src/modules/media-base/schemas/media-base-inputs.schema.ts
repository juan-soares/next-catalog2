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
