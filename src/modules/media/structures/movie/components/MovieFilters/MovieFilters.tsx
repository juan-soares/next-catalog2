import {
  type AttributeView,
  mapAttributeViewToOptionView,
} from "@/modules/attribute";
import { MediaFilter } from "@/modules/media/client";

type Props = {
  resolutions: AttributeView[];
};

export function MovieFilters({ resolutions }: Props) {
  return (
    <>
      <MediaFilter
        fieldName="resolutionIds"
        legend="Resoluções"
        options={resolutions.map(mapAttributeViewToOptionView)}
      />

      <MediaFilter
        fieldName="acquired"
        legend="Adquirido"
        options={[
          { value: "true", label: "Sim" },
          { value: "false", label: "Não" },
        ]}
      />

      <MediaFilter
        fieldName="consumed"
        legend="Visto"
        options={[
          { value: "true", label: "Sim" },
          { value: "false", label: "Não" },
        ]}
      />
    </>
  );
}
