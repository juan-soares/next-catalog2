import { z } from "zod";

export const deleteAttributeSchema = z.object({
  id: z.string().trim().min(1, "O campo Id é obrigatório."),
});
