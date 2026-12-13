import type { CategoryCode } from "@/modules/media/modules/category/types";
import type { StructureCode } from "@/modules/media/modules/structure/types";

export type Category = {
  code: CategoryCode;
  url: string;
  title: string;
  structure: StructureCode;
};
