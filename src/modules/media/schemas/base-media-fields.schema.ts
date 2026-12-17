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

  acquired: z.enum(["true", "false"]).transform((value) => value === "true"),
  consumed: z.enum(["true", "false"]).transform((value) => value === "true"),
});
