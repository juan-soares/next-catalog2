import { z } from "zod";
import { CATEGORY_CODE_LIST } from "@/modules/media/modules/category/config";

export const mediaBaseFieldsSchema = z.object({
  category: z.enum(CATEGORY_CODE_LIST),

  title: z.string().min(1, "O título é obrigatório."),
  translatedTitle: z.string().optional(),
  release: z.iso.date({
    error: "Informe uma data válida.",
  }),
  synopsis: z.string().min(1, "A sinópse é obritagória."),

  universeIds: z.array(z.string().min(1, "Um universo é obrigatório.")),
  languageIds: z.array(z.string().min(1, "Um idioma é obrigatório.")),
  genreIds: z.array(z.string().min(1, "Um gênero é obrigatório.")),
  themeIds: z.array(z.string().min(1, "Um tema é obrigatório.")),

  mostRecentFranchiseId: z.string().min(1, "A franquia é obrigatória."),
});
