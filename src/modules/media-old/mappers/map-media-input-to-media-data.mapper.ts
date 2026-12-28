import type { AssetData } from "@/modules/assets/types";
import type { CreateMediaInput, MediaData } from "@/modules/media-old/types";

type Props = {
  url: string;
  releaseDate: Date;
  releaseYear: number;
  cover: AssetData;
  input: CreateMediaInput;
};

export function mapMediaInputToMediaData({
  url,
  releaseDate,
  releaseYear,
  cover,
  input,
}: Props): MediaData {
  return {
    url,
    title: input.title,
    releaseDate,
    releaseYear,
    cover,
  };
}
