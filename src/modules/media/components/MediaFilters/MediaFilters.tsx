import type { MediaViewFilter } from "@/modules/media/types";

import { MediaFilter } from "@/modules/media/components";

type Props = {
  filters: MediaViewFilter[];
};

export function MediaFilters({ filters }: Props) {
  return (
    <aside>
      <h2>Filtros</h2>

      <form method="GET">
        <div>
          <input type="search" placeholder="Pesquisar..." name="q" />
          <button type="submit">OK</button>
        </div>

        {filters.map((filter) => (
          <MediaFilter key={filter.fieldName} {...filter} />
        ))}

        <button type="submit">Filtrar</button>
      </form>
    </aside>
  );
}
