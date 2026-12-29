import type { AttributeView } from "@/modules/attribute/types";
import type { FranchiseView } from "@/modules/franchise/types";

type Props = {
  languages: AttributeView[];
  universes: AttributeView[];
  genres: AttributeView[];
  themes: AttributeView[];
  franchises: FranchiseView[];
};

export function MediaBaseFields({
  languages,
  universes,
  genres,
  themes,
  franchises,
}: Props) {
  return (
    <div>
      <fieldset>
        <legend>Informações Gerais</legend>

        <div>
          <label htmlFor="title">Título</label>
          <input type="text" id="title" name="title" required />
        </div>

        <div>
          <label htmlFor="translatedTitle">Título Traduzido</label>
          <input type="text" id="translatedTitle" name="translatedTitle" />
        </div>

        <div>
          <label htmlFor="releaseDate">Lançamento</label>
          <input type="date" id="releaseDate" name="releaseDate" required />
        </div>

        <div>
          <label htmlFor="synopsis">Sinopse</label>
          <textarea id="synopsis" name="synopsis" required />
        </div>
      </fieldset>

      <fieldset>
        <legend>Recursos</legend>

        <div>
          <label htmlFor="cover">Capa</label>
          <input
            type="file"
            id="cover"
            name="cover"
            accept="image/jpeg"
            required
          />
        </div>

        <div>
          <label htmlFor="trailer">Trailer</label>
          <input type="file" id="trailer" name="trailer" accept="video/mp4" />
        </div>
      </fieldset>

      <fieldset>
        <legend>Atributos Base</legend>

        <fieldset>
          <legend>Idiomas</legend>

          {languages.map(({ id, label, description }) => (
            <label key={id} title={description}>
              <input type="checkbox" name="languageIds" value={id} />
              {label}
            </label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Universos</legend>

          {universes.map(({ id, label, description }) => (
            <label key={id} title={description}>
              <input type="checkbox" name="universeIds" value={id} />
              {label}
            </label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Gêneros</legend>

          {genres.map(({ id, label, description }) => (
            <label key={id} title={description}>
              <input type="checkbox" name="genreIds" value={id} />
              {label}
            </label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Temáticas</legend>

          {themes.map(({ id, label, description }) => (
            <label key={id} title={description}>
              <input type="checkbox" name="themeIds" value={id} />
              {label}
            </label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Franquia</legend>

          <label htmlFor="mostRecentFranchiseId">Mais Recente</label>
          <select
            id="mostRecentFranchiseId"
            name="mostRecentFranchiseId"
            defaultValue={""}
            required
          >
            <option value="" hidden>
              Selecione...
            </option>
            {franchises.map(({ id, title }) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>
        </fieldset>
      </fieldset>

      <fieldset>
        <legend>Status</legend>

        <div>
          <label>Adquirido</label>

          <label>
            <input type="radio" name="acquired" value="false" defaultChecked />
            Não
          </label>

          <label>
            <input type="radio" name="acquired" value="true" />
            Sim
          </label>
        </div>

        <div>
          <label>Consumido</label>

          <label>
            <input type="radio" name="consumed" value="false" defaultChecked />
            Não
          </label>

          <label>
            <input type="radio" name="consumed" value="true" />
            Sim
          </label>
        </div>
      </fieldset>
    </div>
  );
}
