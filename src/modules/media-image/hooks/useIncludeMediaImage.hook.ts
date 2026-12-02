"use client";

import { useRouter } from "next/navigation";
import { useActionState, useState } from "react";
import type { ActionResponse } from "@/shared/types";
import { includeMediaImageAction } from "@/modules/media-image/actions";

export function useIncludeMediaImage(initialFormState: ActionResponse) {
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(
    includeMediaImageAction,
    initialFormState,
  );

  const [isModalDismissed, setIsModalDismissed] = useState(false);
  const isModalOpen = state.status !== "" && !isModalDismissed;

  const handleClose = () => {
    setIsModalDismissed(true);

    if (state.status === "success" && state.redirectTo) {
      router.replace(state.redirectTo);
    }
  };

  return { state, formAction, isPending, isModalOpen, handleClose };
}
