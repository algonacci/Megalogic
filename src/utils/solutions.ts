import { getCollection } from "astro:content";

export async function getSolutions() {
  // Astro 2 throws when the last Markdown entry has been removed.
  if (!Object.keys(import.meta.glob("../content/solusi/*.md")).length) return [];
  const solutions = await getCollection("solusi");
  return solutions.sort((a, b) => a.data.order - b.data.order);
}
