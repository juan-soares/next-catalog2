import { FranchiseCard } from "@/modules/franchise/components";
import type { FranchiseView } from "@/modules/franchise/types";
import type { MediaDetails } from "@/modules/media/types";

import {
  BookOpenIcon,
  CalendarDaysIcon,
  ClapperboardIcon,
  FileTextIcon,
  LanguagesIcon,
  OrbitIcon,
  ShapesIcon,
  Tv2Icon,
} from "lucide-react";

type Props = Pick<
  MediaDetails,
  | "structure"
  | "title"
  | "translatedTitle"
  | "releaseDate"
  | "languages"
  | "universes"
  | "genres"
  | "themes"
  | "resolutions"
> & {
  franchises: FranchiseView[];
};

export function TabInfo({
  structure,
  title,
  translatedTitle,
  releaseDate,
  languages,
  universes,
  genres,
  themes,
  resolutions,
  franchises,
}: Props) {
  return (
    <section>
      <h2>Informações Gerais</h2>

      <dl>
        <div>
          <dt>
            <FileTextIcon />
            Título
          </dt>

          <dd>{title}</dd>
        </div>

        <div>
          <dt>
            <LanguagesIcon />
            Título Traduzido
          </dt>

          <dd>{translatedTitle ?? "N/A"}</dd>
        </div>

        <div>
          <dt>
            <CalendarDaysIcon />
            Lançamento
          </dt>

          <dd>{releaseDate}</dd>
        </div>

        <div>
          <dt>
            <LanguagesIcon />
            Idiomas
          </dt>

          <dd>{languages.map(({ label }) => label).join(", ")}</dd>
        </div>

        {structure === "movie" && (
          <div>
            <dt>
              <Tv2Icon />
              Resoluções
            </dt>

            <dd>{resolutions.map(({ label }) => label).join(", ")}</dd>
          </div>
        )}

        <div>
          <dt>
            <OrbitIcon />
            Universos
          </dt>

          <dd>{universes.map(({ label }) => label).join(", ")}</dd>
        </div>

        <div>
          <dt>
            <ShapesIcon />
            Gêneros
          </dt>

          <dd>{genres.map(({ label }) => label).join(", ")}</dd>
        </div>

        <div>
          <dt>
            <BookOpenIcon />
            Temáticas
          </dt>

          <dd>{themes.map(({ label }) => label).join(", ")}</dd>
        </div>

        <div>
          <dt>
            <ClapperboardIcon />
            Franquias Relacionadas
          </dt>

          <dd>
            {franchises.map((franchise) => (
              <FranchiseCard key={franchise.id} {...franchise} />
            ))}
          </dd>
        </div>
      </dl>
    </section>
  );
}
