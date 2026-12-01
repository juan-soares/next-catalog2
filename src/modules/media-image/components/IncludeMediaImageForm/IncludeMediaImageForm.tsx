"use client";

import type { ActionResponse } from "@/shared/types";
import { FeedbackModal } from "@/shared/components";
import { useIncludeMediaImage } from "@/modules/media-image/hooks";

type Props = {
  mediaId: string;
  imageNumber: number;
};

const initialFormState: ActionResponse = {
  status: "",
};

export function IncludeMediaImageForm({ mediaId, imageNumber }: Props) {
  const { formAction, isPending, modalIsOpen, state, handleClose } =
    useIncludeMediaImage(initialFormState);

  return (
    <form action={formAction}>
      <input type="hidden" name="mediaId" value={mediaId} />
      <input type="hidden" name="imageNumber" value={imageNumber} />
      <input
        type="file"
        name="file"
        accept="image/png,image/jpeg,image/webp"
        required
      />

      <button type="submit" disabled={isPending}>
        {isPending ? "Enviando..." : "Adicionar"}
      </button>

      {modalIsOpen && <FeedbackModal status={state} onClose={handleClose} />}
    </form>
  );
}
