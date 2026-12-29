import { z } from "zod";

export const deleteMediaSchema = z.object({
  id: z.string().trim().min(1, "O id é obrigatório."),
});
