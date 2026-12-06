import { LucideIcon } from "lucide-react";
import type { AttributeTypeCode } from "@/modules/attribute/types";

export type AttributeType = {
  code: AttributeTypeCode;
  title: string;
  singularTitle: string;
  Icon: LucideIcon;
};
