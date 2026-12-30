import { z } from "zod";

export const mediaBaseSchema = z.object({
  title: z.string().trim().min(1, "O título é obrigatório"),
});
