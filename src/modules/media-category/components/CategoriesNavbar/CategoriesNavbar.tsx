import Link from "next/link";

import { CATEGORY_LIST } from "@/modules/media-category/consts";

export function CategoriesNavbar() {
  return (
    <nav>
      {CATEGORY_LIST.map(({ url, pluralTitle }) => (
        <Link key={url} href={url}>
          {pluralTitle}
        </Link>
      ))}
    </nav>
  );
}
