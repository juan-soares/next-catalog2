import type { AttributeView } from "@/modules/attribute/types";

type Props = {
  fieldName: string;
  title: string;
  list: AttributeView[];
};

export function AttributeCheckboxGroup({ fieldName, title, list }: Props) {
  return (
    <fieldset>
      <legend>{title}</legend>

      {list.map(({ id, label }) => (
        <div key={id}>
          <input
            id={`${fieldName}-${id}`}
            type="checkbox"
            name={`${fieldName}Ids`}
            value={id}
          />

          <label htmlFor={`${fieldName}-${id}`}>{label}</label>
        </div>
      ))}
    </fieldset>
  );
}
