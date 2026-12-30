import type { FranchiseView } from "@/modules/franchise";
import type { AttributeView } from "@/modules/attribute";
import { MediaBaseFilters } from "@/modules/media/structures/base/client";

type Props = {
  languages: AttributeView[];
  universes: AttributeView[];
  genres: AttributeView[];
  themes: AttributeView[];
  franchises: FranchiseView[];
};

export function MediaBaseInputs({
  languages,
  universes,
  genres,
  themes,
  franchises,
}: Props) {
  return (
    <>
      <fieldset>
        <legend>Informações Gerais</legend>

        <div>
          <label htmlFor="title">Título</label>
          <input id="title" name="title" type="text" required />
        </div>

        <div>
          <label htmlFor="translatedTitle">Título Traduzido</label>
          <input id="translatedTitle" name="translatedTitle" type="text" />
        </div>

        <div>
          <label htmlFor="release">Lançamento</label>
          <input id="release" name="release" type="date" required />
        </div>

        <div>
          <label htmlFor="synopsis">Sinopse</label>
          <textarea id="synopsis" name="synopsis" required />
        </div>
      </fieldset>

      <fieldset>
        <legend>Attributos</legend>

        <MediaBaseFilters
          languages={languages}
          universes={universes}
          genres={genres}
          themes={themes}
        />
      </fieldset>

      <fieldset>
        <legend>Franquia</legend>

        <label htmlFor="mostRecentFranchiseId">Mais Recente</label>
        <select
          id="mostRecentFranchiseId"
          name="mostRecentFranchiseId"
          defaultValue=""
          required
        >
          <option hidden value="">
            Selecione...
          </option>

          {franchises.map(({ id, title }) => (
            <option key={id} value={id}>
              {title}
            </option>
          ))}
        </select>
      </fieldset>
    </>
  );
}
