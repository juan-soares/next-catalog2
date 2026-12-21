import type { MediaViewFilter } from "@/modules/media/types";

export function MediaFilter({ legend, fieldName, options }: MediaViewFilter) {
  return (
    <fieldset>
      <legend>{legend}</legend>

      {options.map(({ value, label }) => (
        <label key={value}>
          <input type="checkbox" name={fieldName} value={value} />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
