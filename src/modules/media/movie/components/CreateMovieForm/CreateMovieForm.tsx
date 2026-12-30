import type { CategoryKey } from "@/modules/category";
import { Form } from "@/shared/components";
import { createMovieAction } from "@/modules/media/movie/client";
import { GroupedAttributesByType } from "@/modules/attribute";
import { MediaAttributeTypeFields } from "@/modules/media/features/attribute-fields/client";

type Props = {
  category: CategoryKey;
  attributes: Pick<
    GroupedAttributesByType,
    "language" | "universe" | "resolution" | "genre" | "theme"
  >;
};

export async function CreateMovieForm({ category, attributes }: Props) {
  return (
    <Form action={createMovieAction}>
      <input type="hidden" name="category" value={category} required />
      <fieldset>
        <legend>Informações Gerais</legend>

        <div>
          <label htmlFor="title">Titulo</label>
          <input id="title" type="text" name="title" required />
        </div>

        <div>
          <label htmlFor="translatedTitle">Titulo Traduzido</label>
          <input id="translatedTitle" type="text" name="translatedTitle" />
        </div>

        <div>
          <label htmlFor="releaseDate">Lançamento</label>
          <input id="releaseDate" type="date" name="releaseDate" required />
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
            id="cover"
            name="cover"
            type="file"
            accept="image/jpeg"
            required
          />
        </div>
      </fieldset>

      <fieldset>
        <legend>Atributos</legend>

        <MediaAttributeTypeFields {...attributes.language} />
        <MediaAttributeTypeFields {...attributes.universe} />
        <MediaAttributeTypeFields {...attributes.resolution} />
        <MediaAttributeTypeFields {...attributes.genre} />
        <MediaAttributeTypeFields {...attributes.theme} />
      </fieldset>
    </Form>
  );
}
