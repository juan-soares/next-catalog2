import Link from "next/link";
import { CATEGORY_LIST } from "@/modules/media/modules/category/consts";

export function CategoriesNavbar() {
  return (
    <nav>
      {CATEGORY_LIST.map(({ code, url, title }) => (
        <Link key={code} href={url}>
          {title}
        </Link>
      ))}
    </nav>
  );
}
