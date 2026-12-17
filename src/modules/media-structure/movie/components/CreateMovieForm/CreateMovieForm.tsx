"use client";

import type { CategoryKey } from "@/modules/media-category/types";

import { Form } from "@/shared/components";
import { createMovieAction } from "@/modules/media-structure/movie/actions";
import { BaseMediaFormFields } from "@/modules/media/components";

type Props = {
  category: CategoryKey;
};

export function CreateMovieForm({ category }: Props) {
  return (
    <Form action={createMovieAction}>
      <BaseMediaFormFields category={category} />
    </Form>
  );
}
