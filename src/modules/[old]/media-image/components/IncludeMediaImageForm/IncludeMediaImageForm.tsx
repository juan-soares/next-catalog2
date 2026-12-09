"use client";

import { FeedbackModal } from "@/shared/components";
import { useFormFeedbackModal } from "@/shared/hooks";
import { includeMediaImageAction } from "@/modules/[old]/media-image/actions";

type Props = {
  mediaId: string;
};

export function IncludeMediaImageForm({ mediaId }: Props) {
  const { formAction, isPending, state, isModalOpen, handleClose } =
    useFormFeedbackModal(includeMediaImageAction);

  return (
    <form action={formAction}>
      <input type="hidden" name="mediaId" value={mediaId} />
      <input
        type="file"
        name="file"
        accept="image/png,image/jpeg,image/webp"
        required
      />

      <button type="submit" disabled={isPending}>
        {isPending ? "Enviando..." : "Adicionar"}
      </button>

      {isModalOpen && <FeedbackModal status={state} onClose={handleClose} />}
    </form>
  );
}
