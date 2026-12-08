export function getExtensionFromMime(mimeType: string): string {
  const subtype = mimeType.split("/")[1]?.toLowerCase() ?? "";

  if (subtype === "jpeg") return "jpg";
  if (subtype === "svg+xml") return "svg";

  return subtype.replace(/[^a-z0-9]/g, "") || "bin";
}
