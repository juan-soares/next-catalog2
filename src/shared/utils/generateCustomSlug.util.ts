import { randomBytes } from "node:crypto";

export function generateCustomSlug(title: string, year?: number): string {
  const hash = randomBytes(3).toString("hex").slice(0, 5);

  return [title, year, hash]
    .filter(Boolean)
    .join("-")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
