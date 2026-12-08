import { ATTRIBUTE_TYPES_CONFIG } from "@/modules/attribute/config";

export const ATTRIBUTE_TYPES_LIST = Object.values(ATTRIBUTE_TYPES_CONFIG).sort(
  (a, b) => a.title.localeCompare(b.title, "pt-BR"),
);
