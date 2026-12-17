"use client";

import { Form } from "@/shared/components";
import { createMovieAction } from "@/modules/media-structure/movie/actions";
import { BaseMediaFormFields } from "@/modules/media/components";

export function CreateMovieForm() {
  return (
    <Form action={createMovieAction}>
      <BaseMediaFormFields />
    </Form>
  );
}
