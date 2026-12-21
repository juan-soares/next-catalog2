import type { FranchiseView } from "@/modules/franchise/types";
import type { MediaFilterView } from "@/modules/media/types";

import { MediaFilter } from "@/modules/media/components";

type Props = {
  filters: MediaFilterView[];
  franchises: FranchiseView[];
};

export function MediaFilters({ filters, franchises }: Props) {
  return (
    <aside>
      <h2>Filtros</h2>

      <form method="GET">
        {filters.map((filter) => (
          <MediaFilter key={filter.fieldName} {...filter} />
        ))}

        <MediaFilter
          title="Franquias"
          fieldName="mostRecentFranchiseId"
          options={franchises.map((franchise) => ({
            value: franchise.id,
            label: franchise.title,
          }))}
        />

        <button type="submit">Enviar</button>
      </form>
    </aside>
  );
}
