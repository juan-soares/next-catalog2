import type { MediaFilterView } from "@/modules/media-old/types";

export function MediaFilter({ title, code, values }: MediaFilterView) {
  return (
    <fieldset>
      <legend>{title}</legend>

      {values.map(({ id, label }) => (
        <div key={id}>
          <input id={id} type="checkbox" name={`${code}Ids`} />
          <label htmlFor={id}>{label}</label>
        </div>
      ))}
    </fieldset>
  );
}
