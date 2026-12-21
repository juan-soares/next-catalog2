import Link from "next/link";

import { CATEGORIES_CONFIG_LIST } from "@/modules/media-category/consts";

export function CategoriesNavbar() {
  return (
    <nav>
      {CATEGORIES_CONFIG_LIST.map(({ url, pluralTitle }) => (
        <Link key={url} href={url}>
          {pluralTitle}
        </Link>
      ))}
    </nav>
  );
}
