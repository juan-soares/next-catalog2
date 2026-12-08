import { z } from "zod";
import { ATTRIBUTE_TYPES_CODE_LIST } from "@/modules/attribute/config";

export const attributeInputSchema = z.object({
  type: z.enum(ATTRIBUTE_TYPES_CODE_LIST),
  label: z.string().trim().min(1, "O campo Valor é obrigatório."),
  description: z.string().trim().min(1, "O campo Descrição é obrigatório."),
});
