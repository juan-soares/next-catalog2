import type { CategoryKey } from "@/modules/media-category/types";

type Props = {
  category: CategoryKey;
};

export function MovieFormFields({ category }: Props) {
  return (
    <>
      <input type="hidden" name="structure" value="movie" required />
      <input type="hidden" name="category" value={category} required />
    </>
  );
}
