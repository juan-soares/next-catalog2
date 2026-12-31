import type { AttributeTypeCode, AttributeView } from "@/modules/attribute";

type Props = {
  title: string;
  fieldName: AttributeTypeCode;
  attributes: AttributeView[];
};

export function AttributeFilterGroup({ title, fieldName, attributes }: Props) {
  return (
    <div>
      <fieldset>
        <legend>{title}</legend>

        {attributes.map(({ id, label, description }) => (
          <label key={id} title={description}>
            <input type="checkbox" name={`${fieldName}Ids`} value={id} />
            {label}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
