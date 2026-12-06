import { LanguagesIcon } from "lucide-react";
import type {
  AttributeType,
  AttributeTypeCode,
} from "@/modules/attribute/types";

export const ATTRIBUTE_TYPES_CONFIG = {
  language: {
    code: "language",
    title: "Idiomas",
    singularTitle: "Idioma",
    Icon: LanguagesIcon,
  },
} satisfies Record<AttributeTypeCode, AttributeType>;
