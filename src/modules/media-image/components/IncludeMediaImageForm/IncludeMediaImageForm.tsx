"use client";

import { useActionState } from "react";
import type { ActionResponse } from "@/shared/types";
import { includeMediaImageAction } from "@/modules/media-image/actions";

type Props = {
  mediaId: string;
  imageNumber: number;
};

const initialFormState: ActionResponse = {
  status: "",
};

export function IncludeMediaImageForm({ mediaId, imageNumber }: Props) {
  const [state, formAction, isPending] = useActionState(
    includeMediaImageAction,
    initialFormState,
  );

  return (
    <form action={formAction}>
      <input type="hidden" name="mediaId" value={mediaId} required />
      <input type="hidden" name="imageNumber" value={imageNumber} required />
      <input type="file" name={`gallery`} required />

      <button type="submit" disabled={isPending}>
        Adicionar
      </button>
    </form>
  );
}
