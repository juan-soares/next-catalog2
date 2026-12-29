import type { MediaDetails } from "@/modules/media/types";
import { FormDeleteBtn } from "@/shared/components";
import { deleteMediaAction } from "@/modules/media/actions";

type Props = {
  media: MediaDetails;
};

export function MediaDetails({ media }: Props) {
  const { id, title } = media;

  return (
    <div>
      <h1>{title}</h1>

      <FormDeleteBtn id={id} deleteAction={deleteMediaAction} />
    </div>
  );
}
