import type { AttributeType, AttributeView } from "@/modules/attribute";

type Props = AttributeType & { list: AttributeView[] };

export function MediaAttributeTypeFields({ code, title, list }: Props) {
  const fieldName = `${code}Ids`;

  return (
    <fieldset>
      <legend>{title}</legend>

      {list.map(({ id, label }) => (
        <label key={id}>
          <input name={fieldName} type="checkbox" value={id} />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
