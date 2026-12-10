export function convertDateIntoFormatedString(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
    .format(date)
    .replace(" de ", "/")
    .replace(" de ", "/");
}
