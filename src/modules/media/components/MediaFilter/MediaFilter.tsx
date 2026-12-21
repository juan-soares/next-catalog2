import type { MediaFilterView } from "@/modules/media/types";

type Props = MediaFilterView;

export function MediaFilter({ title, fieldName, options }: Props) {
  return (
    <fieldset>
      <legend>{title}</legend>

      {options.map(({ value, label }) => (
        <label key={value}>
          <input type="checkbox" name={fieldName} value={value} />

          {label}
        </label>
      ))}
    </fieldset>
  );
}
