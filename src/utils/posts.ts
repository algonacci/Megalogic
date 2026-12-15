import { getCollection } from "astro:content";

export async function getPublishedPosts() {
  const posts = await getCollection("blog", ({ data }) =>
    !data.draft && data.publishDate.getTime() <= Date.now()
  );
  return posts.sort((a, b) =>
    b.data.publishDate.getTime() - a.data.publishDate.getTime() || a.slug.localeCompare(b.slug)
  );
}

export function formatDate(date: Date) {
  return date.toLocaleDateString("id-ID", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
  });
}
