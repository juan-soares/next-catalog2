"use client";

import { useActionState, useState, useEffect } from "react";
import type { ActionResponse } from "@/shared/types";
import { includeMediaImageAction } from "@/modules/media-image/actions";

export function useIncludeMediaImage(initialFormState: ActionResponse) {
  const [state, formAction, isPending] = useActionState(
    includeMediaImageAction,
    initialFormState,
  );

  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);

  useEffect(() => {
    if (state.status) {
      setModalIsOpen(true);
    }
  }, [state.status]);

  const handleClose = () => {
    setModalIsOpen(false);
  };
  return { state, formAction, isPending, modalIsOpen, handleClose };
}
