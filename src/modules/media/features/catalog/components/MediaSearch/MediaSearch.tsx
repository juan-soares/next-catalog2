import { SearchIcon } from "lucide-react";

export function MediaSearch() {
  return (
    <div>
      <input type="search" placeholder="Pesquisar..." name="search" />

      <button type="submit">
        <SearchIcon />
      </button>
    </div>
  );
}
