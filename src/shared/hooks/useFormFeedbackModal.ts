"use client";

import { useRouter } from "next/navigation";
import { useActionState, useState } from "react";
import type { ActionResponse } from "@/shared/types";

export function useFormFeedbackModal(
  action: (
    _prevState: ActionResponse,
    formData: FormData,
  ) => Promise<ActionResponse>,
) {
  const router = useRouter();

  const initialFormState: ActionResponse = {
    status: "",
  };

  const [state, formAction, isPending] = useActionState(
    action,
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
