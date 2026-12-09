import Link from "next/link";

import { MEDIA_CATEGORIES_INFO_LIST } from "@/modules/[old]/media-category/consts";

export function MediaCategoriesNavbar() {
  return (
    <nav>
      {MEDIA_CATEGORIES_INFO_LIST.sort().map(({ url, label }) => {
        return (
          <Link key={url} href={url}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
