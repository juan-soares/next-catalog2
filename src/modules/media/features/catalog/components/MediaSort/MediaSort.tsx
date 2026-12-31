import { ArrowUpDownIcon } from "lucide-react";
import { SORT_OPTIONS_CONFIG } from "@/modules/media/features/catalog";

type Props = {
  sort: string;
};

export function MediaSort({ sort }: Props) {
  const sortOptionsList = Object.values(SORT_OPTIONS_CONFIG);
  const currentSort =
    sortOptionsList.find((option) => option.value === sort)?.value ??
    "createdAt_desc";

  return (
    <div>
      <select name="sort" defaultValue={currentSort}>
        {sortOptionsList.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      <button type="submit">
        <ArrowUpDownIcon />
      </button>
    </div>
  );
}
