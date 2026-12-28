import { getCollection } from "astro:content";
import { langs, type Lang } from "./text";

export * from "./text";

const pages: Record<string, string> = {
  "/": "/en",
  "/about": "/en/about",
  "/pricing": "/en/pricing",
  "/contact": "/en/contact",
  "/privasi": "/en/privacy",
  "/ketentuan": "/en/terms",
};

export async function getSolutions(lang: Lang) {
  const id = (await getCollection("solusi")).sort((a, b) => a.data.order - b.data.order);
  if (lang === "id") return id.map((entry) => ({ ...entry, path: `/solusi/${entry.id}` }));
  const en = new Map((await getCollection("solutionsEn")).map((entry) => [entry.id, entry]));
  return id.map(({ id: key, data }) => {
    const entry = en.get(key);
    if (!entry) throw new Error(`Solusi belum diterjemahkan: src/content/solutions-en/${key}.md`);
    if (!entry.body?.trim() || entry.data.faq.length !== data.faq.length || !entry.data.source !== !data.source)
      throw new Error(`Terjemahan solusi tidak setara dengan versi Indonesia: src/content/solutions-en/${key}.md`);
    return { ...entry, data: { ...entry.data, order: data.order, project: data.project, prices: data.prices }, path: `/en/solutions/${entry.data.urlSlug}` };
  });
}

let pairs: Map<string, Record<Lang, string>> | undefined;

/** Both addresses of a page, looked up from either one; undefined when the page has one language. */
export async function pairOf(path: string) {
  if (!pairs) {
    pairs = new Map();
    const [id, en] = await Promise.all(langs.map(getSolutions));
    const all = [...Object.entries(pages), ...id.map((entry, i) => [entry.path, en[i].path])];
    for (const [a, b] of all) pairs.set(a, { id: a, en: b }).set(b, { id: a, en: b });
  }
  return pairs.get(path);
}

export const localeOf: Record<Lang, string> = { id: "id_ID", en: "en_US" };
