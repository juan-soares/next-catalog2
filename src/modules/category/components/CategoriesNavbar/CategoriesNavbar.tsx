import Link from "next/link";
import { CATEGORIES_CONFIG_LIST } from "@/modules/category/consts";

export function CategoriesNavbar() {
  return (
    <nav>
      {CATEGORIES_CONFIG_LIST.map(({ key, url, pluralTitle }) => (
        <Link key={key} href={url}>
          {pluralTitle}
        </Link>
      ))}
    </nav>
  );
}
