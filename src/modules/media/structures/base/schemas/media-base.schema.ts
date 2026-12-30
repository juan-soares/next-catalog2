import { z } from "zod";

export const mediaBaseSchema = z.object({
  title: z.string().trim().min(1, "O título é obrigatório"),
  translatedTitle: z
    .string()
    .trim()
    .transform((value) => (value === "" ? null : value))
    .nullable(),
  release: z.coerce.date().nullable(),
  synopsis: z.string().trim().min(1, "A sinopse é obrigatória"),

  mostRecentFranchiseId: z.string().trim().min(1, "A franquia é obrigatória"),

  acquired: z.enum(["true", "false"]).transform((value) => value === "true"),
  consumed: z.enum(["true", "false"]).transform((value) => value === "true"),
});
