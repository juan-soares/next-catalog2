import { CategoriesNavbar } from "@/modules/media-category/components";
import { Logo } from "@/shared/components/Logo";

export function Header() {
  return (
    <header>
      <Logo />
      <CategoriesNavbar />
    </header>
  );
}
