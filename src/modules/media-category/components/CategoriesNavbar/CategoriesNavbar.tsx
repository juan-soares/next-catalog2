import Link from "next/link";
import { CATEGORY_LIST } from "@/modules/media-category/consts";

export function CategoriesNavbar() {
  return (
    <nav>
      {CATEGORY_LIST.map(({ key, url, pluralTitle }) => (
        <Link key={key} href={url}>
          {pluralTitle}
        </Link>
      ))}
    </nav>
  );
}
