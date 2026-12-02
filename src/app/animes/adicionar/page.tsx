import { MEDIA_CATEGORIES_CONFIG } from "@/modules/media-category/consts";
import type { MediaViewBase, MediaViewLabel } from "@/modules/media/types";
import { title } from "process";

export default async function AddAnimePage() {
  const languages: MediaViewLabel[] = [
    { id: "pt-br", label: "Português (Brasil)" },
  ];
  const genres: MediaViewLabel[] = [{ id: "teste", label: "oi" }];
  const universes: MediaViewLabel[] = [{ id: "asa", label: "asa" }];
  const themes: MediaViewLabel[] = [{ id: "asa", label: "Acao" }];
  const medias: MediaViewBase[] = [];

  return (
    <div>
      <h1>Adicionar Anime</h1>

      <form>
        <input type="hidden" name="categoryCode" value="anime" />

        <fieldset>
          <legend>Informações Gerais:</legend>

          <div>
            <label htmlFor="title">Título:</label>
            <input type="text" id="title" name="title" required />
          </div>

          <div>
            <label htmlFor="translatedTitle">Título Traduzido:</label>
            <input type="text" id="translatedTitle" name="translatedTitle" />
          </div>

          <div>
            <label htmlFor="releaseDate">Lançamento:</label>
            <input type="date" id="releaseDate" name="releaseDate" required />
          </div>

          <div>
            <label htmlFor="synopsis">Sinopse:</label>
            <textarea id="synopsis" name="synopsis" required />
          </div>
        </fieldset>

        <fieldset>
          <legend>Arquivos:</legend>

          <div>
            <label htmlFor="cover">Capa:</label>
            <input
              type="file"
              id="cover"
              name="cover"
              accept="image/*"
              required
            />
          </div>

          <div>
            <label htmlFor="trailer">Trailer:</label>
            <input
              type="file"
              id="trailer"
              name="trailer"
              accept="video/*"
              required
            />
          </div>

          <div>
            <label htmlFor="gallery">Galeria:</label>
            <input
              type="file"
              id="gallery"
              name="gallery"
              accept="image/*"
              multiple
            />
          </div>

          <div>
            <label htmlFor="gallery">Arquivos:</label>
            <label>Titulo</label>
            <input type="text" name="" required />
            <input type="file" name="" required />
          </div>
        </fieldset>

        <fieldset>
          <legend>Atributos:</legend>

          <div>
            <label>Idiomas:</label>

            {languages.map(({ id, label }) => (
              <div key={id}>
                <input type="checkbox" id={id} name="languageIds" value={id} />
                <label htmlFor={id}>{label}</label>
              </div>
            ))}
          </div>

          <div>
            <label>Universos:</label>

            {universes.map(({ id, label }) => (
              <div key={id}>
                <input type="checkbox" id={id} name="universeIds" value={id} />
                <label htmlFor={id}>{label}</label>
              </div>
            ))}
          </div>

          <div>
            <label>Gêneros:</label>

            {genres.map(({ id, label }) => (
              <div key={id}>
                <input type="checkbox" id={id} name="genreIds" value={id} />
                <label htmlFor={id}>{label}</label>
              </div>
            ))}
          </div>

          <div>
            <label>Temáticas:</label>

            {themes.map(({ id, label }) => (
              <div key={id}>
                <input type="checkbox" id={id} name="themeIds" value={id} />
                <label htmlFor={id}>{label}</label>
              </div>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Continuação</legend>

          <div>
            <label htmlFor="previousId">Anterior:</label>
            <select id="previousId" name="previousId" defaultValue="">
              <option value="" hidden>
                Selecione...
              </option>
              {medias.map(({ id, info: { title, release } }) => (
                <option
                  key={id}
                  value={id}
                >{`${title} (${release.year})`}</option>
              ))}
            </select>
          </div>
        </fieldset>

        <button>Enviar</button>
      </form>
    </div>
  );
}
