import { MediaViewAttributes } from "@/modules/[old]/media/types";

type Props = {
  attributes: MediaViewAttributes;
};

export function MediaAttributesFormFields({ attributes }: Props) {
  const { languages, genres, themes, universes } = attributes;

  return (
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
  );
}
