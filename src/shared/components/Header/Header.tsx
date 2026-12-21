import { Logo } from "@/shared/components/Logo";
import { CategoriesNavbar } from "@/modules/media-category/components";

export function Header() {
  return (
    <header>
      <Logo />
      <CategoriesNavbar />
    </header>
  );
}
