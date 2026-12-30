import type { AttributeView } from "@/modules/attribute";
import type { FranchiseView } from "@/modules/franchise";
import type { MediaStructureKey } from "@/modules/media";
import { MediaFilter } from "@/modules/media/client";
import { MediaBaseFilters } from "@/modules/media/structures/base/client";
import { MovieFilters } from "@/modules/media/structures/movie/client";

type Props = {
  structure: MediaStructureKey;
  attributes: AttributeView[];
  franchises: FranchiseView[];
};

export function MediaFilters({ structure, attributes, franchises }: Props) {
  const languages = attributes.filter(({ type }) => type === "language");
  const universes = attributes.filter(({ type }) => type === "universe");
  const genres = attributes.filter(({ type }) => type === "genre");
  const themes = attributes.filter(({ type }) => type === "theme");
  const resolutions = attributes.filter(({ type }) => type === "resolution");

  return (
    <aside>
      <h2>Filtros</h2>

      <form method="GET">
        <div>
          <input type="search" placeholder="Pesquisar..." />
          <button type="submit">OK</button>
        </div>

        <MediaBaseFilters
          languages={languages}
          universes={universes}
          genres={genres}
          themes={themes}
        />

        {structure === "movie" && <MovieFilters resolutions={resolutions} />}

        <MediaFilter
          fieldName="franchiseIds"
          legend="Franquias"
          options={franchises.map(({ id, title }) => ({
            value: id,
            label: title,
          }))}
        />

        <button type="submit">Filtrar</button>
      </form>
    </aside>
  );
}
