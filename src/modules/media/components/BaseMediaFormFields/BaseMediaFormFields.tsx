import type { CategoryKey } from "@/modules/media-category/types";

type Props = {
  category: CategoryKey;
};

export function BaseMediaFormFields({ category }: Props) {
  return (
    <>
      <input type="hidden" name="category" value={category} required />

      <fieldset>
        <legend>Informações Gerais</legend>

        <div>
          <label htmlFor="title">Titulo</label>
          <input
            id="title"
            type="text"
            name="title"
            defaultValue={""}
            required
          />
        </div>

        <div>
          <label htmlFor="translatedTitle">Titulo Traduzido</label>
          <input
            id="translatedTitle"
            type="text"
            name="translatedTitle"
            defaultValue={""}
          />
        </div>

        <div>
          <label htmlFor="release">Lançamento</label>
          <input
            id="release"
            type="date"
            name="release"
            defaultValue={""}
            required
          />
        </div>

        <div>
          <label htmlFor="synopsis">Sinopse</label>
          <textarea id="synopsis" name="synopsis" defaultValue={""} required />
        </div>
      </fieldset>

      <fieldset>
        <legend>Recursos</legend>

        <div>
          <label htmlFor="cover">Capa</label>

          <input
            id="cover"
            type="file"
            name="cover"
            accept="image/jpeg"
            required
          />
        </div>

        <div>
          <label htmlFor="trailer">Trailer</label>

          <input
            id="trailer"
            type="file"
            name="trailer"
            accept="video/*"
            required
          />
        </div>

        <div>
          <label htmlFor="gallery">Galeria</label>

          <input
            id="gallery"
            type="file"
            name="gallery"
            accept="image/*"
            multiple
          />
        </div>
      </fieldset>

      <fieldset>
        <legend>Status</legend>

        <div>
          <label>Adquirido</label>

          <label>
            <input
              name="acquired"
              type="radio"
              value={"false"}
              defaultChecked
            />
            Não
          </label>

          <label>
            <input name="acquired" type="radio" value={"true"} />
            Sim
          </label>
        </div>

        <div>
          <label>Consumido</label>

          <label>
            <input
              name="consumed"
              type="radio"
              value={"false"}
              defaultChecked
            />
            Não
          </label>

          <label>
            <input name="consumed" type="radio" value={"true"} />
            Sim
          </label>
        </div>
      </fieldset>
    </>
  );
}
