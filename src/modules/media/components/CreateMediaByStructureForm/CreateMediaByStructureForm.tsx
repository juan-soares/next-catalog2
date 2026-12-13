import { redirect } from "next/navigation";
import type { CategoryCode } from "@/modules/media/modules/category/types";
import type { StructureCode } from "@/modules/media/modules/structure/types";
import { CreateGameForm } from "@/modules/media/modules/structure/components";

export type Props = {
  structure: StructureCode;
  category: CategoryCode;
};

export function CreateMediaByStructureForm({ structure, category }: Props) {
  switch (structure) {
    case "game":
      return <CreateGameForm category={category} />;

    default:
      return redirect("/error");
  }
}
