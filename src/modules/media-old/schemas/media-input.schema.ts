import z from "zod";
import { assetImageSchema } from "@/modules/assets/schemas";

export const mediaInputSchema = z.object({
  title: z.string().trim().min(1, "O título é obrigatório."),
  releaseDate: z.string(),
  cover: assetImageSchema,
});
