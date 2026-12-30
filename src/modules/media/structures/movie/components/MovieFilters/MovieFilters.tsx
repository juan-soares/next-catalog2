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
    </>
  );
}
