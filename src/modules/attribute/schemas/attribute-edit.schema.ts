import { z } from "zod";
import { attributeInputSchema } from "@/modules/attribute/schemas";

export const attributeEditSchema = z.object({
  ...attributeInputSchema.shape,
  id: z
    .string()
    .trim()
    .regex(/^[a-f\d]{24}$/i, "ID inválido."),
});
