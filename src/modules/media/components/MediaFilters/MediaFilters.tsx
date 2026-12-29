import type { MediaStructureKey } from "@/modules/media/types";

import { redirect } from "next/navigation";

import { getMediaFiltersByStructure } from "@/modules/media/services";
import { MediaFilter } from "@/modules/media/components";

type Props = {
  structure: MediaStructureKey;
};

export async function MediaFilters({ structure }: Props) {
  const response = await getMediaFiltersByStructure(structure);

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
