"use client";
import type {
  MediaViewAttributes,
  MediaViewBase,
  MediaViewFranchise,
} from "@/modules/media/types";
import { FeedbackModal } from "@/shared/components";
import { useFormFeedbackModal } from "@/shared/hooks";
import { createMediaAction } from "@/modules/media/actions";

type Props = {
  attributes: MediaViewAttributes;
  medias: MediaViewBase[];
  franchises: MediaViewFranchise[];
};

export function CreateMediaForm({ attributes, medias, franchises }: Props) {
  const { languages, genres, universes, themes } = attributes;

  const { formAction, state, isPending, isModalOpen, handleClose } =
    useFormFeedbackModal(createMediaAction);

  return (
    <form action={formAction}>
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

      <fieldset>
        <legend>Franquias</legend>

        <div>
          <label htmlFor="franchiseId">Franquia:</label>

          <select id="franchiseId" name="franchiseId" defaultValue="" required>
            <option hidden value="">
              Selecione...
            </option>

            {franchises.map(({ id, title }) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>
        </div>
      </fieldset>

      <button type="submit">{isPending ? "Salvando..." : "Salvar"}</button>

      {isModalOpen && <FeedbackModal status={state} onClose={handleClose} />}
    </form>
  );
}
