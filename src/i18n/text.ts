
export const langs = ["id", "en"] as const;
export type Lang = (typeof langs)[number];

type Shape<T> = T extends string ? string : T extends readonly (infer U)[] ? readonly Shape<U>[] : { [K in keyof T]: Shape<T[K]> };

function compare(a: unknown, b: unknown, where: string) {
  if (typeof a === "string" || typeof b === "string") {
    if (typeof a !== "string" || typeof b !== "string" || !a.trim() || !b.trim()) throw new Error(`Teks belum diterjemahkan: ${where}`);
    return;
  }
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) throw new Error(`Jumlah butir beda di dua bahasa: ${where}`);
    a.forEach((x, i) => compare(x, b[i], `${where}[${i}]`));
    return;
  }
  if (!a || !b || typeof a !== "object" || typeof b !== "object") throw new Error(`Teks belum diterjemahkan: ${where}`);
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) compare((a as any)[key], (b as any)[key], `${where}.${key}`);
}

/** Text for both languages; the build stops when one side is missing, empty or shaped differently. */
export function defineText<T>(text: { id: T; en: Shape<T> }): Record<Lang, T> {
  compare(text.id, text.en, "text");
  return text as Record<Lang, T>;
}

