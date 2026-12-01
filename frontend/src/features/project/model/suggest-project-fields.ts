const CYRILLIC: Record<string, string> = {
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ё: "yo",
  ж: "zh",
  з: "z",
  и: "i",
  й: "y",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "kh",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "shch",
  ъ: "",
  ы: "y",
  ь: "",
  э: "e",
  ю: "yu",
  я: "ya",
};
export function suggestProjectFields(name: string) {
  if (!name.trim()) return { slug: "", taskPrefix: "" };
  const latin = name
    .toLowerCase()
    .replace(/[а-яё]/g, (letter) => CYRILLIC[letter])
    .normalize("NFKD")
    .replace(/\p{M}/gu, "");
  let slug =
    latin
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 64)
      .replace(/^-|-$/g, "") || "project";
  if (slug.length < 3) slug += "-project";
  const words = slug.split("-");
  const initials =
    words.length === 1
      ? slug.slice(0, 3)
      : words.map((word) => word[0]).join("");
  const taskPrefix = (/^[a-z]/.test(initials) ? initials : "p" + initials)
    .slice(0, 32)
    .toUpperCase();
  return { slug, taskPrefix };
}
