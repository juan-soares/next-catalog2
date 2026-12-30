import {
  type AttributeView,
  mapAttributeViewToOptionView,
} from "@/modules/attribute";
import { MediaFilter } from "@/modules/media/client";

type Props = {
  languages: AttributeView[];
  universes: AttributeView[];
  genres: AttributeView[];
  themes: AttributeView[];
};

export function MediaBaseFilters({
  languages,
  universes,
  genres,
  themes,
}: Props) {
  return (
    <>
      <MediaFilter
        fieldName="languageIds"
        legend="Idiomas"
        options={languages.map(mapAttributeViewToOptionView)}
      />

      <MediaFilter
        fieldName="universeIds"
        legend="Universos"
        options={universes.map(mapAttributeViewToOptionView)}
      />

      <MediaFilter
        fieldName="genreIds"
        legend="Gêneros"
        options={genres.map(mapAttributeViewToOptionView)}
      />

      <MediaFilter
        fieldName="themeIds"
        legend="Temáticas"
        options={themes.map(mapAttributeViewToOptionView)}
      />
    </>
  );
}
