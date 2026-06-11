/** Stała lista kategorii dla MVP (zarządzanie kategoriami poza zakresem). */
export const CATEGORIES = [
  "Jedzenie",
  "Transport",
  "Rachunki",
  "Rozrywka",
  "Zdrowie",
  "Mieszkanie",
  "Wypłata",
  "Oszczędności",
  "Inne",
] as const;

export type Category = (typeof CATEGORIES)[number];
