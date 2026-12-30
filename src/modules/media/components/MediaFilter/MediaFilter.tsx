type Props = {
  legend: string;
  fieldName: string;
  options: {
    value: string;
    label: string;
    description?: string;
  }[];
};

export function MediaFilter({ legend, fieldName, options }: Props) {
  return (
    <>
      <fieldset>
        <legend>{legend}</legend>

        {options.map(({ value, label, description }) => (
          <label key={value} title={description}>
            <input type="checkbox" name={fieldName} value={value} />

            {label}
          </label>
        ))}
      </fieldset>
    </>
  );
}
