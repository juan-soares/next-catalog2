import type { MediaDetails } from "@/modules/media/types";

type Props = {
  media: MediaDetails;
};

export function MediaDetails({ media }: Props) {
  const { title } = media;

  return (
    <div>
      <h1>{title}</h1>
    </div>
  );
}
