import type { MediaViewBase } from "@/modules/[old]/media/types";

type Props = {
  medias: MediaViewBase[];
};

export function MediaContinuityFormFields({ medias }: Props) {
  return (
    <fieldset>
      <legend>Continuação</legend>

      <div>
        <label htmlFor="previousId">Anterior:</label>

        <select id="previousId" name="previousId" defaultValue="">
          <option value="" hidden>
            Selecione...
          </option>

          {medias.map(({ id, info: { title, release } }) => (
            <option key={id} value={id}>{`${title} (${release.year})`}</option>
          ))}
        </select>
      </div>
    </fieldset>
  );
}
