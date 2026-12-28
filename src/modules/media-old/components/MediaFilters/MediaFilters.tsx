import type { StructureKey } from "@/modules/media-structure/types";

import { redirect } from "next/navigation";

import { getStructureFilters } from "@/modules/media-structure/services";
import { MediaFilter } from "@/modules/media-old/components";

type Props = {
  structure: StructureKey;
};

export async function MediaFilters({ structure }: Props) {
  const response = await getStructureFilters(structure);

  if (!response.ok) {
    redirect("/error");
  }

  const filters = response.data;

  return (
    <aside>
      <form method="GET">
        <div>
          <input type="search" name="search" placeholder="Pesquisar..." />
          <button type="submit">OK</button>
        </div>
        {filters.map((filter) => (
          <MediaFilter key={filter.code} {...filter} />
        ))}

        <button type="submit">Filtrar</button>
      </form>
    </aside>
  );
}
