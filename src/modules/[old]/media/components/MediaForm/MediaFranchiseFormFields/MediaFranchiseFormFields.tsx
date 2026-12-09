import type { MediaViewFranchise } from "@/modules/[old]/media/types";

type Props = {
  franchises: MediaViewFranchise[];
};

export function MediaFranchiseFormFields({ franchises }: Props) {
  return (
    <fieldset>
      <legend>Franquias</legend>

      <div>
        <label htmlFor="franchiseId">Franquia:</label>

        <select id="franchiseId" name="franchiseId" defaultValue="" required>
          <option hidden value="">
            Selecione...
          </option>

          {franchises.map(({ id, title }) => (
            <option key={id} value={id}>
              {title}
            </option>
          ))}
        </select>
      </div>
    </fieldset>
  );
}
