import type { AttributeTypeCode, AttributeView } from "@/modules/attribute";
import { AttributeFilterGroup } from "@/modules/media/features/catalog/client";

type Props = {
  groups: {
    title: string;
    fieldName: AttributeTypeCode;
    attributes: AttributeView[];
  }[];
};

export function MediaFilters({ groups }: Props) {
  return (
    <div>
      {groups.map((group) => (
        <AttributeFilterGroup key={group.fieldName} {...group} />
      ))}

      <button type="submit">Filtrar</button>
    </div>
  );
}
