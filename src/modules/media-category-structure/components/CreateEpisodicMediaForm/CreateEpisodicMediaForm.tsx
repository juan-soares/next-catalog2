"use client";

import type { MediaCategoryCode } from "@/modules/media-category/types";
import type {
  MediaViewAttributes,
  MediaViewBase,
  MediaViewFranchise,
} from "@/modules/media/types";
import {
  MediaAttributesFormFields,
  MediaContinuityFormFields,
  MediaFilesFormFields,
  MediaInfoFormFields,
} from "@/modules/media/components";
import { MediaFranchiseFormFields } from "@/modules/media/components/MediaForm/MediaFranchiseFormFields";
import { FeedbackModal } from "@/shared/components";
import { useFormFeedbackModal } from "@/shared/hooks";
import { createEpisodicMediaAction } from "@/modules/media-category-structure/actions";

type Props = {
  categoryCode: MediaCategoryCode;
  attributes: MediaViewAttributes;
  medias: MediaViewBase[];
  franchises: MediaViewFranchise[];
};

export function CreateEpisodicMediaForm({
  categoryCode,
  attributes,
  medias,
  franchises,
}: Props) {
  const { formAction, state, isPending, isModalOpen, handleClose } =
    useFormFeedbackModal(createEpisodicMediaAction);

  return (
    <div>
      <form action={formAction}>
        <input type="hidden" name="categoryCode" value={categoryCode} />

        <MediaInfoFormFields />
        <MediaFilesFormFields />
        <MediaAttributesFormFields attributes={attributes} />
        <MediaContinuityFormFields medias={medias} />
        <MediaFranchiseFormFields franchises={franchises} />

        <button type="submit">{isPending ? "Salvando..." : "Salvar"}</button>
      </form>

      {isModalOpen && <FeedbackModal status={state} onClose={handleClose} />}
    </div>
  );
}
