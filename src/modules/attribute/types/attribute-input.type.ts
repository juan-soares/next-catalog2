import { z } from "zod";
import { attributeInputSchema } from "@/modules/attribute/schemas";

export type AttributeInput = z.infer<typeof attributeInputSchema>;
