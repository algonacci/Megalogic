import { getCollection } from "astro:content";

export async function getSolutions() {
  const solutions = await getCollection("solusi");
  return solutions.sort((a, b) => a.data.order - b.data.order);
}
